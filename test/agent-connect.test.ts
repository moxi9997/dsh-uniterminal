import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { TransportRegistry } from "../src/engine/registry.js";
import { SessionManager } from "../src/engine/session-manager.js";
import type { TransportAdapter, SessionHandle } from "../src/engine/types.js";
import { createRoutes } from "../src/routes.js";
import type { AgentConnectOutcome } from "../src/routes.js";
import { ProfileStore, type StoredProfile } from "../src/store/profile-store.js";
import { SecurityStore } from "../src/store/security.js";

const handle: SessionHandle = {
  id: "fake",
  kind: "ssh",
  capabilities: { exec: true, sftp: true, tunnel: true, resize: true },
  write: () => {},
  resize: () => {},
  onData: () => () => {},
  onClose: () => () => {},
  close: async () => {},
};

function fakeManager(seen: string[], failSecond = false): SessionManager {
  const registry = new TransportRegistry();
  const adapter: TransportAdapter = {
    kind: "ssh",
    capabilities: { exec: true, sftp: true, tunnel: true, resize: true },
    open: async (profile) => {
      seen.push(profile.password ?? "");
      if (failSecond && seen.length === 2) throw new Error("second channel failed");
      return handle;
    },
  };
  registry.register(adapter);
  return new SessionManager(registry, { bufferBytes: 16 });
}

const profile: StoredProfile = {
  id: "ecs",
  name: "ECS",
  kind: "ssh",
  groupId: null,
  host: "192.0.2.10",
  port: 22,
  user: "root",
  remember: true,
  auth: { kind: "password" },
  createdAt: 1,
  updatedAt: 1,
};

let dir = "";
beforeEach(async () => {
  dir = await mkdtemp(join(tmpdir(), "ut-agent-connect-"));
});
afterEach(async () => {
  await rm(dir, { recursive: true, force: true });
});

async function setup(manager: SessionManager): Promise<(id: string) => Promise<AgentConnectOutcome>> {
  const profiles = new ProfileStore(join(dir, "profiles.json"));
  const security = new SecurityStore(join(dir, "security"));
  const ready = Promise.all([profiles.load(), security.load()]).then(() => undefined);
  await ready;
  await profiles.upsert(profile);
  await security.put("profile:ecs", "saved-password");
  let connect: ((id: string) => Promise<AgentConnectOutcome>) | undefined;
  createRoutes(manager, {
    profiles,
    security,
    ready,
    onConnectReady: (fn) => {
      connect = fn;
    },
  });
  if (connect === undefined) throw new Error("connect callback was not exposed");
  return connect;
}

describe("agent connect helper", () => {
  it("opens a user + agent dual-channel session from the saved profile", async () => {
    const seen: string[] = [];
    const manager = fakeManager(seen);
    const connect = await setup(manager);

    const outcome = await connect("ecs");

    expect(outcome).toMatchObject({ ok: true, userSessionId: "s1", agentSessionId: "s2" });
    expect(manager.list().map((session) => session.channel)).toEqual(["user", "agent"]);
    expect(seen).toEqual(["saved-password", "saved-password"]);
  });

  it("closes the user channel when opening the agent channel fails", async () => {
    const seen: string[] = [];
    const manager = fakeManager(seen, true);
    const connect = await setup(manager);

    const outcome = await connect("ecs");

    expect(outcome.ok).toBe(false);
    expect(manager.list()).toHaveLength(0);
  });

  it("reports an unknown saved profile without creating a session", async () => {
    const seen: string[] = [];
    const manager = fakeManager(seen);
    const connect = await setup(manager);

    const outcome = await connect("missing");

    expect(outcome).toMatchObject({ ok: false, code: "profile-not-found" });
    expect(manager.list()).toHaveLength(0);
  });
});
