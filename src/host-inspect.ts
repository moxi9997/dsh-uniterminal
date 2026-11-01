/**
 * 主机巡检：「这条已保存的主机现在怎么样」——os / 核数 / 内存 / 磁盘 / uptime。
 *
 * 这一层只有常量与纯函数：路由只负责「开一条临时连接 → 跑一条命令 → 立刻关掉」，
 * 解析口径则全部钉在这里，能被单测直接覆盖。
 *
 * 铁律：字段缺失一律降级为 undefined / 空数组，**任何解析失败都不抛**。
 * 巡检没结论可以被接受（界面显示"取不到"），500 不可以。
 */
import { MONITOR_SECTIONS, parseMonitor } from "./monitor.js";

export interface InspectOs {
  name: string;
  version?: string;
}

export interface InspectCpu {
  cores: number;
}

export interface InspectMem {
  totalMb: number;
  usedMb: number;
}

export interface InspectDisk {
  mount: string;
  sizeMb: number;
  usedMb: number;
  pct: number;
}

/** 巡检采集到的全部指标：任何一项都可能缺席（非 Linux、精简容器、权限受限）。 */
export interface HostInspectSample {
  os?: InspectOs;
  cpu?: InspectCpu;
  mem?: InspectMem;
  disk?: InspectDisk[];
  uptimeSec?: number;
}

/** 路由原样回给客户端的响应体（契约形状，客户端已按此并行开发）。 */
export type HostInspectResult =
  | ({ ok: true; at: number } & HostInspectSample)
  | { ok: false; error: string; at: number };

/** 巡检总时限：连接 + 取数一共只有这么久，超了就按失败回（绝不挂着等）。 */
export const INSPECT_TIMEOUT_MS = 8000;

/** 段分隔线：与 monitor.ts 同一口径（命令里用 echo --- 拼出来）。 */
const SEPARATOR = "---";

/** 伪文件系统：容量对「磁盘占用」没有意义（与 monitor.ts 同一份名单）。 */
const PSEUDO_FILESYSTEMS: ReadonlySet<string> = new Set(["tmpfs", "devtmpfs", "overlay", "squashfs"]);

/** 巡检自己在状态栏脚本后面追加的三段：完整 /proc/stat（数 cpuN 得核数）、os-release、df。 */
const INSPECT_EXTRA_SECTIONS =
  "; echo ---; cat /proc/stat; echo ---; cat /etc/os-release 2>/dev/null; echo ---; df -Pk 2>/dev/null";

/**
 * 取数命令：8 段（echo ---），一次往返拿全。
 *
 * 前五段**不是抄的**，而是直接拼 monitor.ts 的 MONITOR_SECTIONS：内存与 uptime 交给同一个
 * parseMonitor 解析（「用 MemAvailable 算已用、uptime 取首个数字」的口径已经被那边单测钉住），
 * 状态栏脚本一旦改动，这里跟着变，不会出现「按错位下标静默读到错数据」。
 * 顺序即契约：前五段吃 0-4，后三段固定是 5/6/7（见下面的 SECTION_*）。
 *
 * df 在失联的 NFS 上会阻塞，但 exec 通道带 timeoutMs，到点就被收掉，绝不会挂住路由。
 */
export const INSPECT_COMMAND = "sh -c '" + MONITOR_SECTIONS + INSPECT_EXTRA_SECTIONS + "'";

/** 段下标：前五段归 parseMonitor，这里只认后三段。 */
const SECTION_STAT = 5;
const SECTION_OS_RELEASE = 6;
const SECTION_DF = 7;

/** 按 echo --- 切成段：段内保留原始行（空段就是「这一项没读到」）。 */
function splitSections(raw: string): string[][] {
  const sections: string[][] = [];
  let current: string[] = [];
  for (const line of raw.split(/\r?\n/)) {
    if (line.trim() === SEPARATOR) {
      sections.push(current);
      current = [];
      continue;
    }
    current.push(line);
  }
  sections.push(current);
  return sections;
}

const firstNonEmpty = (...values: (string | undefined)[]): string | undefined => {
  for (const value of values) {
    const trimmed = value?.trim();
    if (trimmed !== undefined && trimmed !== "") return trimmed;
  }
  return undefined;
};

/**
 * os-release 允许带引号（PRETTY_NAME="Ubuntu 22.04.3 LTS"）：
 * 引号内按 systemd 的规则把反斜杠转义还原，单引号内则原样保留。
 */
function unquote(value: string): string {
  const quote = value.charAt(0);
  if (value.length < 2 || (quote !== '"' && quote !== "'") || !value.endsWith(quote)) return value;
  const inner = value.slice(1, -1);
  return quote === "'" ? inner : inner.replace(/\\(.)/g, "$1");
}

/**
 * /etc/os-release 的 KEY=VALUE 行 → { name, version }。
 *
 * 文件读不到（非 Linux、精简容器）时传进来的是空文本，这里返回 undefined，
 * 巡检其余字段照常——「读不到 os-release」不是错误，只是一项缺席。
 */
export function parseOsRelease(text: string | undefined): InspectOs | undefined {
  const fields = new Map<string, string>();
  for (const line of (text ?? "").split(/\r?\n/)) {
    const trimmed = line.trim();
    if (trimmed === "" || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq <= 0) continue;
    const key = trimmed.slice(0, eq).trim();
    if (key === "") continue;
    fields.set(key, unquote(trimmed.slice(eq + 1).trim()));
  }
  const name = firstNonEmpty(fields.get("PRETTY_NAME"), fields.get("NAME"));
  if (name === undefined) return undefined;
  const version = firstNonEmpty(fields.get("VERSION_ID"), fields.get("VERSION"));
  return version === undefined ? { name } : { name, version };
}

/**
 * 核数：/proc/stat 里每个逻辑 CPU 一行（cpu0、cpu1…），首行的 "cpu " 是总量行。
 * 数不出任何一行就返回 undefined——宁可空着，也不编一个数字。
 */
export function parseCores(section: string[] | undefined): number | undefined {
  let cores = 0;
  for (const line of section ?? []) if (/^cpu\d+\s/.test(line)) cores += 1;
  return cores > 0 ? cores : undefined;
}

/**
 * df -Pk：POSIX 输出，列固定为 源 总KB 已用KB 可用KB 容量 挂载点。
 * 容量列必须以 "%" 收尾——表头（Capacity）与脏行因此自动被挡掉。
 * 挂载点理论上可带空格，从第 6 列整段接回来。
 */
export function parseDisks(section: string[] | undefined): InspectDisk[] {
  const disks: InspectDisk[] = [];
  for (const line of section ?? []) {
    const fields = line.trim().split(/\s+/);
    if (fields.length < 6) continue;
    const source = fields[0] ?? "";
    const capacity = fields[4] ?? "";
    const mount = fields.slice(5).join(" ");
    if (mount === "" || !capacity.endsWith("%")) continue;
    if (PSEUDO_FILESYSTEMS.has(source.toLowerCase())) continue;
    const sizeKb = Number(fields[1]);
    const usedKb = Number(fields[2]);
    // -1 这样的值是 df 在异常挂载点上给的占位，不要当成容量
    if (!Number.isFinite(sizeKb) || !Number.isFinite(usedKb) || sizeKb < 0 || usedKb < 0) continue;
    const pct = Number(capacity.slice(0, -1));
    if (!Number.isFinite(pct)) continue;
    disks.push({ mount, sizeMb: Math.round(sizeKb / 1024), usedMb: Math.round(usedKb / 1024), pct });
  }
  return disks;
}

const toMb = (bytes: number): number => Math.round(bytes / 1024 / 1024);

/**
 * 一次 exec 的原始 stdout → 抽屉要的结构。
 * 每一段各自独立降级：os-release 缺了就只少 os，df 读不出来就只少 disk。
 */
export function parseHostInspect(raw: string): HostInspectSample {
  const sections = splitSections(raw);
  const sample: HostInspectSample = {};

  // 内存与 uptime 交给 parseMonitor：前五段与状态栏命令同形同序，口径只维护一份
  const monitor = parseMonitor(raw).sample;
  if (monitor.supported) {
    const totalMb = toMb(monitor.memTotalBytes);
    sample.mem = { totalMb, usedMb: Math.max(0, Math.min(totalMb, toMb(monitor.memUsedBytes))) };
    sample.uptimeSec = Math.round(monitor.uptimeSec);
  }

  const cores = parseCores(sections[SECTION_STAT]);
  if (cores !== undefined) sample.cpu = { cores };

  const os = parseOsRelease((sections[SECTION_OS_RELEASE] ?? []).join("\n"));
  if (os !== undefined) sample.os = os;

  const disk = parseDisks(sections[SECTION_DF]);
  if (disk.length > 0) sample.disk = disk;

  return sample;
}
