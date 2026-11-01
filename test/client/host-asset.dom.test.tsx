// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { HostListView } from "../../src/client/HostListView.js";

/**
 * 资产化四项的**真 DOM** 回归锁。
 *
 * 源码断言只能证明"字写在那儿"，证明不了这几件事真的会发生：
 * ① 点「测试全部」之后两台主机的芯片真的变成 ✓ 123 ms；
 * ② 点芯片真的打开抽屉，抽屉里真的是格式化后的巡检数据；
 * ③ 点星标真的把 pinned 回写出去、aria-pressed 跟着翻。
 *
 * 【怎么处理 fetch】与 host-menu-keyboard.dom.test.tsx 同一套打法：vi.mock 掉 ./api.js。
 * 打桩状态放在 vi.hoisted 里——工厂会被提升到 import 之前，引用模块级常量会撞 TDZ。
 */
const control = vi.hoisted(() => ({
  calls: [] as { path: string; body: unknown }[],
  pending: [] as { path: string; resolve: (value: unknown) => void }[],
  hold: false,
  /** 非空时巡检回一次结构化失败：抽屉要把它翻成明确文案。 */
  inspectError: undefined as string | undefined,
}));

const INSPECT = {
  ok: true,
  at: 1,
  os: { name: "Ubuntu", version: "22.04" },
  cpu: { cores: 8 },
  mem: { totalMb: 8192, usedMb: 3072 },
  disk: [{ mount: "/", pct: 42 }],
};

vi.mock("../../src/client/api.js", () => ({
  api: {
    get: (path: string) =>
      Promise.resolve(
        path.includes("/profiles")
          ? {
              ok: true,
              data: {
                profiles: [
                  { id: "p1", name: "web-01", kind: "ssh", groupId: null, host: "192.0.2.10", port: 22 },
                  { id: "p2", name: "db-01", kind: "ssh", groupId: "g1", host: "192.0.2.11", port: 22, pinned: true },
                ],
                groups: [{ id: "g1", name: "工程", parentId: null }],
              },
            }
          : { ok: true, data: { refs: [] } },
      ),
    post: (path: string, body: unknown) => {
      control.calls.push({ path, body });
      if (control.hold && path.endsWith("/profiles/test")) {
        return new Promise((resolve) => {
          control.pending.push({ path, resolve });
        });
      }
      if (path.endsWith("/profiles/test")) {
        return Promise.resolve({ ok: true, data: { ok: true, ms: 123 } });
      }
      if (path.endsWith("/profiles/inspect")) {
        if (control.inspectError !== undefined) {
          return Promise.resolve({
            ok: false,
            error: {
              message: control.inspectError,
              status: 200,
              payload: { ok: false, error: control.inspectError },
            },
          });
        }
        return Promise.resolve({ ok: true, data: INSPECT });
      }
      return Promise.resolve({ ok: true, data: {} });
    },
  },
  errorText: () => "请求失败",
}));

vi.mock("../../src/client/inject-css.js", () => ({ ensureUniterminalCss: () => undefined }));

afterEach(() => {
  cleanup();
  control.calls.length = 0;
  control.pending.length = 0;
  control.hold = false;
  control.inspectError = undefined;
});

const renderList = async (): Promise<void> => {
  render(<HostListView onSelect={() => undefined} onManualConnect={() => undefined} />);
  await screen.findByRole("button", { name: "更多操作：web-01" });
};

describe("行内状态芯片（真 DOM）", () => {
  it("没测过时显示「未测试」", async () => {
    await renderList();
    expect(screen.getByRole("button", { name: "巡检详情：web-01，未测试" })).toBeDefined();
  });

  it("「测试全部」跑完，两台主机的芯片都变成 ✓ 123 ms", async () => {
    const user = userEvent.setup();
    await renderList();

    await user.click(screen.getByRole("button", { name: "测试全部" }));

    // 芯片是常驻状态：一次测试之后它自己变成结论，不再 10 秒后消失
    await waitFor(() => {
      expect(screen.getByRole("button", { name: "巡检详情：web-01，✓ 123 ms" })).toBeDefined();
      // db-01 是收藏主机：收藏区一份、它自己的分组里一份，两份的芯片是同一个结论
      expect(screen.getAllByRole("button", { name: "巡检详情：db-01，✓ 123 ms" })).toHaveLength(2);
    });
    // 跑完按钮回到可点状态，并给一句成功反馈（失败的那台由它自己的芯片说话）
    expect(screen.getByRole("button", { name: "测试全部" }).hasAttribute("disabled")).toBe(false);
    expect(screen.getByText("已测试 2 台主机")).toBeDefined();
  });

  it("运行中按钮显示进度并禁用；再点一次不会重入", async () => {
    const user = userEvent.setup();
    control.hold = true;
    await renderList();

    await user.click(screen.getByRole("button", { name: "测试全部" }));
    await waitFor(() => expect(control.pending.length).toBe(2));

    const running = screen.getByRole("button", { name: "测试全部 0/2" });
    expect(running.hasAttribute("disabled")).toBe(true);

    // 重复点击不重入：请求数不会因为再点一次而变多
    await user.click(running);
    expect(control.pending.length).toBe(2);

    // 放行两台，收口回「测试全部」
    for (const item of control.pending.splice(0)) item.resolve({ ok: true, data: { ok: true, ms: 123 } });
    await waitFor(() => {
      expect(screen.getByRole("button", { name: "测试全部" }).hasAttribute("disabled")).toBe(false);
    });
  });
});

describe("巡检详情抽屉（真 DOM）", () => {
  it("点芯片打开抽屉，展示格式化后的系统 / CPU / 内存 / 磁盘", async () => {
    const user = userEvent.setup();
    await renderList();

    await user.click(screen.getByRole("button", { name: "巡检详情：web-01，未测试" }));

    expect(await screen.findByText("主机 web-01")).toBeDefined();
    expect(await screen.findByText("Ubuntu 22.04")).toBeDefined();
    expect(screen.getByText("8 核")).toBeDefined();
    expect(screen.getByText("3.0 / 8.0 GB（38%）")).toBeDefined();
    expect(screen.getByText("/ 42%")).toBeDefined();
    // 没有测过时"上次测试"也有话说
    expect(screen.getByText("还没有测试过")).toBeDefined();

    // 抽屉里的两个动作按钮 + 关闭
    expect(screen.getByRole("button", { name: "重新巡检" })).toBeDefined();
    expect(screen.getByRole("button", { name: "测试连接" })).toBeDefined();
    await user.click(screen.getByRole("button", { name: "关闭" }));
    expect(screen.queryByText("主机 web-01")).toBeNull();
  });

  it("巡检失败时抽屉里有明确文案，不是一片空白", async () => {
    const user = userEvent.setup();
    control.inspectError = "无法读取这台主机的系统信息";
    await renderList();

    // db-01 被收藏了，两处各有一个芯片；点哪一份都能打开同一份巡检抽屉
    await user.click(screen.getAllByRole("button", { name: "巡检详情：db-01，未测试" })[0]!);

    expect(await screen.findByText("巡检失败：无法读取这台主机的系统信息")).toBeDefined();
    // 失败时也要能把抽屉关掉：动作按钮一直都在
    expect(screen.getByRole("button", { name: "重新巡检" })).toBeDefined();
    await user.click(screen.getByRole("button", { name: "关闭" }));
    expect(screen.queryByText("主机 db-01")).toBeNull();
  });
});

describe("收藏置顶（真 DOM）", () => {
  it("星标读得出动作与对象，点一下回写 pinned", async () => {
    const user = userEvent.setup();
    await renderList();

    // 收藏过的先渲染成 ★（命中列表里 pinned: true 的 db-01）
    // 收藏区与分组里各有一个星标，两个都必须是已按下——状态只有一份，渲染有两处
    const pinnedStars = screen.getAllByRole("button", { name: "收藏：db-01" });
    expect(pinnedStars).toHaveLength(2);
    const pinnedStar = pinnedStars[0]!;
    expect(pinnedStar.getAttribute("aria-pressed")).toBe("true");
    // 圆角星是 SVG（文字内容为空），实心与否由 fill 表达；收藏时再染成琥珀色
    expect(pinnedStar.querySelector("svg")).not.toBeNull();
    expect(pinnedStar.querySelector("svg")!.getAttribute("fill")).toBe("currentColor");
    expect(pinnedStar.style.color).not.toBe("");

    const star = screen.getByRole("button", { name: "收藏：web-01" });
    expect(star.getAttribute("aria-pressed")).toBe("false");
    expect(star.querySelector("svg")).not.toBeNull();
    expect(star.querySelector("svg")!.getAttribute("fill")).toBe("none");

    await user.click(star);

    // 本地立刻切换（不等回写）。收藏之后这台主机多了一份（收藏区），
    // 所以查的是"所有同名星标"：两处都必须显示已收藏——状态只有一份，渲染有两处。
    await waitFor(() => {
      const stars = screen.getAllByRole("button", { name: "收藏：web-01" });
      expect(stars).toHaveLength(2);
      for (const item of stars) expect(item.getAttribute("aria-pressed")).toBe("true");
    });
    const afterPin = screen.getAllByRole("button", { name: "收藏：web-01" });
    expect(afterPin[0]!.querySelector("svg")!.getAttribute("fill")).toBe("currentColor");
    const write = control.calls.find((call) => call.path === "/api/uniterminal/profiles");
    expect(JSON.stringify(write?.body)).toContain('"pinned":true');
    expect(JSON.stringify(write?.body)).toContain('"id":"p1"');
  });
});
