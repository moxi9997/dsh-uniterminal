import type { IncomingMessage, ServerResponse } from "node:http";
import { mkdtemp, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { TransportRegistry } from "../src/engine/registry.js";
import { SessionManager } from "../src/engine/session-manager.js";
import type { ExecResult, ProfileAuth, ResolvedProfile, SessionHandle, TransportAdapter } from "../src/engine/types.js";
import {
  INSPECT_COMMAND,
  INSPECT_TIMEOUT_MS,
  parseCores,
  parseDisks,
  parseHostInspect,
  parseOsRelease,
} from "../src/host-inspect.js";
import { MONITOR_SECTIONS } from "../src/monitor.js";
import { UNITERMINAL_ROUTES, createRoutes, matchRoute } from "../src/routes.js";
import type { WebRouteLike } from "../src/routes.js";
import { ProfileStore } from "../src/store/profile-store.js";
import { SecurityStore } from "../src/store/security.js";

/* ------------------------------------------------------------------ *
 * 解析层：纯函数，直接钉住"读到什么就是什么"
 * ------------------------------------------------------------------ */

const OS_RELEASE = [
  '# 这是注释，注释行也要能被忽略',
  'NAME="Ubuntu"',
  'VERSION="22.04.3 LTS (Jammy Jellyfish)"',
  'PRETTY_NAME="Ubuntu 22.04.3 LTS"',
  'VERSION_ID="22.04"',
  "ID=ubuntu",
  "HOME_URL=\"https://www.ubuntu.com/\"",
  "",
].join("\n");

describe("parseOsRelease", () => {
  it("reads PRETTY_NAME + VERSION_ID and strips the quotes", () => {
    expect(parseOsRelease(OS_RELEASE)).toEqual({ name: "Ubuntu 22.04.3 LTS", version: "22.04" });
  });

  it("falls back to NAME / VERSION when the pretty fields are absent", () => {
    expect(parseOsRelease('NAME=Debian\nVERSION="12 (bookworm)"\n')).toEqual({
      name: "Debian",
      version: "12 (bookworm)",
    });
  });

  it("keeps a name without any version field", () => {
    expect(parseOsRelease("NAME=\"Alpine Linux\"\n")).toEqual({ name: "Alpine Linux" });
  });

  it("returns undefined when /etc/os-release is missing, empty or unparsable", () => {
    // 非 Linux、精简容器里这条命令什么都不输出：这是"这一项缺席"，不是错误
    expect(parseOsRelease(undefined)).toBeUndefined();
    expect(parseOsRelease("")).toBeUndefined();
    expect(parseOsRelease("\n\n")).toBeUndefined();
    expect(parseOsRelease("not an os-release file at all\n")).toBeUndefined();
    // 只有 VERSION 没有 NAME：name 是必填项，整项降级
    expect(parseOsRelease('VERSION_ID="1"\n')).toBeUndefined();
  });

  it("restores backslash escapes only inside double quotes", () => {
    expect(parseOsRelease('PRETTY_NAME="A \\"quoted\\" name"\n')).toEqual({ name: 'A "quoted" name' });
    // 单引号内不还原转义：systemd 的原文规则如此
    expect(parseOsRelease(String.raw`PRETTY_NAME='C:\temp'`)).toEqual({ name: String.raw`C:\temp` });
  });
});

const PROC_STAT_FULL = [
  "cpu  123456 789 45678 987654 3210 0 1234 0 0 0",
  "cpu0 30864 197 11419 246913 802 0 308 0 0 0",
  "cpu1 30864 197 11419 246913 802 0 308 0 0 0",
  "cpu2 30864 197 11419 246914 802 0 309 0 0 0",
  "cpu3 30864 198 11421 246914 804 0 309 0 0 0",
  "intr 1234567 0 0 0",
  "ctxt 7654321",
  "btime 1700000000",
  "processes 12345",
  "procs_running 2",
  "procs_blocked 0",
];

const DF_PK = [
  "Filesystem     1024-blocks     Used Available Capacity Mounted on",
  "/dev/sda1        102687672 23456789  73973123      25% /",
  "tmpfs              1854372        0   1854372       0% /run",
  "/dev/sdb1        515928320 12345678 503582642       3% /data/backup",
  "garbage line",
];

describe("parseCores", () => {
  it("counts the per-cpu lines and ignores the aggregate line", () => {
    expect(parseCores(PROC_STAT_FULL)).toBe(4);
  });

  it("returns undefined instead of guessing when /proc/stat is unreadable", () => {
    expect(parseCores(undefined)).toBeUndefined();
    expect(parseCores([])).toBeUndefined();
    expect(parseCores(["cpu  1 2 3 4"])).toBeUndefined();
  });
});

describe("parseDisks", () => {
  it("keeps real mounts with their sizes and drops the header, tmpfs and junk", () => {
    expect(parseDisks(DF_PK)).toEqual([
      { mount: "/", sizeMb: 100281, usedMb: 22907, pct: 25 },
      { mount: "/data/backup", sizeMb: 503836, usedMb: 12056, pct: 3 },
    ]);
  });

  it("returns an empty array when df printed nothing", () => {
    expect(parseDisks(undefined)).toEqual([]);
    expect(parseDisks(["Filesystem 1024-blocks Used Available Capacity Mounted on"])).toEqual([]);
  });
});

/** 一次巡检命令的完整输出：9 段，与 INSPECT_COMMAND 的分段一一对应。 */
const FULL_OUTPUT = [
  "cpu  123456 789 45678 987654 3210 0 1234 0 0 0",
  "---",
  "MemTotal:        3708744 kB",
  "MemAvailable:     925432 kB",
  "---",
  "98765.43 1234567.89",
  "---",
  "2",
  "---",
  "Inter-|   Receive                                                |  Transmit",
  " face |bytes    packets errs drop fifo frame compressed multicast|bytes    packets errs drop fifo colls carrier compressed",
  "    lo: 12345 100 0 0 0 0 0 0 12345 100 0 0 0 0 0 0",
  "  eth0: 98765432 12345 0 0 0 0 0 0 1234567 2345 0 0 0 0 0 0",
  "---",
  ...PROC_STAT_FULL,
  "---",
  ...OS_RELEASE.split("\n"),
  "---",
  ...DF_PK,
  "",
].join("\n");

describe("parseHostInspect", () => {
  it("turns one exec output into every metric the drawer needs", () => {
    expect(parseHostInspect(FULL_OUTPUT)).toEqual({
      // 已用内存与状态栏同一口径：(MemTotal - MemAvailable) → MB
      mem: { totalMb: 3622, usedMb: 2718 },
      uptimeSec: 98765,
      cpu: { cores: 4 },
      os: { name: "Ubuntu 22.04.3 LTS", version: "22.04" },
      disk: [
        { mount: "/", sizeMb: 100281, usedMb: 22907, pct: 25 },
        { mount: "/data/backup", sizeMb: 503836, usedMb: 12056, pct: 3 },
      ],
    });
  });

  it("drops only the missing sections when /etc/os-release and df are unreadable", () => {
    // 缺文件 = 空段（命令里 2>/dev/null），其余指标照常给
    const withoutOsAndDf = [
      "cpu  123456 789 45678 987654 3210 0 1234 0 0 0",
      "---",
      "MemTotal:        3708744 kB",
      "MemAvailable:     925432 kB",
      "---",
      "98765.43 1234567.89",
      "---",
      "2",
      "---",
      "  eth0: 98765432 12345 0 0 0 0 0 0 1234567 2345 0 0 0 0 0 0",
      "---",
      ...PROC_STAT_FULL,
      "---",
      "",
      "---",
      "",
      "",
    ].join("\n");
    const sample = parseHostInspect(withoutOsAndDf);
    expect(sample.os).toBeUndefined();
    expect(sample.disk).toBeUndefined();
    expect(sample.mem).toEqual({ totalMb: 3622, usedMb: 2718 });
    expect(sample.cpu).toEqual({ cores: 4 });
  });

  it("never throws and degrades everything on garbage output", () => {
    expect(parseHostInspect("")).toEqual({});
    expect(parseHostInspect("sh: /proc/stat: not found")).toEqual({});
    expect(parseHostInspect("---\n---\n---")).toEqual({});
  });
});

/* ------------------------------------------------------------------ *
 * 路由层：临时连接、失败降级、围栏
 * ------------------------------------------------------------------ */

const TEST_LOCAL_PORT = 7001;
const SECRET = "inspect-password-4471";
const PASSWORD_REF = "profile:p1";
/** 一份"够真"的巡检输出：路由只负责把 exec 的 stdout 交给解析层。 */
const ROUTE_OUTPUT = FULL_OUTPUT;

const PROFILE = {
  id: "p1",
  name: "巡检用的主机",
  kind: "ssh",
  host: "192.0.2.10",
  port: 2222,
  user: "deploy",
  remember: true,
  auth: { kind: "password" } as ProfileAuth,
  proxyJump: ["ops@jump1:2222"],
};

interface Captured {
  status: number;
  body: unknown;
  raw?: string;
}

function fakeRequest(address: string, method = "GET", body?: unknown, url?: string): IncomingMessage {
  const chunks = body === undefined ? [] : [Buffer.from(JSON.stringify(body))];
  const request = {
    method,
    url,
    socket: { remoteAddress: address, localPort: TEST_LOCAL_PORT },
    async *[Symbol.asyncIterator]() {
      for (const chunk of chunks) yield chunk;
    },
  };
  return request as unknown as IncomingMessage;
}

function fakeResponse(): { res: ServerResponse; captured: Captured } {
  const captured: Captured = { status: 0, body: undefined };
  const res = {
    writeHead(status: number) {
      captured.status = status;
    },
    end(payload: string) {
      captured.raw = payload;
      captured.body = JSON.parse(payload);
    },
  };
  return { res: res as unknown as ServerResponse, captured };
}

async function call(
  routes: WebRouteLike[],
  pathname: string,
  options: { address?: string; method?: string; body?: unknown; url?: string } = {},
): Promise<Captured> {
  const route = matchRoute(routes, pathname);
  if (route === undefined) throw new Error("no route matches: " + pathname);
  const response = fakeResponse();
  await route.handler(
    fakeRequest(options.address ?? "127.0.0.1", options.method ?? "GET", options.body, options.url ?? pathname),
    response.res,
  );
  return response.captured;
}

type ExecOutcome = "ok" | "hang" | "throw" | "garbage" | "non-zero-empty" | "transport-timeout";

interface Fixture {
  routes: WebRouteLike[];
  manager: SessionManager;
  security: SecurityStore;
  seen: ResolvedProfile[];
  closes: { count: number };
}

let dir = "";

beforeEach(async () => {
  dir = await mkdtemp(join(tmpdir(), "uniterminal-inspect-"));
});

afterEach(async () => {
  await rm(dir, { recursive: true, force: true });
});

function stubRegistry(
  outcome: ExecOutcome,
  seen: ResolvedProfile[],
  closes: { count: number },
  openMode: "ok" | "hang" | "throw" | "slow" = "ok",
): TransportRegistry {
  const handleFor = (profile: ResolvedProfile): SessionHandle => ({
    id: profile.id,
    kind: "ssh",
    capabilities: { exec: true, sftp: true, tunnel: true, resize: true },
    write: () => {},
    resize: () => {},
    onData: () => () => {},
    onClose: () => () => {},
    close: async () => {
      closes.count += 1;
    },
    exec: async (): Promise<ExecResult> => {
      if (outcome === "hang") return new Promise<ExecResult>(() => {});
      if (outcome === "throw") throw new Error("channel closed for " + String(profile.password));
      if (outcome === "transport-timeout") {
        return { stdout: "", stderr: "", code: null, truncated: false, timedOut: true };
      }
      if (outcome === "garbage") return { stdout: "sh: df: not found", stderr: "", code: 0, truncated: false, timedOut: false };
      if (outcome === "non-zero-empty") return { stdout: "", stderr: "sh: no such file", code: 127, truncated: false, timedOut: false };
      return { stdout: ROUTE_OUTPUT, stderr: "", code: 0, truncated: false, timedOut: false };
    },
  });

  const adapter: TransportAdapter = {
    kind: "ssh",
    capabilities: { exec: true, sftp: true, tunnel: true, resize: true },
    open: async (profile) => {
      seen.push(profile);
      if (openMode === "hang") return new Promise<SessionHandle>(() => {});
      if (openMode === "slow") {
        // 握手比总时限还慢：链接回到宿主时，巡检早就已经放弃并回过失败了
        return new Promise<SessionHandle>((resolve) => {
          setTimeout(() => resolve(handleFor(profile)), 60);
        });
      }
      if (openMode === "throw") throw new Error("uniterminal: connect failed with " + String(profile.password));
      return handleFor(profile);
    },
  };
  const registry = new TransportRegistry();
  registry.register(adapter);
  return registry;
}

async function setup(
  options: {
    outcome?: ExecOutcome;
    openMode?: "ok" | "hang" | "throw" | "slow";
    inspectTimeoutMs?: number;
    save?: boolean;
  } = {},
): Promise<Fixture> {
  const profiles = new ProfileStore(join(dir, "profiles.json"));
  const security = new SecurityStore(join(dir, "security"));
  const ready = Promise.all([profiles.load(), security.load()]).then(() => undefined);
  const seen: ResolvedProfile[] = [];
  const closes = { count: 0 };
  const registry = stubRegistry(options.outcome ?? "ok", seen, closes, options.openMode ?? "ok");
  const manager = new SessionManager(registry, { bufferBytes: 16 });
  const routes = createRoutes(manager, {
    profiles,
    security,
    ready,
    registry,
    inspectTimeoutMs: options.inspectTimeoutMs,
  });
  await ready;
  await security.ensureStorage();
  if (options.save !== false) {
    const saved = await call(routes, UNITERMINAL_ROUTES.profiles, { method: "POST", body: { profile: PROFILE } });
    expect(saved.status).toBe(201);
    await security.put(PASSWORD_REF, SECRET);
  }
  return { routes, manager, security, seen, closes };
}

const inspect = (routes: WebRouteLike[], id: string, address?: string): Promise<Captured> =>
  call(routes, UNITERMINAL_ROUTES.profilesInspect, { method: "POST", body: { id }, address });

describe("POST /api/uniterminal/profiles/inspect", () => {
  it("opens one temporary connection, closes it and never touches the session list", async () => {
    const fixture = await setup();

    const response = await inspect(fixture.routes, "p1");

    expect(response.status).toBe(200);
    const body = response.body as { ok?: boolean; at?: number } & Record<string, unknown>;
    expect(body.ok).toBe(true);
    expect(typeof body.at).toBe("number");
    expect(body.os).toEqual({ name: "Ubuntu 22.04.3 LTS", version: "22.04" });
    expect(body.cpu).toEqual({ cores: 4 });
    expect(body.mem).toEqual({ totalMb: 3622, usedMb: 2718 });
    expect(body.uptimeSec).toBe(98765);
    expect(body.disk).toEqual([
      { mount: "/", sizeMb: 100281, usedMb: 22907, pct: 25 },
      { mount: "/data/backup", sizeMb: 503836, usedMb: 12056, pct: 3 },
    ]);
    // 临时连接用完立刻关；不进 SessionManager，所以列表里什么都没有
    expect(fixture.closes.count).toBe(1);
    expect(fixture.manager.list()).toEqual([]);
  });

  it("reuses the same auth path as /profiles/test (vault password + proxy jump)", async () => {
    const fixture = await setup();

    await inspect(fixture.routes, "p1");

    expect(fixture.seen).toHaveLength(1);
    expect(fixture.seen[0]).toMatchObject({
      id: "p1",
      host: "192.0.2.10",
      port: 2222,
      user: "deploy",
      password: SECRET,
      proxyChain: ["ops@jump1:2222"],
    });
  });

  it("sends exactly the documented command over the exec channel", () => {
    // 契约里的取数口径就在这条命令上：分段顺序变了解析就会错位
    expect(INSPECT_COMMAND).toContain("/proc/meminfo");
    expect(INSPECT_COMMAND).toContain("/proc/uptime");
    expect(INSPECT_COMMAND).toContain("/etc/os-release");
    expect(INSPECT_COMMAND).toContain("df -Pk");
    // 7 个分隔线 → 8 段：前 5 段归 parseMonitor，后 3 段是 stat 全文 / os-release / df
    expect(INSPECT_COMMAND.split("echo ---").length - 1).toBe(7);
  });

  it("answers ok:false with at when the command cannot run at all", async () => {
    const fixture = await setup({ outcome: "non-zero-empty" });

    const response = await inspect(fixture.routes, "p1");

    expect(response.status).toBe(200);
    const body = response.body as { ok?: boolean; error?: string; at?: number };
    expect(body.ok).toBe(false);
    expect(body.error).toContain("exit 127");
    expect(typeof body.at).toBe("number");
    expect(fixture.closes.count).toBe(1);
  });

  it("answers ok:false and scrubs secrets when the exec channel throws", async () => {
    const fixture = await setup({ outcome: "throw" });

    const response = await inspect(fixture.routes, "p1");

    expect(response.status).toBe(200);
    const body = response.body as { ok?: boolean; error?: string; at?: number };
    expect(body.ok).toBe(false);
    expect(typeof body.error).toBe("string");
    expect(JSON.stringify(response.body)).not.toContain(SECRET);
    expect(fixture.closes.count).toBe(1);
  });

  it("degrades a hanging connection to ok:false after the injected timeout", async () => {
    const fixture = await setup({ openMode: "hang", inspectTimeoutMs: 20 });

    const response = await inspect(fixture.routes, "p1");

    expect(response.status).toBe(200);
    const body = response.body as { ok?: boolean; error?: string; at?: number };
    expect(body.ok).toBe(false);
    expect(body.error).toContain("巡检超时");
    expect(typeof body.at).toBe("number");
    expect(fixture.manager.list()).toEqual([]);
  });

  it("closes a connection that only shows up after the timeout was reported", async () => {
    const fixture = await setup({ openMode: "slow", inspectTimeoutMs: 20 });

    const response = await inspect(fixture.routes, "p1");
    expect((response.body as { ok?: boolean }).ok).toBe(false);
    // 半开通道绝不留：晚一步连上的那条也要被收掉
    await new Promise((resolve) => setTimeout(resolve, 120));
    expect(fixture.closes.count).toBe(1);
    expect(fixture.manager.list()).toEqual([]);
  });

  it("degrades a hanging exec to ok:false and still closes the connection", async () => {
    const fixture = await setup({ outcome: "hang", inspectTimeoutMs: 20 });

    const response = await inspect(fixture.routes, "p1");

    expect(response.status).toBe(200);
    const body = response.body as { ok?: boolean; error?: string };
    expect(body.ok).toBe(false);
    expect(body.error).toContain("巡检超时");
    expect(fixture.closes.count).toBe(1);
  });

  it("degrades a transport-level exec timeout to ok:false", async () => {
    const fixture = await setup({ outcome: "transport-timeout" });

    const response = await inspect(fixture.routes, "p1");

    const body = response.body as { ok?: boolean; error?: string };
    expect(body.ok).toBe(false);
    expect(body.error).toContain("巡检超时");
    expect(fixture.closes.count).toBe(1);
  });

  it("never 500s on unparsable output", async () => {
    const fixture = await setup({ outcome: "garbage" });

    const response = await inspect(fixture.routes, "p1");

    expect(response.status).toBe(200);
    const body = response.body as { ok?: boolean; at?: number } & Record<string, unknown>;
    expect(body.ok).toBe(true);
    expect(typeof body.at).toBe("number");
    // 解析不出来就只是"没有指标"，字段一个都不会编出来
    expect(body.os).toBeUndefined();
    expect(body.cpu).toBeUndefined();
    expect(body.mem).toBeUndefined();
    expect(body.disk).toBeUndefined();
  });

  it("answers a JSON 404 for an unknown profile", async () => {
    const fixture = await setup();

    const response = await inspect(fixture.routes, "ghost");

    expect(response.status).toBe(404);
    expect(String((response.body as { error?: unknown }).error)).toContain("unknown profile");
    expect(fixture.seen).toEqual([]);
  });

  it("refuses a body without a usable id and a non-loopback peer", async () => {
    const fixture = await setup();

    for (const body of [undefined, {}, { id: 7 }, { id: "  " }]) {
      const bad = await call(fixture.routes, UNITERMINAL_ROUTES.profilesInspect, { method: "POST", body });
      expect(bad.status).toBe(400);
    }
    const refused = await inspect(fixture.routes, "p1", "10.0.0.5");
    expect(refused.status).toBe(403);
    expect(fixture.seen).toEqual([]);
  });

  it("answers 405 for a non-POST and 503 without a registry", async () => {
    const fixture = await setup();
    const wrongMethod = await call(fixture.routes, UNITERMINAL_ROUTES.profilesInspect);
    expect(wrongMethod.status).toBe(405);

    const profiles = new ProfileStore(join(dir, "profiles.json"));
    const ready = profiles.load().then(() => undefined);
    await ready;
    const withoutRegistry = createRoutes(new SessionManager(new TransportRegistry(), { bufferBytes: 16 }), {
      profiles,
      ready,
    });
    const missing = await call(withoutRegistry, UNITERMINAL_ROUTES.profilesInspect, { method: "POST", body: { id: "p1" } });
    expect(missing.status).toBe(503);
    expect(String((missing.body as { error?: unknown }).error)).toContain("registry unavailable");
  });

  it("stays on the exact table and is not swallowed by the profiles prefix", async () => {
    const fixture = await setup();

    expect(UNITERMINAL_ROUTES.profilesInspect).toBe("/api/uniterminal/profiles/inspect");
    expect(matchRoute(fixture.routes, UNITERMINAL_ROUTES.profilesInspect)?.kind).toBe("exact");

    // 宿主的匹配顺序若把前缀路由排在前面，它也必须认这条独立路径，而不是当成删除 /profiles/inspect
    const prefix = fixture.routes.find(
      (route) => route.kind === "prefix" && route.path === UNITERMINAL_ROUTES.profilesPrefix,
    );
    if (prefix === undefined) throw new Error("profiles prefix route missing");
    const response = fakeResponse();
    await prefix.handler(
      fakeRequest("127.0.0.1", "POST", { id: "p1" }, UNITERMINAL_ROUTES.profilesInspect),
      response.res,
    );
    expect(response.captured.status).toBe(200);
    expect((response.captured.body as { ok?: boolean }).ok).toBe(true);
  });
});

describe("single source for the collect script", () => {
  it("does not copy monitor's script: INSPECT_COMMAND starts with MONITOR_SECTIONS", async () => {
    // 包装之后逐字以状态栏脚本开头：段序一旦分叉，这条立刻红
    expect(INSPECT_COMMAND.startsWith("sh -c '" + MONITOR_SECTIONS)).toBe(true);
    // 而且只出现一次（抄两份会出现两次）
    expect(INSPECT_COMMAND.split(MONITOR_SECTIONS)).toHaveLength(2);
    // 前五段归 parseMonitor，后三段是巡检自己的：SECTION_STAT/OS/DF = 5/6/7 因此不会错位
    expect(MONITOR_SECTIONS.split("echo ---")).toHaveLength(5);
    expect(INSPECT_COMMAND.split("echo ---")).toHaveLength(8);

    // 源码里也不许再出现那段脚本的原文——第二份字面量就是这么长出来的
    const source = (path: string): Promise<string> => readFile(new URL(path, import.meta.url), "utf8");
    expect(await source("../src/routes.ts")).not.toContain("cat /proc/net/dev");
    expect(await source("../src/host-inspect.ts")).not.toContain("cat /proc/net/dev");
  });
});

describe("inspect defaults", () => {
  it("uses the documented 8 second budget when nothing is injected", () => {
    expect(INSPECT_TIMEOUT_MS).toBe(8000);
  });
});
