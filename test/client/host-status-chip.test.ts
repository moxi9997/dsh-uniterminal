import { describe, expect, it } from "vitest";
import {
  CHIP_DIM_AFTER_MS,
  CHIP_STALE_AFTER_MS,
  chipState,
  drawerRows,
  pinnedFirst,
  runWithConcurrency,
  shortReason,
  TEST_ALL_CONCURRENCY,
  type HostTestResult,
} from "../../src/client/HostListView.js";

/**
 * 资产化改造的**纯逻辑**：芯片状态机 / 收藏排序 / 抽屉数据格式化 / 定并发。
 *
 * 为什么这些必须是纯函数：它们各自都有一个"看起来对、过一会儿就不对"的时间维度——
 * 成功结论什么时候变暗、什么时候该忘掉；失败结论为什么不随时间消失；
 * 一批测试里某一台失败会不会拖垮整批。把这些判据留在组件里，就只能靠人盯着屏幕验，
 * 而屏幕上的 5 分钟 / 30 分钟是等不来的。
 */
const AT = 1_700_000_000_000;

describe("芯片状态机（chipState）", () => {
  it("没测过：未测试，不变暗", () => {
    expect(chipState(undefined, AT)).toEqual({ kind: "none", label: "未测试", dim: false });
  });

  it("刚测完：✓ 与往返毫秒，不变暗", () => {
    const result: HostTestResult = { ok: true, ms: 123, at: AT };
    expect(chipState(result, AT)).toEqual({ kind: "ok", label: "✓ 123 ms", dim: false });
  });

  it("5 分钟前测的：还没到变暗的那一刻（差 1 毫秒也算没到）", () => {
    const result: HostTestResult = { ok: true, ms: 123, at: AT };
    expect(chipState(result, AT + CHIP_DIM_AFTER_MS - 1).dim).toBe(false);
  });

  it("过了 5 分钟：文字不变，整块变暗", () => {
    const result: HostTestResult = { ok: true, ms: 123, at: AT };
    const chip = chipState(result, AT + CHIP_DIM_AFTER_MS);
    expect(chip.dim).toBe(true);
    // 变暗只是"不醒目"，结论本身还在——不然后台一忙就看不见延迟了
    expect(chip.kind).toBe("ok");
    expect(chip.label).toBe("✓ 123 ms");
  });

  it("29 分钟：仍然只是变暗，没有回到「未测试」", () => {
    const result: HostTestResult = { ok: true, ms: 123, at: AT };
    expect(chipState(result, AT + CHIP_STALE_AFTER_MS - 1000).kind).toBe("ok");
  });

  it("30 分钟：回落到「未测试」（半小时前的延迟不代表现在可达）", () => {
    const result: HostTestResult = { ok: true, ms: 123, at: AT };
    expect(chipState(result, AT + CHIP_STALE_AFTER_MS)).toEqual({
      kind: "none",
      label: "未测试",
      dim: false,
    });
  });

  it("失败留到下一次测试：三个小时后仍然是 ✗", () => {
    const failed: HostTestResult = { ok: false, error: "密码不正确", at: AT };
    const chip = chipState(failed, AT + 3 * 60 * 60 * 1000);
    // 失败是状态，不是快照：它不该像成功那样被时间收口
    expect(chip.kind).toBe("fail");
    expect(chip.label).toBe("✗ 密码不正确");
    expect(chip.dim).toBe(false);
  });

  it("失败不受 5 分钟闸门影响：永远不会变暗成「快忘掉的样子」", () => {
    const failed: HostTestResult = { ok: false, error: "超时", at: AT };
    expect(chipState(failed, AT + CHIP_DIM_AFTER_MS + 1).dim).toBe(false);
  });

  it("成功结论里没有毫秒时按 0 写，不出现 undefined", () => {
    expect(chipState({ ok: true, at: AT }, AT).label).toBe("✓ 0 ms");
  });
});

/**
 * 上面那一组锁的是**行为**（临界点前 1 毫秒 / 前 1 秒仍属上一档），但阈值全部由那两个常量算出来——
 * 它挡不住"把 30 分钟改成 60 分钟"这类改动：常量一动，输入与期望一起动，断言永远成立。
 *
 * 这一组把**数字本身**钉死，而且**刻意不引用那两个常量**：
 * 「5 分钟后变暗、30 分钟后回落到未测试」是验收标准里写明的两条，
 * 实现里换成 60 分钟时，这里的字面量必须红。
 */
describe("两道闸门的数字是设计值（字面量，不随常量漂移）", () => {
  it("常量值就是 5 分钟与 30 分钟", () => {
    expect(CHIP_DIM_AFTER_MS).toBe(5 * 60 * 1000);
    expect(CHIP_STALE_AFTER_MS).toBe(30 * 60 * 1000);
  });

  it("端到端：4 分钟仍亮、6 分钟变暗、29 分钟仍是结论、31 分钟回未测试", () => {
    const result: HostTestResult = { ok: true, ms: 123, at: AT };

    // 4 分钟：还在 5 分钟内，不该变暗
    expect(chipState(result, AT + 4 * 60_000)).toEqual({ kind: "ok", label: "✓ 123 ms", dim: false });
    // 6 分钟：过了 5 分钟，文字不变、整块变暗
    expect(chipState(result, AT + 6 * 60_000)).toEqual({ kind: "ok", label: "✓ 123 ms", dim: true });
    // 29 分钟：还是结论（只是暗的）
    const at29 = chipState(result, AT + 29 * 60_000);
    expect(at29.kind).toBe("ok");
    expect(at29.dim).toBe(true);
    // 31 分钟：过了 30 分钟，回落成「未测试」
    expect(chipState(result, AT + 31 * 60_000)).toEqual({ kind: "none", label: "未测试", dim: false });
  });

  it("端到端：两个临界点也写死（5 分钟整开始变暗、30 分钟整回未测试）", () => {
    const result: HostTestResult = { ok: true, ms: 123, at: AT };

    expect(chipState(result, AT + 5 * 60_000 - 1).dim).toBe(false);
    expect(chipState(result, AT + 5 * 60_000).dim).toBe(true);
    expect(chipState(result, AT + 30 * 60_000 - 1).kind).toBe("ok");
    expect(chipState(result, AT + 30 * 60_000).kind).toBe("none");
  });
});

describe("失败原因只留一句短的（shortReason）", () => {
  it("剥掉后端带的那次动作前缀：芯片上只留原因，动作词由 ✗ 承担", () => {
    expect(shortReason("连接失败：密码不正确")).toBe("密码不正确");
    // 后端的错误前缀是给我们自己看的：挤进 92px 的芯片里只会变成 "unitermi…"
    // （前缀本身 11 字，剥掉之后剩下的才装得下；不剥就被 8 字上限切成半截）
    expect(shortReason("uniterminal: 超时")).toBe("超时");
    expect(shortReason("uniterminal：认证失败")).toBe("认证失败");
    // 只剥开头那一处：正文里出现的同名词不受影响（这里正好 8 字，不被截断）
    expect(shortReason("连接失败：unitermi")).toBe("unitermi");
  });

  it("超过 8 个字截断并加省略号（固定宽度放不下两段话）", () => {
    const long = "远端主机拒绝连接：没有到主机的路由";
    const short = shortReason(long);
    expect([...short].length).toBe(9);
    expect(short.endsWith("…")).toBe(true);
  });

  it("空原因写成「测试失败」——芯片不许出现一片空白", () => {
    expect(shortReason("")).toBe("测试失败");
    expect(shortReason("   ")).toBe("测试失败");
  });

  it("不是「失败」结尾的前缀不当作动作词剥掉", () => {
    expect(shortReason("HTTP 502")).toBe("HTTP 502");
  });
});

describe("收藏置顶（pinnedFirst）", () => {
  const host = (id: string, pinned?: boolean) => ({ id, ...(pinned === undefined ? {} : { pinned }) });

  it("收藏的排前面，其余保持原来的顺序", () => {
    const list = [host("a"), host("b", true), host("c"), host("d", true)];
    expect(pinnedFirst(list).map((item) => item.id)).toEqual(["b", "d", "a", "c"]);
  });

  it("没有收藏时顺序一个字都不动", () => {
    const list = [host("a"), host("b"), host("c")];
    expect(pinnedFirst(list).map((item) => item.id)).toEqual(["a", "b", "c"]);
  });

  it("pinned: false 与缺字段一样，都当未收藏", () => {
    const list = [host("a", false), host("b"), host("c", true)];
    expect(pinnedFirst(list).map((item) => item.id)).toEqual(["c", "a", "b"]);
  });

  it("不改动入参（列表来自 state，就地排序会让 React 看不出变化）", () => {
    const list = [host("a"), host("b", true)];
    const sorted = pinnedFirst(list);
    expect(list.map((item) => item.id)).toEqual(["a", "b"]);
    expect(sorted).not.toBe(list);
  });

  it("空表还是空表", () => {
    expect(pinnedFirst([])).toEqual([]);
  });
});

describe("巡检抽屉的数据格式化（drawerRows）", () => {
  /** 用本地时刻构造时间戳：格式化走的是本地小时/分钟，用 UTC 常量会让断言随时区飘。 */
  const at = new Date(2024, 9, 30, 14, 3, 0).getTime();
  const sameDay = new Date(2024, 9, 30, 18, 0, 0).getTime();
  const nextDay = new Date(2024, 10, 1, 9, 0, 0).getTime();

  const full = {
    ok: true,
    at,
    os: { name: "Ubuntu", version: "22.04" },
    cpu: { cores: 8 },
    mem: { totalMb: 8192, usedMb: 3072 },
    disk: [{ mount: "/", pct: 42 }, { mount: "/data", sizeMb: 1000, usedMb: 610 }],
  };

  it("固定五行：系统 / CPU / 内存 / 磁盘 / 上次测试", () => {
    expect(drawerRows(full, undefined, at).map((row) => row.label)).toEqual([
      "系统",
      "CPU",
      "内存",
      "磁盘",
      "上次测试",
    ]);
  });

  it("完整数据：系统带版本、核数带单位、内存 used/total 带百分比", () => {
    const rows = drawerRows(full, undefined, at);
    expect(rows[0]?.value).toBe("Ubuntu 22.04");
    expect(rows[1]?.value).toBe("8 核");
    // 3.0 / 8.0 GB（38%）：超过 1 GB 换成 GB，保留一位小数
    expect(rows[2]?.value).toBe("3.0 / 8.0 GB（38%）");
    // 磁盘只用「·」分段，pct 缺失时按 size/used 算
    expect(rows[3]?.value).toBe("/ 42% · /data 61%");
  });

  it("小容量照旧写 MB", () => {
    const rows = drawerRows({ mem: { totalMb: 512, usedMb: 128 } }, undefined, at);
    expect(rows[2]?.value).toBe("128 / 512 MB（25%）");
  });

  it("缺字段写「未提供」，抽屉里不出现空白格", () => {
    const rows = drawerRows({ os: {}, disk: [] }, undefined, at);
    expect(rows.map((row) => row.value)).toEqual([
      "未提供",
      "未提供",
      "未提供",
      "未提供",
      "还没有测试过",
    ]);
  });

  it("整台没采到时（data 为空也照样五行）", () => {
    expect(drawerRows(undefined, undefined, at).map((row) => row.value)).toEqual([
      "未提供",
      "未提供",
      "未提供",
      "未提供",
      "还没有测试过",
    ]);
  });

  it("上次测试：同一天只写时间，跨天带月-日", () => {
    const result: HostTestResult = { ok: true, ms: 12, at };
    expect(drawerRows(full, result, sameDay)[4]?.value).toBe("14:03");
    expect(drawerRows(full, result, nextDay)[4]?.value).toBe("10-30 14:03");
  });

  it("上次测试失败也照样有时间（失败是状态，时间照记）", () => {
    const failed: HostTestResult = { ok: false, error: "超时", at };
    expect(drawerRows(full, failed, sameDay)[4]?.value).toBe("14:03");
  });
});

describe("定并发（runWithConcurrency）", () => {
  const wait = (ms: number): Promise<void> => new Promise((resolve) => setTimeout(resolve, ms));

  it("并发不超过上限，而且真的用满三条车道", async () => {
    let inFlight = 0;
    let peak = 0;
    const seen: number[] = [];
    await runWithConcurrency([0, 1, 2, 3, 4, 5, 6], TEST_ALL_CONCURRENCY, async (item) => {
      inFlight += 1;
      peak = Math.max(peak, inFlight);
      seen.push(item);
      await wait(2);
      inFlight -= 1;
    });

    expect(TEST_ALL_CONCURRENCY).toBe(3);
    expect(peak).toBe(3);
    // 一台不漏、也不重复测
    expect(seen.sort((left, right) => left - right)).toEqual([0, 1, 2, 3, 4, 5, 6]);
  });

  it("单台失败不影响其它台：抛错被吃掉，后面的照常跑完", async () => {
    const done: string[] = [];
    await runWithConcurrency(["a", "b", "c", "d"], 2, async (item) => {
      if (item === "b") throw new Error("连接失败");
      done.push(item);
    });

    expect(done.sort()).toEqual(["a", "c", "d"]);
  });

  it("条目比上限少时不多开车道", async () => {
    let inFlight = 0;
    let peak = 0;
    await runWithConcurrency(["a", "b"], 3, async () => {
      inFlight += 1;
      peak = Math.max(peak, inFlight);
      await Promise.resolve();
      inFlight -= 1;
    });

    expect(peak).toBe(2);
  });

  it("空列表直接结束，一条都不调用", async () => {
    let calls = 0;
    await expect(
      runWithConcurrency([], 3, async () => {
        calls += 1;
      }),
    ).resolves.toBeUndefined();
    expect(calls).toBe(0);
  });
});
