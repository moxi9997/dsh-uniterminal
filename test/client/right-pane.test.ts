import { describe, expect, it } from "vitest";
import { closeOwnedSidebarTabs, detectRightPane, registerTab } from "../../src/client/right-pane.js";

describe("detectRightPane", () => {
  it("prefers betterSidebar when both registries exist", () => {
    expect(
      detectRightPane({ betterSidebar: { registerTab() {} }, sidebarRightTabs: { register() {} } }),
    ).toBe("betterSidebar");
  });

  it("falls back to the official registry", () => {
    expect(detectRightPane({ sidebarRightTabs: { register() {} } })).toBe("sidebarRightTabs");
  });

  it("reports none when neither exists", () => {
    expect(detectRightPane({})).toBe("none");
  });
});

describe("registerTab", () => {
  it("registers into whichever registry exists", () => {
    const calls: unknown[] = [];
    const result = registerTab(
      { betterSidebar: { registerTab: (descriptor: unknown) => void calls.push(descriptor) } },
      { id: "uniterminal", title: () => "UniTerminal", component: () => null },
    );
    expect(result).toEqual({ ok: true, target: "betterSidebar" });
    expect(calls).toHaveLength(1);
  });

  it("returns an error instead of throwing when registration fails", () => {
    const result = registerTab(
      {
        betterSidebar: {
          registerTab() {
            throw new Error("duplicate id");
          },
        },
      },
      { id: "uniterminal", title: () => "UniTerminal", component: () => null },
    );
    expect(result.ok).toBe(false);
    expect(result.error).toContain("duplicate id");
  });

  it("reports a diagnosable failure when no registry exists", () => {
    const result = registerTab({}, { id: "uniterminal", title: () => "UniTerminal", component: () => null });
    expect(result).toEqual({ ok: false, target: "none", error: "no right-pane registry available" });
  });

  it("returns the registry disposer so disabling the plugin can unregister the type", () => {
    const dispose = () => {};
    const result = registerTab(
      { betterSidebar: { registerTab: () => dispose } },
      { id: "uniterminal", title: () => "UniTerminal", component: () => null },
    );
    expect(result.ok).toBe(true);
    expect(result.dispose).toBe(dispose);
  });
});

describe("closeOwnedSidebarTabs", () => {
  it("closes only tabs of our kind in the current sidebar-right session", () => {
    const closed: [string, string][] = [];
    const count = closeOwnedSidebarTabs({
      betterSidebar: { getSnapshot: () => ({ sessionId: "s1" }) },
      sidebarRight: {
        tabsIn: () => [
          { id: "t1", kind: "ssh-dual-terminal" },
          { id: "t2", kind: "files" },
          { id: "t3", kind: "ssh-dual-terminal" },
        ],
        closeIn: (sessionId: string, tabId: string) => void closed.push([sessionId, tabId]),
      },
    });
    expect(count).toBe(2);
    expect(closed).toEqual([["s1", "t1"], ["s1", "t3"]]);
  });

  it("falls back to closing the active tab when no tab inventory is available", () => {
    const closed: string[] = [];
    const count = closeOwnedSidebarTabs({
      sidebarRight: {
        active: () => ({ id: "only", kind: "ssh-dual-terminal" }),
        close: (id: string) => void closed.push(id),
      },
    });
    expect(count).toBe(1);
    expect(closed).toEqual(["only"]);
  });
});
