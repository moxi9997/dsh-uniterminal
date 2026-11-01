import type { IncomingMessage, ServerResponse } from "node:http";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { TransportRegistry } from "../src/engine/registry.js";
import { SessionManager } from "../src/engine/session-manager.js";
import { UNITERMINAL_ROUTES, createRoutes, matchRoute } from "../src/routes.js";
import type { WebRouteLike } from "../src/routes.js";
import { ProfileStore } from "../src/store/profile-store.js";

/**
 * 显式保存口令（用户实报）：
 * 导入主机 → 输入密码 → 勾「记住密码」→ 点「保存配置」，界面显示「已保存配置」，
 * 但凭据库里什么都没有，回头一测收到 password required。
 * 原因是口令只在"会话成功建立"之后才写库，而「保存配置」只写档案。
 *
 * 这条路由此新增：POST /profiles/remember-password { profileId, password }。
 * 它写的是与连接路径同一个 ref（profile:<id>），后写覆盖先写。
 */

interface Captured {
  status: number;
  body: unknown;
  raw?: string;
}

function fakeRequest(address: string, method: string, body?: unknown, url?: string): IncomingMessage {
  const chunks = body === undefined ? [] : [Buffer.from(JSON.stringify(body))];
  const request = {
    method,
    url,
    socket: { remoteAddress: address, localPort: 7001 },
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

const LOOPBACK = "127.0.0.1";

const call = async (
  routes: WebRouteLike[],
  path: string,
  options: { method?: string; body?: unknown; address?: string },
): Promise<Captured> => {
  const route =
    matchRoute(routes, path) ?? (() => {
      throw new Error("route not found: " + path);
    })();
  const { res, captured } = fakeResponse();
  await route.handler(
    fakeRequest(options.address ?? LOOPBACK, options.method ?? "POST", options.body, path),
    res,
  );
  return captured;
};

describe("POST /api/uniterminal/profiles/remember-password", () => {
  let dir: string;
  const stored = new Map<string, string>();

  const securityFake = {
    state: () => ({ version: 1 as const, mode: "plain" as const, storage: "file" as const }),
    load: async () => {},
    put: async (ref: string, secret: string) => {
      stored.set(ref, secret);
    },
    get: async (ref: string) => stored.get(ref),
    remove: async (ref: string) => {
      stored.delete(ref);
    },
    listRefs: async () => [...stored.keys()],
  };

  const setup = async (withSecurity = true): Promise<WebRouteLike[]> => {
    dir = await mkdtemp(join(tmpdir(), "uniterminal-remember-"));
    const profiles = new ProfileStore(join(dir, "profiles.json"));
    const ready = profiles.load();
    const manager = new SessionManager(new TransportRegistry());
    const routes = createRoutes(manager, {
      profiles,
      ready,
      ...(withSecurity ? { security: securityFake as never } : {}),
    });
    await ready;
    return routes;
  };

  beforeEach(() => {
    stored.clear();
  });

  afterEach(async () => {
    await rm(dir, { recursive: true, force: true });
  });

  it("writes the secret to the same ref the connect path uses", async () => {
    const routes = await setup();
    const result = await call(routes, UNITERMINAL_ROUTES.profilesRemember, {
      body: { profileId: "p1", password: "hunter2" },
    });

    expect(result.status).toBe(200);
    expect(result.body).toEqual({ ok: true });
    expect(stored.get("profile:p1")).toBe("hunter2");
  });

  it("never echoes the secret back", async () => {
    const routes = await setup();
    const result = await call(routes, UNITERMINAL_ROUTES.profilesRemember, {
      body: { profileId: "p1", password: "hunter2" },
    });

    expect(result.raw ?? "").not.toContain("hunter2");
  });

  it("refuses a body without profileId or password", async () => {
    const routes = await setup();
    expect((await call(routes, UNITERMINAL_ROUTES.profilesRemember, { body: { password: "x" } })).status).toBe(400);
    expect((await call(routes, UNITERMINAL_ROUTES.profilesRemember, { body: { profileId: "p1" } })).status).toBe(400);
    // 空口令不算"记住"：写一条空的会盖掉库里真正可用的那条
    expect(
      (await call(routes, UNITERMINAL_ROUTES.profilesRemember, { body: { profileId: "p1", password: "" } })).status,
    ).toBe(400);
    expect(stored.size).toBe(0);
  });

  it("answers 405 for a non-POST", async () => {
    const routes = await setup();
    expect(
      (await call(routes, UNITERMINAL_ROUTES.profilesRemember, { method: "GET" })).status,
    ).toBe(405);
  });

  it("answers 503 when no security store is injected", async () => {
    const routes = await setup(false);
    expect(
      (
        await call(routes, UNITERMINAL_ROUTES.profilesRemember, {
          body: { profileId: "p1", password: "hunter2" },
        })
      ).status,
    ).toBe(503);
  });

  it("refuses a non-loopback peer", async () => {
    const routes = await setup();
    expect(
      (
        await call(routes, UNITERMINAL_ROUTES.profilesRemember, {
          address: "192.0.2.9",
          body: { profileId: "p1", password: "hunter2" },
        })
      ).status,
    ).toBe(403);
    expect(stored.size).toBe(0);
  });
});
