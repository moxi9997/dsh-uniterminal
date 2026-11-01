import { readFile } from "node:fs/promises";
import { describe, expect, it } from "vitest";
import { CHIP_DIM_AFTER_MS, CHIP_STALE_AFTER_MS, chipState } from "../../src/client/HostListView.js";

/**
 * 资产化四项的**接线**回归锁（源码 + 样式表级）。
 *
 * 芯片状态机 / 收藏排序 / 抽屉格式化 / 定并发这些纯逻辑在 host-status-chip.test.ts 里当函数验；
 * 这里锁的是"组件有没有真的把它们接上去"，以及那几条一破就整屏难看的硬规则：
 * 固定宽度芯片、弹层底色走共享画布、不加字号、不插进已有规则的声明中间。
 */
const readSource = (): Promise<string> =>
  readFile(new URL("../../src/client/HostListView.tsx", import.meta.url), "utf8");
const readCss = (): Promise<string> =>
  readFile(new URL("../../src/client/tab.module.css", import.meta.url), "utf8");

describe("① 行内状态芯片：四态都在纯函数里，组件只负责画", () => {
  it("四态：未测试 / ✓ 毫秒 / 变暗 / ✗ 原因", () => {
    const at = 1_700_000_000_000;
    expect(chipState(undefined, at)).toEqual({ kind: "none", label: "未测试", dim: false });
    expect(chipState({ ok: true, ms: 123, at }, at)).toEqual({ kind: "ok", label: "✓ 123 ms", dim: false });
    expect(chipState({ ok: true, ms: 123, at }, at + CHIP_DIM_AFTER_MS)).toEqual({
      kind: "ok",
      label: "✓ 123 ms",
      dim: true,
    });
    expect(chipState({ ok: false, error: "密码不正确", at }, at)).toEqual({
      kind: "fail",
      label: "✗ 密码不正确",
      dim: false,
    });
  });

  it("5 分钟 / 30 分钟两道闸门只有一个出处", async () => {
    const source = await readSource();
    expect(source).toContain("export const CHIP_DIM_AFTER_MS = 5 * 60 * 1000;");
    expect(source).toContain("export const CHIP_STALE_AFTER_MS = 30 * 60 * 1000;");
    expect(CHIP_DIM_AFTER_MS).toBe(300000);
    expect(CHIP_STALE_AFTER_MS).toBe(1800000);
    // 状态机只有一处定义 + 一处调用：组件里不许再堆一份 if
    expect(source.match(/chipState\(/g)?.length).toBe(2);
    expect(source).toContain("const chip = chipState(testResults[profile.id], now);");
  });

  it("三档颜色与「变暗」都来自 chipState 的结果，不是各自算时间", async () => {
    const source = await readSource();
    expect(source).toContain(
      'color: chip.kind === "ok" ? COLOR_SUCCESS : chip.kind === "fail" ? COLOR_DANGER : "inherit"',
    );
    expect(source).toContain('opacity: chip.kind === "none" ? 0.62 : chip.dim ? 0.55 : 1');
    expect(source).toContain("{chip.label}");
    // 芯片文字由状态机给：✓ 带毫秒、✗ 带短原因
    expect(source).toContain('label: "✓ " + String(result.ms ?? 0) + " ms"');
    expect(source).toContain('label: "✗ " + shortReason(result.error ?? "")');
  });

  it("芯片在行内右侧、动作按钮左边（星标 → 芯片 → 测试 → 连接）", async () => {
    const source = await readSource();
    const growAt = source.indexOf('<span aria-hidden="true" className="uniterminal-grow" />');
    const starAt = source.indexOf('className="uniterminal-favorite"');
    const chipAt = source.indexOf("{chipButton(profile)}");
    const testAt = source.indexOf("disabled={busy || testingId === profile.id}");
    expect(growAt).toBeGreaterThan(-1);
    expect(starAt).toBeGreaterThan(growAt);
    expect(chipAt).toBeGreaterThan(starAt);
    expect(testAt).toBeGreaterThan(chipAt);
  });

  it("10 秒后自动消失那套不能再回来：结论是状态", async () => {
    const source = await readSource();
    expect(source).not.toContain("TEST_RESULT_TTL_MS");
    expect(source).not.toContain("testTimerRef");
    // 失败留到下一次测试：状态机里失败分支不看时间
    expect(source).toContain('if (!result.ok) return { kind: "fail", label: "✗ " + shortReason(result.error ?? ""), dim: false };');
  });

  it("读屏照旧听得到这次结论（可见的那份由芯片承担，播报只留一句话）", async () => {
    const source = await readSource();
    expect(source).toContain('<div className="uniterminal-live-sr">{announcementOf(testResults[profile.id])}</div>');
    expect(source).toContain('"连通 ✓ "');
    expect(source).toContain('"连通 ✗ "');
  });
});

describe("② 工具条「测试全部」", () => {
  it("按钮在真正的工具栏里，跑的时候显示进度并禁用", async () => {
    const source = await readSource();
    const paneAt = source.indexOf('className="uniterminal-pane"');
    const searchAt = source.indexOf('className="uniterminal-search"', paneAt);
    const toolbar = source.slice(paneAt, searchAt);

    expect(toolbar).toContain("测试全部");
    expect(toolbar).toContain("disabled={busy || bulk !== undefined}");
    expect(toolbar).toContain('String(bulk.done) + "/" + String(bulk.total)');
  });

  it("并发上限 3、单台失败不牵连别人、重复点击不重入", async () => {
    const source = await readSource();
    expect(source).toContain("export const TEST_ALL_CONCURRENCY = 3;");
    expect(source).toContain("runWithConcurrency(profiles, TEST_ALL_CONCURRENCY");
    // 重入判据用 ref：同一帧连点两下时 state 还没落地
    expect(source).toContain("if (bulkRunRef.current) return;");
    expect(source).toContain("bulkRunRef.current = true;");
    // 单台失败只记在它自己的芯片上，整批照常跑完
    expect(source).toContain("await testConnection(profile, false);");
  });

  it("跑完把进度清掉，并用成功提示收口", async () => {
    const source = await readSource();
    expect(source).toContain('setOk("已测试 " + String(profiles.length) + " 台主机")');
    expect(source).toContain("setBulk(undefined);");
  });
});

describe("③ 点芯片打开详情抽屉（展示巡检数据）", () => {
  it("抽屉走既有的 overlay 通道，内容含系统 / CPU / 内存 / 磁盘 / 上次测试", async () => {
    const source = await readSource();
    const start = source.indexOf("{inspect !== undefined &&");
    const end = source.indexOf('{!loaded && <p className="uniterminal-hint">', start);
    expect(start).toBeGreaterThan(-1);
    expect(end).toBeGreaterThan(start);
    const drawer = source.slice(start, end);

    expect(drawer).toContain('className="uniterminal-overlay"');
    expect(drawer).toContain('className="uniterminal-overlay-panel"');
    expect(drawer).toContain("drawerRows(inspect.data, testResults[target.id], now)");
    // 加载中与失败都要有明确文案
    expect(drawer).toContain("正在巡检这台主机…");
    expect(drawer).toContain('"巡检失败：" + inspect.error');
    // 抽屉里两个动作按钮（外加一个必须有的关闭）
    expect(drawer).toMatch(/>\s*重新巡检\s*<\/button>/);
    expect(drawer).toMatch(/>\s*测试连接\s*<\/button>/);
    expect(drawer).toMatch(/>\s*关闭\s*<\/button>/);
    // 弹层不用 fixed（主题加 transform 会把 fixed 的包含块换掉）
    expect(drawer).not.toContain("position: fixed");
  });

  it("点芯片先开抽屉再发巡检请求，接口按契约走 /profiles/inspect", async () => {
    const source = await readSource();
    expect(source).toContain("onClick={() => openInspect(profile)}");
    expect(source).toContain('api.post<ProfileInspect>("/api/uniterminal/profiles/inspect", {');
    expect(source).toContain("id: profileId,");
    expect(source).toContain("function openInspect(profile: HostProfile): void {");
    // 抽屉关掉之后回来的响应要丢掉，别把抽屉又打开
    expect(source).toContain("current !== undefined && current.profileId === profileId");
  });

  it("抽屉里的行由纯函数给（格式只有一个出处）", async () => {
    const source = await readSource();
    expect(source).toContain("export function drawerRows(");
    for (const label of ['label: "系统"', 'label: "CPU"', 'label: "内存"', 'label: "磁盘"', 'label: "上次测试"']) {
      expect(source).toContain(label);
    }
  });
});

describe("④ 收藏置顶", () => {
  it("星标在行内可切换，读屏读得出动作与对象", async () => {
    const source = await readSource();
    expect(source).toContain('className="uniterminal-favorite"');
    expect(source).toContain("aria-pressed={profile.pinned === true}");
    expect(source).toContain('aria-label={"收藏：" + profile.name}');
    // 动作交给 aria-pressed：切换按钮的读法就是"收藏：web-01，已按下 / 未按下"
    expect(source).toContain("aria-pressed={profile.pinned === true}");
    // 圆角星图标而不是 ★/☆ 字形：字形尖端太锐，不同机器胖瘦还不一致
    expect(source).toContain("<StarIcon filled={profile.pinned === true} />");
    // 收藏后只染色（琥珀），不加底色——一行里已经有芯片和按钮两个方块了
    expect(source).toContain("color: profile.pinned === true ? COLOR_FAVORITE : \"inherit\"");
    expect(source).toContain("onClick={() => void togglePinned(profile)}");
  });

  it("有一处「收藏」汇总区，位置在根层主机与分组之前", async () => {
    const source = await readFile(new URL("../../src/client/HostListView.tsx", import.meta.url), "utf8");

    // 只在有收藏时才出现：空区块占着首屏是最没意义的一行
    expect(source).toMatch(/\{favorites\.length > 0 && \(/);
    expect(source).toContain('className="uniterminal-favorites-head"');
    // 同一台主机在收藏区与自己的分组里各出现一次是刻意的，不能靠"去重"看起来少一半
    expect(source).toMatch(/\{favorites\.map\(\(profile\) => row\(profile, 0\)\)\}/);
    // 必须排在滚动容器的开头：收藏要随点随到，而不是藏在列表末尾
    const scroller = source.indexOf('className="uniterminal-col uniterminal-fill"');
    const favorites = source.indexOf("favorites.length > 0 && (");
    const rootRows = source.indexOf("rootProfiles.filter((profile) => !filtering");
    expect(favorites).toBeGreaterThan(scroller);
    expect(favorites).toBeLessThan(rootRows);
  });

  it("三个渲染位置各排一次序：收藏的在同一分组里排前面", async () => {
    const source = await readSource();
    expect(source).toContain("export function pinnedFirst<");
    expect(source).toContain("const rootProfiles = pinnedFirst(");
    expect(source).toContain("const strays = pinnedFirst(");
    expect(source).toContain("const members = pinnedFirst(");
  });

  it("pinned 落进 Profile 契约，回写失败要退回原值", async () => {
    const source = await readSource();
    expect(source).toContain("pinned?: boolean;");
    expect(source).toContain("profile: { ...profile, pinned: next }");
    expect(source).toContain("apply(!next);");
    expect(source).toContain('setNotice("更新收藏失败：" + result.error.message)');
  });
});

describe("硬性视觉规则（违反即打回）", () => {
  /** 新加的那一段：从标记行到文件末尾——只能有独立的新块，不许插进已有规则的声明中间。 */
  const sectionOf = (css: string): string => {
    const at = css.indexOf("资产化第二段");
    expect(at).toBeGreaterThan(-1);
    // 段头那条注释之前必须是一条完整规则的 }：否则就是插进了别人的声明中间（声明顺序是契约）
    const head = css.lastIndexOf("/*", at);
    expect(head).toBeGreaterThan(-1);
    expect(css.slice(0, head).trimEnd().endsWith("}")).toBe(true);
    return css.slice(head);
  };

  it("芯片固定宽度（文字长短不改行布局），选择器压得过 .uniterminal-pane button", async () => {
    const css = await readCss();
    const chip = /\.uniterminal-pane button\.uniterminal-status-chip \{[^}]*\}/s.exec(css)?.[0] ?? "";
    expect(chip).toContain("width: 92px");
    expect(chip).toContain("min-width: 92px");
    expect(chip).toContain("text-overflow: ellipsis");
    expect(chip).not.toContain("!important");
    // 星标同理：小方块，切换时不挪位
    expect(css).toMatch(/\.uniterminal-pane button\.uniterminal-favorite \{[^}]*width: 20px/s);
  });

  it("新规则里没有 !important、没有 position: fixed", async () => {
    const section = sectionOf(await readCss());
    expect(section).not.toContain("!important");
    expect(section).not.toContain("position: fixed");
  });

  it("不新增字号：新规则只许引用 --ut-font-sm / md / lg 三档", async () => {
    const css = await readCss();
    const section = sectionOf(css);
    const sizes = section.match(/font-size:[^;]*;/g) ?? [];
    for (const declaration of sizes) expect(declaration).toContain("var(--ut-font-");
    // 阶梯本身仍是三档，没有被"顺手"扩成四档
    expect((css.match(/--ut-font-(sm|md|lg):/g) ?? []).length).toBe(3);
  });

  it("抽屉底色只能来自共享的画布规则（Canvas + 主题渐变），新规则不写背景", async () => {
    const css = await readCss();
    const section = sectionOf(css);
    expect(section).not.toMatch(/background/);
    // 全表仍然只有一条不透明画布规则，且它点名了抽屉复用的那个表面
    expect((css.match(/background-color: Canvas;/g) ?? []).length).toBe(1);
    // 唯一那条画布规则的选择器里必须点名抽屉复用的表面（漏掉它 = 抽屉又透出背后的列表）
    const canvas = /[^{}]*\{[^}]*background-color: Canvas;/s.exec(css)?.[0] ?? "";
    expect(canvas).not.toBe("");
    expect(canvas.slice(0, canvas.indexOf("{"))).toContain(".uniterminal-overlay-panel");
    // 通道本身是 absolute inset:0（面板是定位上下文），不是 fixed
    expect(css).toMatch(/\.uniterminal-overlay \{[^}]*position: absolute/s);
  });

  it("危险色不新增常驻用法：新规则里不碰危险色变量", async () => {
    const section = sectionOf(await readCss());
    expect(section).not.toContain("--ut-danger");
    expect(section).not.toContain("uniterminal-danger-on-hover");
  });

  it("不用 emoji 当图标，文案里没有感叹号", async () => {
    const source = await readSource();
    for (const emoji of ["⭐", "✅", "❌", "🟢", "🔴", "🚨"]) expect(source).not.toContain(emoji);
    expect(source).not.toContain("！");
  });
});
