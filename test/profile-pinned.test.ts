import type { IncomingMessage, ServerResponse } from "node:http";
import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { TransportRegistry } from "../src/engine/registry.js";
import { SessionManager } from "../src/engine/session-manager.js";
import { UNITERMINAL_ROUTES, createRoutes, matchRoute } from "../src/routes.js";
import type { WebRouteLike } from "../src/routes.js";
import { ProfileStore, parseProfilesFile, serializeProfilesFile } from "../src/store/profile-store.js";
import type { StoredProfile } from "../src/store/profile-store.js";

/**
 * 收藏（pinned）：存档层要能往返，路由层要能被读写，
 * 而**旧存档（没有这个字段）必须原样不动**——不补 false、不改写字节。
 */

const PROFILE: StoredProfile = {
  id: "p1",
  name: "Web 华东",
  kind: "ssh",
  groupId: null,
  host: "192.0.2.10",
  port: 2222,
  user: "deploy",
  createdAt: 0,
  updatedAt: 0,
};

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

async function call(
  routes: WebRouteLike[],
  pathname: string,
  options: { method?: string; body?: unknown } = {},
): Promise<Captured> {
  const route = matchRoute(routes, pathname);
  if (route === undefined) throw new Error("no route matches: " + pathname);
  const response = fakeResponse();
  await route.handler(
    fakeRequest("127.0.0.1", options.method ?? "GET", options.body, pathname),
    response.res,
  );
  return response.captured;
}

/** 旧存档的原文：一点 pinned 的影子都没有。 */
const LEGACY_TEXT = JSON.stringify({ version: 2, groups: [], profiles: [PROFILE] }, null, 2) + "\n";

let dir = "";

beforeEach(async () => {
  dir = await mkdtemp(join(tmpdir(), "uniterminal-pinned-"));
});

afterEach(async () => {
  await rm(dir, { recursive: true, force: true });
});

const fileOf = (): string => join(dir, "profiles.json");

async function onDisk(): Promise<{ profiles: StoredProfile[] }> {
  return JSON.parse(await readFile(fileOf(), "utf8")) as { profiles: StoredProfile[] };
}

describe("profile store: pinned", () => {
  it("round-trips pinned through the file", async () => {
    const store = new ProfileStore(fileOf());
    await store.load();
    await store.upsert({ ...PROFILE, pinned: true });
    expect(store.get("p1")?.pinned).toBe(true);

    const reloaded = new ProfileStore(fileOf());
    await reloaded.load();
    expect(reloaded.get("p1")?.pinned).toBe(true);
    expect((await onDisk()).profiles.find((entry) => entry.id === "p1")?.pinned).toBe(true);
  });

  it("keeps an explicit false and lets a later update flip it back", async () => {
    const store = new ProfileStore(fileOf());
    await store.load();
    await store.upsert({ ...PROFILE, pinned: false });
    expect((await onDisk()).profiles.find((entry) => entry.id === "p1")?.pinned).toBe(false);

    await store.upsert({ ...PROFILE, pinned: true });
    const reloaded = new ProfileStore(fileOf());
    await reloaded.load();
    expect(reloaded.get("p1")?.pinned).toBe(true);
  });

  it("reads an old archive without the field as not pinned and rewrites nothing", async () => {
    await writeFile(fileOf(), LEGACY_TEXT, "utf8");
    const store = new ProfileStore(fileOf());
    await store.load();

    // 旧存档没有这个字段：读作 false，但**不补值**
    expect(store.get("p1")?.pinned).toBeUndefined();
    expect(store.get("p1")?.pinned === true).toBe(false);
    // 加载不迁移就不落盘，旧文件一个字节都不动
    expect(await readFile(fileOf(), "utf8")).toBe(LEGACY_TEXT);
    // 幂等：解析后再序列化与原文逐字节相同（解析时补成 false 会破坏这一条）
    expect(serializeProfilesFile(parseProfilesFile(LEGACY_TEXT).data)).toBe(LEGACY_TEXT);
  });
});

describe("GET/POST /api/uniterminal/profiles: pinned", () => {
  interface Fixture {
    routes: WebRouteLike[];
    profiles: ProfileStore;
  }

  async function setup(): Promise<Fixture> {
    const profiles = new ProfileStore(fileOf());
    const registry = new TransportRegistry();
    const manager = new SessionManager(registry, { bufferBytes: 16 });
    const ready = profiles.load().then(() => undefined);
    const routes = createRoutes(manager, { profiles, ready });
    await ready;
    return { routes, profiles };
  }

  const save = (routes: WebRouteLike[], body: Record<string, unknown>): Promise<Captured> =>
    call(routes, UNITERMINAL_ROUTES.profiles, { method: "POST", body: { profile: body } });

  it("persists pinned on create and shows it in the list", async () => {
    const fixture = await setup();

    const created = await save(fixture.routes, { id: "p1", name: "Web 华东", kind: "ssh", pinned: true });
    expect(created.status).toBe(201);
    expect((created.body as { profile?: { pinned?: boolean } }).profile?.pinned).toBe(true);

    const listed = await call(fixture.routes, UNITERMINAL_ROUTES.profiles);
    const profile = (listed.body as { profiles: { id: string; pinned?: boolean }[] }).profiles[0];
    expect(profile?.pinned).toBe(true);
    // 落盘的是真值，重开存档也还在
    expect((await onDisk()).profiles[0]?.pinned).toBe(true);
  });

  it("reports an explicit false for a host saved without the field", async () => {
    const fixture = await setup();

    const created = await save(fixture.routes, { id: "p1", name: "Web 华东", kind: "ssh" });
    expect(created.status).toBe(201);

    const listed = await call(fixture.routes, UNITERMINAL_ROUTES.profiles);
    const profile = (listed.body as { profiles: { pinned?: boolean }[] }).profiles[0];
    // 对外一律显式布尔，客户端不必自己兜底 undefined
    expect(profile?.pinned).toBe(false);
    // 但没给过的字段不落盘：旧存档的形状不被改写
    expect(await readFile(fileOf(), "utf8")).not.toContain("pinned");
  });

  it("round-trips an update that clears the favorite", async () => {
    const fixture = await setup();
    await save(fixture.routes, { id: "p1", name: "Web 华东", kind: "ssh", pinned: true });

    const updated = await save(fixture.routes, { id: "p1", name: "Web 华东", kind: "ssh", pinned: false });
    expect(updated.status).toBe(201);
    expect((updated.body as { profile?: { pinned?: boolean } }).profile?.pinned).toBe(false);

    const reloaded = new ProfileStore(fileOf());
    await reloaded.load();
    expect(reloaded.get("p1")?.pinned).toBe(false);
  });

  it("rejects a non-boolean pinned instead of silently dropping it", async () => {
    const fixture = await setup();

    const rejected = await save(fixture.routes, { id: "p1", name: "Web 华东", kind: "ssh", pinned: "yes" });

    expect(rejected.status).toBe(400);
    expect(String((rejected.body as { error?: unknown }).error)).toContain("pinned");
    expect(fixture.profiles.list()).toEqual([]);
  });
});
