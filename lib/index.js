import { homedir } from "node:os";
import { basename, dirname, join } from "node:path";
import { randomBytes, randomUUID } from "node:crypto";
import { appendFile, chmod, mkdir, readFile, rename, rm, stat, writeFile } from "node:fs/promises";
import { connect, createServer } from "node:net";
import { Writable } from "node:stream";
import { WebSocketServer } from "ws";
import Schema from "@deepseek-ai/schemastery";
// src/engine/types.ts
/** exec 通道类失败：路由层按 reason 映射状态码（未知会话 404 / 不支持 400 / 其余 500）。 */
var ExecChannelError = class extends Error {
	reason;
	constructor(reason, message) {
		super(message);
		this.name = "ExecChannelError";
		this.reason = reason;
	}
};
// src/host-diag.ts
const DIR = join(homedir(), ".dsh", "uniterminal");
const FILE = join(DIR, "diag.log");
/** 测试进程一律静默：诊断只服务于真实运行，测试数据不得污染用户日志。 */
const SILENT = process.env.VITEST === "true" || process.env.NODE_ENV === "test";
/** 追加一行 JSON 诊断记录；失败静默（诊断本身不得影响功能）。 */
function diag(event, data = {}) {
	if (SILENT) return;
	const line = JSON.stringify({
		ts: Date.now(),
		event,
		...data
	}) + "\n";
	mkdir(DIR, { recursive: true }).then(() => appendFile(FILE, line, "utf8")).catch(() => void 0);
}
// src/agent-tools.ts
/**
* M5-1：把「在这台机器的服务器上执行命令」交到**任意** AI 会话手里。
* 这里有两个出口，共用同一份实现：
*  - createSessionExec：两个模式的执行器（exec 走独立通道 / shell 写进用户正在用的 shell）；
*  - createAgentTools：注册给宿主的两个工具（列表 + 执行），服务由 index.ts 用 ctx.get 动态取。
* 宿主 tools 服务只按结构化最小契约本地声明，绝不 import 宿主内部包。
*/
/** 一条命令的默认上限：没有上限时，一条卡住的命令能把通道挂到天荒地老。 */
const DEFAULT_EXEC_TIMEOUT_MS = 6e4;
/** shell 模式的取回上限（字符数）：与传输层的 256 KiB 同一口径。 */
const SHELL_CAPTURE_LIMIT = 262144;
const messageOf$6 = (error) => error instanceof Error ? error.message : String(error);
const asExecError = (error) => error instanceof ExecChannelError ? error : new ExecChannelError("failed", messageOf$6(error));
/** ANSI 转义（OSC / CSI / 单字符序列）：提示符与颜色都夹带它们，不剥离就拼不出「整行只有标记」。 */
const ANSI_OSC = /\u001B\][^\u0007\u001B]*(?:\u0007|\u001B\\)/g;
const ANSI_CSI = /\u001B\[[0-?]*[ -/]*[@-~]/g;
const ANSI_SINGLE = /\u001B[@-Z\\-_]/g;
/** 只剥转义序列，不碰换行：CRLF 与裸 CR 的归一留给取回判据自己做。 */
function stripAnsi(text) {
	return text.replace(ANSI_OSC, "").replace(ANSI_CSI, "").replace(ANSI_SINGLE, "");
}
/** 归一：剥离 ANSI，并把 `\r\n` 与单独的 `\r` 统一成 `\n`（tty 的回显用 CRLF）。 */
function normalizeTerminalText(text) {
	return stripAnsi(text).replace(/\r\n?/g, "\n");
}
/** 被 chunk 切断的末尾转义序列先扣住：拆成两半的 `\u001B[` 会留下一截认不出的碎片。 */
function splitTrailingEscape(text) {
	const index = text.lastIndexOf("\x1B");
	if (index < 0) return {
		body: text,
		pending: ""
	};
	const tail = text.slice(index);
	return /^\u001B(?:\[[0-?]*[ -/]*[@-~]|\][^\u0007\u001B]*(?:\u0007|\u001B\\)|[@-Z\\-_])/.test(tail) ? {
		body: text,
		pending: ""
	} : {
		body: text.slice(0, index),
		pending: tail
	};
}
const lineStartOf = (text, index) => text.lastIndexOf("\n", index - 1) + 1;
function lineEndOf(text, index) {
	const found = text.indexOf("\n", index);
	return found < 0 ? text.length : found;
}
/** 标记那一行除空白之外别无他物。 */
function markerIsAloneOnLine(text, index, marker) {
	return text.slice(lineStartOf(text, index), index).trim() === "" && text.slice(index + marker.length, lineEndOf(text, index + marker.length)).trim() === "";
}
/** 我们自己敲进去的 `echo "标记"` 回显：标记前面紧挨着 echo，那不是命令的输出。 */
const markerIsOurEcho = (text, index) => /echo\s+"?$/.test(text.slice(0, index));
/**
* 找一个标记。「整行只有标记」是正常情形；整行形态一个也没有时（终端不回显，
* 提示符直接粘在标记前面）才退化成子串切分，并跳过我们自己敲的回显行——
* 否则命令还没跑完就会提前命中。
*/
function findMarker(text, marker, from) {
	for (let index = text.indexOf(marker, from); index >= 0; index = text.indexOf(marker, index + marker.length)) if (markerIsAloneOnLine(text, index, marker)) return {
		start: index,
		end: index + marker.length,
		wholeLine: true
	};
	for (let index = text.indexOf(marker, from); index >= 0; index = text.indexOf(marker, index + marker.length)) if (!markerIsOurEcho(text, index)) return {
		start: index,
		end: index + marker.length,
		wholeLine: false
	};
}
/** 提示符 + 我们敲的那行输入（`root@host:~# uname -a`）：输入不是输出，切掉。 */
function isOwnEchoLine(line, input) {
	const trimmed = line.trim();
	const command = input.trim();
	if (trimmed === "" || command === "") return false;
	if (trimmed === command) return true;
	if (!trimmed.endsWith(command)) return false;
	return /[#$%>]\s$/.test(trimmed.slice(0, trimmed.length - command.length));
}
/** 提示符残段：只有终端不回显（标记不独占一行）时，提示符才会落进取回内容里。 */
const PROMPT_HEAD = /^\S*[#$%>]\s/;
const PROMPT_TAIL = /[^\n]*[#$%>]\s*$/;
function trimEmptyEnds(lines) {
	while (lines.length > 0 && lines[0]?.trim() === "") lines.shift();
	while (lines.length > 0 && lines[lines.length - 1]?.trim() === "") lines.pop();
}
/** 只取两个标记之间的内容：区间在 begin 标记行之后、end 标记行之前。 */
function betweenMarkers(text, begin, end, command) {
	const normalized = normalizeTerminalText(text);
	const beginHit = findMarker(normalized, begin, 0);
	if (beginHit === void 0) return "";
	const from = beginHit.wholeLine ? lineEndOf(normalized, beginHit.end) + 1 : beginHit.end;
	const endHit = findMarker(normalized, end, from);
	const to = endHit === void 0 ? normalized.length : endHit.wholeLine ? lineStartOf(normalized, endHit.start) : endHit.start;
	const ownEchoes = [command, "echo " + end].flatMap((line) => line.split("\n"));
	const lines = normalized.slice(from, to).split("\n").filter((line) => !ownEchoes.some((input) => isOwnEchoLine(line, input)));
	trimEmptyEnds(lines);
	if (!beginHit.wholeLine && lines.length > 0) lines[0] = (lines[0] ?? "").replace(PROMPT_HEAD, "");
	if (endHit !== void 0 && !endHit.wholeLine && lines.length > 0) lines[lines.length - 1] = (lines[lines.length - 1] ?? "").replace(PROMPT_TAIL, "");
	trimEmptyEnds(lines);
	return lines.length === 0 ? "" : lines.join("\n") + "\n";
}
/** shell 模式：先把标记与命令敲进用户正在用的那个 shell，再从它的输出流里按标记取回。 */
async function runOnShell(source, request, timeoutMs, now, random) {
	const stamp = String(now()) + "_" + random();
	const begin = "__UT_BEGIN_" + stamp + "__";
	const end = "__UT_END_" + stamp + "__";
	const beginLine = "echo " + begin;
	const endLine = "echo " + end;
	const encoder = new TextEncoder();
	const decoder = new TextDecoder();
	let text = "";
	let pending = "";
	let truncated = false;
	let timedOut = false;
	let stop;
	const collected = new Promise((resolve) => {
		const unsubscribe = source.subscribe(request.sessionId, (chunk) => {
			const split = splitTrailingEscape(pending + decoder.decode(chunk, { stream: true }));
			pending = split.pending;
			text += normalizeTerminalText(split.body);
			if (text.length > SHELL_CAPTURE_LIMIT) {
				truncated = true;
				text = text.slice(0, SHELL_CAPTURE_LIMIT);
			}
			if (findMarker(text, end, 0) !== void 0) resolve();
		});
		const timer = setTimeout(() => {
			timedOut = true;
			resolve();
		}, timeoutMs);
		stop = () => {
			clearTimeout(timer);
			unsubscribe();
		};
	});
	try {
		source.write(request.sessionId, encoder.encode(beginLine + "\n" + request.command + "\n" + endLine + "\n"));
		await collected;
	} finally {
		stop?.();
	}
	return {
		stdout: betweenMarkers(text, begin, end, request.command),
		stderr: "",
		code: null,
		truncated,
		timedOut
	};
}
/**
* M5-5：命令预览与响应都必须抹掉口令/私钥的形状。审计下沉到本文件后这里是唯一实现，
* routes.ts 直接复用同一份——两份实现迟早会漂移成两种 scrub。
*/
const SECRET_SHAPES = [{
	pattern: /-----BEGIN [A-Z ]*PRIVATE KEY-----[\s\S]*?(?:-----END [A-Z ]*PRIVATE KEY-----|$)/g,
	replacement: "***PRIVATE KEY***"
}, {
	pattern: /(password|passwd|passphrase|secret|token)(\s*[=:]\s*)\S+/gi,
	replacement: "$1$2***"
}];
/** 只认形状不认具体值：不知道口令也能把它抹掉。 */
const scrubSecrets = (text) => SECRET_SHAPES.reduce((value, shape) => value.replace(shape.pattern, shape.replacement), text);
/** 审计里的命令预览长度：够看清是哪条命令，又不至于把整段脚本塞进日志。 */
const COMMAND_PREVIEW_LIMIT = 120;
/**
* M5-5：shell 模式把命令敲进**用户正在看的那一个终端**，vi/top 这类程序会把整屏抢走，
* AI 再也拿不回提示符（真实事故：vim 占满终端，AI 只能盲发 Esc :q!）。
* 只拦交互式/全屏程序；exec 模式走独立通道，不碰用户终端，因此不受此限制。
*/
const INTERACTIVE_PROGRAMS = /* @__PURE__ */ new Set([
	"vi",
	"vim",
	"nvim",
	"nano",
	"emacs",
	"less",
	"more",
	"top",
	"htop",
	"watch",
	"man",
	"tmux",
	"screen",
	"su",
	"ssh"
]);
/** 命令分段：`cd X && vim …`、`a; b`、`a | b`、后台 `a &` 的每一段都有自己的首词。 */
const COMMAND_SEGMENT = /&&|\|\||;|\||\n|&/;
/** 一段命令的首词：去引号、去目录前缀后小写（`/usr/bin/Vim` 也算 vim）。 */
function firstWordOf(segment) {
	const unquoted = (segment.trim().split(/\s+/)[0] ?? "").replace(/^["'`]+/, "").replace(/["'`]+$/, "");
	return unquoted.slice(unquoted.lastIndexOf("/") + 1).toLowerCase();
}
/** 找出命令里会启动交互式/全屏程序的那一段；没有就返回 undefined。 */
function interactiveProgramOf(command) {
	for (const segment of command.split(COMMAND_SEGMENT)) {
		const word = firstWordOf(segment);
		if (INTERACTIVE_PROGRAMS.has(word)) return word;
	}
}
/** 拒绝文案必须给出下一步：换 mode=exec，或者让用户自己执行。 */
function refuseInteractive(program) {
	throw new ExecChannelError("unsupported", "uniterminal: shell 模式不能启动交互式程序「" + program + "」——它会占满用户终端（提示符回不来）。请改用 mode=exec（独立通道，不碰用户终端）；若这确实是用户想要的交互式操作，请让用户自己执行。");
}
/**
* 两个模式的执行器。exec 走 ssh2 的独立通道（不碰用户的终端）；
* shell 写进用户正在用的那个 shell，用一对随机标记取回输出。
*/
function createSessionExec(source, options = {}) {
	const now = options.now ?? Date.now;
	const random = options.random ?? (() => randomBytes(8).toString("hex"));
	const requireKnown = (sessionId) => {
		if (source.list().some((session) => session.id === sessionId)) return;
		throw new ExecChannelError("unknown-session", "uniterminal: unknown session '" + sessionId + "'");
	};
	return async (request) => {
		const startedAt = now();
		const commandPreview = scrubSecrets(request.command).slice(0, COMMAND_PREVIEW_LIMIT);
		try {
			requireKnown(request.sessionId);
			if (request.mode === "shell") {
				const program = interactiveProgramOf(request.command);
				if (program !== void 0) refuseInteractive(program);
			}
			const timeoutMs = request.timeoutMs ?? DEFAULT_EXEC_TIMEOUT_MS;
			const result = request.mode === "shell" ? await runOnShell(source, request, timeoutMs, now, random) : await source.exec(request.sessionId, request.command, { timeoutMs });
			const ms = now() - startedAt;
			diag(result.timedOut ? "session.exec-timeout" : "session.exec", {
				sessionId: request.sessionId,
				mode: request.mode,
				ms,
				code: result.code,
				commandPreview
			});
			return {
				...result,
				mode: request.mode,
				ms
			};
		} catch (error) {
			const failure = asExecError(error);
			diag("session.exec-failed", {
				sessionId: request.sessionId,
				mode: request.mode,
				ms: now() - startedAt,
				code: null,
				commandPreview,
				reason: failure.reason,
				error: messageOf$6(failure).slice(0, 160)
			});
			throw failure;
		}
	};
}
/** 工具结果就是给模型看的文本：一段 JSON 比任何花哨排版都好读。 */
const textOutput = {
	schema: {
		type: "object",
		additionalProperties: true
	},
	render: (_args, value) => [{
		type: "text",
		text: JSON.stringify(value)
	}]
};
const labelSessions = (sessions) => {
	const ordered = [...sessions].sort((a, b) => a.createdAt - b.createdAt);
	const seen = /* @__PURE__ */ new Map();
	return ordered.map((session) => {
		const base = (session.user === void 0 || session.user === "" ? "" : session.user + "@") + (session.host ?? "?") + (session.port === void 0 ? "" : ":" + String(session.port));
		const ordinal = (seen.get(base) ?? 0) + 1;
		seen.set(base, ordinal);
		return {
			id: session.id,
			label: ordinal === 1 ? base : base + " #" + String(ordinal),
			host: session.host ?? null,
			user: session.user ?? null,
			port: session.port ?? null,
			channel: session.channel ?? null,
			openedAt: new Date(session.createdAt).toISOString(),
			status: session.status
		};
	});
};
const candidatesOf = (sessions) => labelSessions(sessions);
const asRecord$5 = (value) => typeof value === "object" && value !== null && !Array.isArray(value) ? value : {};
function listSessionsTool(deps) {
	return {
		name: "uniterminal_list_sessions",
		description: [
			"List the sessions this machine's Uniterminal plugin currently holds.",
			"Each entry carries the session id, a human label, host, user, port, status and openedAt;",
			"dual-channel sessions also carry channel: user is the human's own terminal and agent is your terminal.",
			"Use only a channel=agent session with uniterminal_exec; channel=user is read-only territory for you.",
			"label is what the user sees in the Uniterminal session bar (duplicates of the same endpoint get '#2', '#3' by opening order).",
			"pass the id to uniterminal_exec to run a command on the server behind it."
		].join(" "),
		parameters: {
			type: "object",
			additionalProperties: false,
			properties: {}
		},
		output: textOutput,
		timeoutMs: 1e4,
		async execute() {
			const sessions = labelSessions(deps.sessions());
			return {
				ok: true,
				count: sessions.length,
				sessions
			};
		}
	};
}
function execTool(deps) {
	return {
		name: "uniterminal_exec",
		description: [
			"Run one shell command on a server this machine's Uniterminal plugin is already connected to.",
			"Prefer mode=exec: it is the default, it opens a separate channel, it has no side effects,",
			"and it never touches the user's terminal.",
			"Use mode=shell only when the command must continue the interactive shell's own state -",
			"a cd, an export, or variables and functions already set up in that shell;",
			"the command is typed into the terminal the user is watching, so the user sees it appear and run;",
			"the BEGIN and END marker commands this tool types around it are echoed there too,",
			"and they stay on the user's screen.",
			"Never pick shell just to make the output visible: the result is returned to you either way.",
			"Shell mode refuses interactive full-screen programs (vi, vim, top, less, man and the like):",
			"they take over the user's terminal, so use mode=exec or let the user start them;",
			"mode=exec is never blocked by that rule.",
			"Omit sessionId when exactly one session is open.",
			"When several are open and the user did not name one, do not guess: call uniterminal_list_sessions,",
			"show the user the labels (duplicates of one endpoint are numbered #2, #3 by opening order,",
			"matching the panel's session bar) and ask which window they mean, then retry with that sessionId."
		].join(" "),
		parameters: {
			type: "object",
			additionalProperties: false,
			properties: {
				command: {
					type: "string",
					description: "Command line to run on the remote server."
				},
				sessionId: {
					type: "string",
					description: "Target session id from uniterminal_list_sessions. Optional when exactly one session is open."
				},
				mode: {
					type: "string",
					enum: ["exec", "shell"],
					description: "exec (default, strongly preferred): opens a separate channel, has no side effects and leaves the user's terminal untouched. shell: types the command into the session's interactive shell, which the user sees happening in their own terminal; use it only to continue that shell's state (cd, export, existing variables)."
				},
				timeoutMs: {
					type: "number",
					description: "Timeout in milliseconds (default 60000)."
				}
			},
			required: ["command"]
		},
		output: textOutput,
		timeoutMs: 12e4,
		async execute(args) {
			const input = asRecord$5(args);
			const command = typeof input.command === "string" ? input.command : "";
			if (command.trim() === "") return {
				ok: false,
				code: "invalid-command",
				message: "command must be a non-empty string"
			};
			const mode = input.mode === "shell" ? "shell" : "exec";
			const timeoutMs = typeof input.timeoutMs === "number" && Number.isFinite(input.timeoutMs) && input.timeoutMs > 0 ? input.timeoutMs : void 0;
			const sessions = deps.sessions();
			const requested = typeof input.sessionId === "string" && input.sessionId.trim() !== "" ? input.sessionId : void 0;
			const agentChannels = sessions.filter((session) => session.channel === "agent");
			const target = requested ?? (agentChannels.length === 1 ? agentChannels[0]?.id : sessions.length === 1 ? sessions[0]?.id : void 0);
			if (target === void 0) {
				if (sessions.length === 0) return {
					ok: false,
					code: "no-session",
					message: "no Uniterminal session is open; open one in the Uniterminal panel, then call uniterminal_list_sessions"
				};
				return {
					ok: false,
					code: "session-required",
					message: "several sessions are open: do NOT guess. Show the user the sessions below (label + openedAt) and ask which window to use, then retry with that sessionId.",
					sessions: candidatesOf(sessions)
				};
			}
			if (sessions.find((session) => session.id === target)?.channel === "user") return {
				ok: false,
				code: "user-channel",
				message: "that is the user's own terminal (channel=user), not your Agent channel. Pick the session whose channel=agent from uniterminal_list_sessions and retry with that sessionId.",
				sessionId: target,
				sessions: candidatesOf(sessions)
			};
			try {
				const outcome = await deps.exec({
					sessionId: target,
					command,
					mode,
					timeoutMs
				});
				return {
					ok: true,
					sessionId: target,
					host: sessions.find((session) => session.id === target)?.host ?? null,
					mode: outcome.mode,
					stdout: outcome.stdout,
					stderr: outcome.stderr,
					code: outcome.code,
					truncated: outcome.truncated,
					timedOut: outcome.timedOut,
					ms: outcome.ms
				};
			} catch (error) {
				return {
					ok: false,
					code: asExecError(error).reason,
					message: messageOf$6(error),
					sessionId: target,
					sessions: candidatesOf(sessions)
				};
			}
		}
	};
}
function connectTool(deps) {
	return {
		name: "uniterminal_connect",
		description: [
			"Connect to a saved server connection from the Uniterminal plugin.",
			"Call with no arguments first to see the savedProfiles list (profileId, name, host, user, port); never guess a profileId.",
			"Then call again with profileId to open a new user + agent dual-channel session pair using the profile's saved credentials from the local credential store.",
			"Passwords and private-key material are never accepted as arguments: the profile must already have usable saved credentials.",
			"On success use the returned agentSessionId with uniterminal_exec; the other session is the human's channel=user window.",
			"This always creates a NEW session pair; if a suitable agent session is already open, reuse it with uniterminal_exec instead.",
			"An unknown host key is never auto-trusted: code=hostkey means the user must trust it once by connecting in the Uniterminal panel first."
		].join(" "),
		parameters: {
			type: "object",
			additionalProperties: false,
			properties: { profileId: {
				type: "string",
				description: "Saved profile id from the savedProfiles list (call uniterminal_connect with no arguments first). Required to actually connect."
			} }
		},
		output: textOutput,
		timeoutMs: 9e4,
		async execute(args) {
			const input = asRecord$5(args);
			const profileId = typeof input.profileId === "string" ? input.profileId.trim() : "";
			const savedProfiles = deps.listSavedProfiles?.() ?? [];
			if (profileId === "") return {
				ok: false,
				code: "profile-required",
				message: savedProfiles.length === 0 ? "no saved Uniterminal connections exist; add one in the Uniterminal panel first" : "profileId is required. Choose one of the savedProfiles below, then call uniterminal_connect again with that profileId.",
				savedProfiles
			};
			if (deps.connectSavedProfile === void 0) return {
				ok: false,
				code: "unavailable",
				message: "uniterminal_connect is unavailable: the Uniterminal host connect service is not ready",
				savedProfiles
			};
			try {
				const outcome = await deps.connectSavedProfile(profileId);
				if (!outcome.ok) return {
					...outcome,
					savedProfiles
				};
				return outcome;
			} catch (error) {
				return {
					ok: false,
					code: "connect-failed",
					message: messageOf$6(error),
					savedProfiles
				};
			}
		}
	};
}
function createAgentTools(deps) {
	return [
		listSessionsTool(deps),
		execTool(deps),
		connectTool(deps)
	];
}
/**
* 动态取宿主 tools 服务。**故意不写进 inject**：cordis 对未 inject 的服务读属性会直接抛错
* （cannot get property "tools" without inject），而没装该服务的部署仍必须能挂载插件。
*/
function resolveToolsService(ctx) {
	try {
		const tools = ctx.get?.("tools");
		return tools !== void 0 && tools !== null && typeof tools.register === "function" ? tools : void 0;
	} catch {
		return;
	}
}
/**
* 注册两个工具。任何一步失败都只记诊断，绝不把插件加载拖垮：
* 没有 tools 服务的宿主照常可用，只是 AI 会话看不到这两个工具。
*/
function registerAgentTools(ctx, deps) {
	const tools = resolveToolsService(ctx);
	if (tools === void 0) {
		diag("agent-tools.unavailable", {});
		return 0;
	}
	const registered = [];
	for (const tool of createAgentTools(deps)) try {
		ctx.effect(() => tools.register(tool), "uniterminal: " + tool.name);
		registered.push(tool.name);
	} catch (error) {
		diag("agent-tools.failed", {
			tool: tool.name,
			error: messageOf$6(error).slice(0, 160)
		});
	}
	if (registered.length > 0) diag("agent-tools.registered", { tools: registered });
	return registered.length;
}
// src/engine/registry.ts
var TransportRegistry = class {
	#adapters = /* @__PURE__ */ new Map();
	register(adapter) {
		if (this.#adapters.has(adapter.kind)) throw new Error("uniterminal: transport '" + adapter.kind + "' already registered");
		this.#adapters.set(adapter.kind, adapter);
	}
	get(kind) {
		return this.#adapters.get(kind);
	}
	require(kind) {
		const adapter = this.#adapters.get(kind);
		if (adapter === void 0) throw new Error("uniterminal: transport '" + kind + "' is not available");
		return adapter;
	}
	kinds() {
		return [...this.#adapters.keys()];
	}
};
// src/engine/ring-buffer.ts
var RingBuffer = class {
	#limit;
	#bytes;
	#start = 0;
	#end = 0;
	constructor(limitBytes) {
		if (!Number.isInteger(limitBytes) || limitBytes <= 0) throw new RangeError("uniterminal: ring buffer limit must be a positive integer");
		this.#limit = limitBytes;
		this.#bytes = new Uint8Array(limitBytes);
	}
	get cursor() {
		return this.#end;
	}
	get droppedBytes() {
		return this.#start;
	}
	push(chunk) {
		if (chunk.length === 0) return;
		const newEnd = this.#end + chunk.length;
		if (chunk.length >= this.#limit) {
			const keepFrom = newEnd - this.#limit;
			for (let offset = keepFrom; offset < newEnd; offset += 1) this.#bytes[offset % this.#limit] = chunk[offset - this.#end];
			this.#start = keepFrom;
			this.#end = newEnd;
			return;
		}
		for (let index = 0; index < chunk.length; index += 1) this.#bytes[(this.#end + index) % this.#limit] = chunk[index];
		this.#end = newEnd;
		if (this.#end - this.#start > this.#limit) this.#start = this.#end - this.#limit;
	}
	since(cursor) {
		const from = Math.max(cursor, this.#start);
		const length = this.#end - from;
		const data = new Uint8Array(length);
		for (let index = 0; index < length; index += 1) data[index] = this.#bytes[(from + index) % this.#limit];
		return {
			data,
			cursor: this.#end
		};
	}
};
// src/engine/sftp.ts
var SftpChannelError = class extends Error {
	reason;
	constructor(reason, message) {
		super(message);
		this.name = "SftpChannelError";
		this.reason = reason;
	}
};
/** 请求本身的错误（未知 op、路径不是绝对路径、mode 非法）：路由层映射成 400。 */
var SftpRequestError = class extends Error {
	constructor(message) {
		super(message);
		this.name = "SftpRequestError";
	}
};
/**
* 路径口径：非空、以 "/" 开头的绝对路径。
* 相对路径直接拒绝——按服务端 cwd 解析会随登录用户漂移，删错东西的代价太高。
*/
function requireAbsolutePath(value, what = "path") {
	if (typeof value !== "string" || !value.startsWith("/")) throw new SftpRequestError("uniterminal: 参数 " + what + " 的路径必须是绝对路径（以 / 开头）");
	return value;
}
const SFTP_OPS = [
	"ls",
	"stat",
	"mkdir",
	"unlink",
	"rmdir",
	"rename",
	"chmod"
];
const isSftpOp = (value) => SFTP_OPS.includes(value);
const requireMode$1 = (value) => {
	if (typeof value !== "number" || !Number.isInteger(value) || value < 0 || value > 4095) throw new SftpRequestError("uniterminal: 参数 mode 必须是 0..0o7777 之间的整数");
	return value;
};
/** 单一入口的操作分发：七个 op 共用一个路由，避免为每个动作单开一条路径。 */
async function runSftpOp(sftp, op, body) {
	switch (op) {
		case "ls": return { entries: await sftp.list(requireAbsolutePath(body.path)) };
		case "stat": return { stat: await sftp.stat(requireAbsolutePath(body.path)) };
		case "mkdir":
			await sftp.mkdir(requireAbsolutePath(body.path));
			return { ok: true };
		case "unlink":
			await sftp.unlink(requireAbsolutePath(body.path));
			return { ok: true };
		case "rmdir":
			await sftp.rmdir(requireAbsolutePath(body.path));
			return { ok: true };
		case "rename": {
			const from = requireAbsolutePath(body.path);
			await sftp.rename(from, requireAbsolutePath(body.to, "to"));
			return { ok: true };
		}
		case "chmod": {
			const mode = requireMode$1(body.mode);
			await sftp.chmod(requireAbsolutePath(body.path), mode);
			return { ok: true };
		}
		default: throw new SftpRequestError("uniterminal: unknown sftp op: " + op);
	}
}
const TYPE_MASK = 61440;
const typeOf = (attrs) => {
	if (attrs.isDirectory?.() === true) return "dir";
	if (attrs.isFile?.() === true) return "file";
	if (attrs.isSymbolicLink?.() === true) return "symlink";
	const bits = attrs.mode & TYPE_MASK;
	if (bits === 16384) return "dir";
	if (bits === 32768) return "file";
	if (bits === 40960) return "symlink";
	return "other";
};
const joinRemotePath = (directory, name) => directory.endsWith("/") ? directory + name : directory + "/" + name;
/** ssh2 的 (err, value) 回调 → Promise；错误原样抛出，绝不改写文案。 */
const callWith = (run) => new Promise((resolve, reject) => {
	run((error, value) => {
		if (error !== void 0 && error !== null) reject(error);
		else resolve(value);
	});
});
const callDone = (run) => new Promise((resolve, reject) => {
	run((error) => {
		if (error !== void 0 && error !== null) reject(error);
		else resolve();
	});
});
/** ssh2 在服务端不支持扩展请求时给的原文：只有这一种失败允许降级。 */
const EXTENDED_UNSUPPORTED = /does not support this extended request/i;
const messageOf$5 = (error) => error instanceof Error ? error.message : String(error);
/**
* 覆盖式提交（M3-9）。缺陷现场：覆盖上传必然失败——OpenSSH 的 SSH_FXP_RENAME 在目标已存在时
* 直接回 Failure，POSIX rename(2) 的覆盖语义只能靠 posix-rename@openssh.com 扩展拿到。三级策略：
* 1. 扩展可用 → 用它做原子替换（首选）；
* 2. 服务端不支持扩展 → 普通 rename（目标不存在时它能成功）；
* 3. 普通 rename 失败 → unlink 目标，再 rename 一次（目标不存在导致 unlink 失败就忽略）。
* **权衡（第 3 级）**：unlink 与 rename 之间目标会有极短的一瞬不存在，此刻并发读会看到缺口。
* 只有服务端不支持 posix-rename 时才会走到这里；比起「覆盖上传必然失败」，这个窗口是划算的。
*/
const renameOverwriteWith = async (wrapper, from, to) => {
	const extended = wrapper.ext_openssh_rename;
	if (typeof extended === "function") try {
		await callDone((callback) => extended.call(wrapper, from, to, callback));
		return;
	} catch (error) {
		if (!EXTENDED_UNSUPPORTED.test(messageOf$5(error))) throw error;
	}
	try {
		await callDone((callback) => wrapper.rename(from, to, callback));
		return;
	} catch {}
	try {
		await callDone((callback) => wrapper.unlink(to, callback));
	} catch {}
	await callDone((callback) => wrapper.rename(from, to, callback));
};
/** 把 ssh2 的 SFTPWrapper 包成通道：只做映射，不缓存任何文件内容。 */
function sftpFromSsh2(wrapper) {
	const statOf = (attrs) => ({
		type: typeOf(attrs),
		size: attrs.size,
		mtime: attrs.mtime,
		mode: attrs.mode
	});
	return {
		list: async (path) => {
			return (await callWith((callback) => wrapper.readdir(path, callback))).map((entry) => ({
				name: entry.filename,
				path: joinRemotePath(path, entry.filename),
				type: typeOf(entry.attrs),
				size: entry.attrs.size,
				mtime: entry.attrs.mtime,
				mode: entry.attrs.mode
			}));
		},
		stat: async (path) => statOf(await callWith((callback) => wrapper.stat(path, callback))),
		mkdir: (path) => callDone((callback) => wrapper.mkdir(path, callback)),
		unlink: (path) => callDone((callback) => wrapper.unlink(path, callback)),
		rmdir: (path) => callDone((callback) => wrapper.rmdir(path, callback)),
		rename: (from, to) => callDone((callback) => wrapper.rename(from, to, callback)),
		renameOverwrite: (from, to) => renameOverwriteWith(wrapper, from, to),
		chmod: (path, mode) => callDone((callback) => wrapper.chmod(path, mode, callback)),
		createReadStream: (path) => wrapper.createReadStream(path),
		createWriteStream: (path) => wrapper.createWriteStream(path)
	};
}
// src/engine/tunnel.ts
/**
* 端口转发（M3-2）：-L / -R / -D 三种模式共用一份隧道表。
* 本文件只放三件事：通道契约与请求校验、net 监听/拨号的注入点、隧道管理器。
* 通道一律来自 SessionManager.openTunnels——这里不碰 ssh2 类型，也绝不自己建 SSH 连接。
*/
const TUNNEL_MODES = [
	"local",
	"remote",
	"socks"
];
const isTunnelMode = (value) => TUNNEL_MODES.includes(value);
var TunnelError = class extends Error {
	reason;
	constructor(reason, message) {
		super(message);
		this.name = "TunnelError";
		this.reason = reason;
	}
};
/** 硬性安全口径：本地监听只许回环。0.0.0.0 等于把端口摊给整个局域网。 */
const DEFAULT_BIND_HOST = "127.0.0.1";
const LOOPBACK_BIND_HOSTS = [DEFAULT_BIND_HOST, "localhost"];
const messageOf$4 = (error) => error instanceof Error ? error.message : String(error);
const invalid$3 = (message) => new TunnelError("invalid-request", "uniterminal: " + message);
function requireBindHost(value) {
	if (value === void 0 || value === null) return DEFAULT_BIND_HOST;
	if (typeof value !== "string" || !LOOPBACK_BIND_HOSTS.includes(value)) throw invalid$3("bindHost 只允许 127.0.0.1 或 localhost（拒绝对外监听：绑 0.0.0.0 会把端口暴露给整个局域网）");
	return value;
}
function requirePort(value, what) {
	if (typeof value !== "number" || !Number.isInteger(value) || value < 1 || value > 65535) throw invalid$3("参数 " + what + " 必须是 1..65535 之间的整数");
	return value;
}
const requireSessionId = (value) => {
	if (typeof value !== "string" || value.trim() === "") throw invalid$3("参数 sessionId 必须是非空字符串");
	return value;
};
const requireDestHost = (value) => {
	if (typeof value !== "string" || value.trim() === "" || /\s/.test(value)) throw invalid$3("参数 destHost 必须是主机名或 IP（不能为空、不能含空白）");
	return value;
};
function requireMode(value) {
	if (typeof value !== "string" || !isTunnelMode(value)) throw invalid$3("参数 mode 必须是 local / remote / socks 之一");
	return value;
}
/** 请求体 → 隧道规格：所有校验都在这里，路由层只负责把 TunnelError 映射成 400。 */
function normalizeTunnelSpec(input) {
	const sessionId = requireSessionId(input.sessionId);
	const mode = requireMode(input.mode);
	const bindHost = requireBindHost(input.bindHost);
	const bindPort = requirePort(input.bindPort, "bindPort");
	if (mode === "socks") {
		if (input.destHost !== void 0 && input.destHost !== null) throw invalid$3("socks 模式不接受 destHost（目标由请求决定）");
		if (input.destPort !== void 0 && input.destPort !== null) throw invalid$3("socks 模式不接受 destPort（目标由请求决定）");
		return {
			sessionId,
			mode,
			bindHost,
			bindPort,
			destHost: null,
			destPort: null
		};
	}
	return {
		sessionId,
		mode,
		bindHost,
		bindPort,
		destHost: requireDestHost(input.destHost),
		destPort: requirePort(input.destPort, "destPort")
	};
}
/** start() 自己再校验一遍：路由层不是唯一调用方，类型正确的 spec 也可能带着 0 号端口。 */
const assertSpec = (spec) => normalizeTunnelSpec({
	sessionId: spec.sessionId,
	mode: spec.mode,
	bindHost: spec.bindHost,
	bindPort: spec.bindPort,
	destHost: spec.destHost,
	destPort: spec.destPort
});
const nodeTunnelNet = {
	createListener: (onConnection) => {
		const server = createServer((socket) => onConnection(socket));
		return {
			listen: (port, host, callback) => void server.listen({
				port,
				host,
				exclusive: true
			}, callback),
			close: (callback) => {
				server.close();
				callback?.();
			},
			on: (event, callback) => void server.on(event, callback)
		};
	},
	connect: (port, host) => connect({
		port,
		host
	})
};
/** 双向转发：本地侧 ↔ 远端通道，顺带记流量。任一方向断开就收掉另一侧。 */
const bridge = (local, remote, info) => {
	local.on("data", (chunk) => {
		info.bytesIn += chunk.length;
	});
	remote.on("data", (chunk) => {
		info.bytesOut += chunk.length;
	});
	local.on("error", () => remote.destroy());
	remote.on("error", () => local.destroy());
	local.on("close", () => remote.destroy());
	remote.on("close", () => local.destroy());
	local.pipe(remote);
	remote.pipe(local);
};
/** SOCKS 握手要按字节读：先攒够再解析，多出来的字节必须还给通道。 */
function createReader(socket) {
	let buffered = Buffer.alloc(0);
	let notify;
	let failure;
	let disposed = false;
	const wake = () => {
		const resume = notify;
		notify = void 0;
		resume?.();
	};
	const onData = (chunk) => {
		buffered = Buffer.concat([buffered, chunk]);
		wake();
	};
	const onFailure = (error) => {
		failure ??= error;
		wake();
	};
	const onClose = () => onFailure(/* @__PURE__ */ new Error("uniterminal: connection closed during the socks handshake"));
	socket.on("data", onData);
	socket.on("error", onFailure);
	socket.on("close", onClose);
	return {
		read: async (count) => {
			while (buffered.length < count) {
				if (failure !== void 0) throw failure;
				await new Promise((resolve) => {
					notify = resolve;
				});
			}
			const value = buffered.subarray(0, count);
			buffered = buffered.subarray(count);
			return value;
		},
		dispose: () => {
			if (!disposed) {
				disposed = true;
				socket.off("data", onData);
				socket.off("error", onFailure);
				socket.off("close", onClose);
			}
			const rest = buffered;
			buffered = Buffer.alloc(0);
			return rest;
		}
	};
}
const SOCKS_VERSION = 5;
const SOCKS_NO_AUTH = 0;
const SOCKS_CONNECT = 1;
const SOCKS_SUCCEEDED = 0;
const SOCKS_CONNECTION_REFUSED = 5;
const SOCKS_COMMAND_UNSUPPORTED = 7;
const SOCKS_ADDRESS_UNSUPPORTED = 8;
const SOCKS_NO_ACCEPTABLE_METHODS = 255;
const SOCKS_GRANTED = Buffer.from([
	SOCKS_VERSION,
	SOCKS_SUCCEEDED,
	0,
	1,
	0,
	0,
	0,
	0,
	0,
	0
]);
const socksRefuse = (socket, code) => {
	socket.end(Buffer.from([
		SOCKS_VERSION,
		code,
		0,
		1,
		0,
		0,
		0,
		0,
		0,
		0
	]));
};
const formatIpv6 = (raw) => {
	const groups = [];
	for (let index = 0; index < 16; index += 2) groups.push(raw.readUInt16BE(index).toString(16));
	return groups.join(":");
};
/**
* 最小 SOCKS5 服务端：只支持 CONNECT、只支持无认证。
* 少即是快——不做 BIND/UDP ASSOCIATE，也就不给攻击面留位置。
*/
async function socksServe(socket, forward, info) {
	const reader = createReader(socket);
	try {
		const greeting = await reader.read(2);
		if (greeting.readUInt8(0) !== SOCKS_VERSION) throw new Error("unsupported socks version");
		if (!(await reader.read(greeting.readUInt8(1))).includes(SOCKS_NO_AUTH)) {
			reader.dispose();
			socket.end(Buffer.from([SOCKS_VERSION, SOCKS_NO_ACCEPTABLE_METHODS]));
			return;
		}
		socket.write(Buffer.from([SOCKS_VERSION, SOCKS_NO_AUTH]));
		const head = await reader.read(4);
		if (head.readUInt8(0) !== SOCKS_VERSION) throw new Error("unsupported socks version");
		if (head.readUInt8(1) !== SOCKS_CONNECT) {
			reader.dispose();
			socksRefuse(socket, SOCKS_COMMAND_UNSUPPORTED);
			return;
		}
		const addressType = head.readUInt8(3);
		let host;
		if (addressType === 1) host = [...await reader.read(4)].join(".");
		else if (addressType === 3) {
			const length = (await reader.read(1)).readUInt8(0);
			host = (await reader.read(length)).toString("utf8");
		} else if (addressType === 4) host = formatIpv6(await reader.read(16));
		else {
			reader.dispose();
			socksRefuse(socket, SOCKS_ADDRESS_UNSUPPORTED);
			return;
		}
		const port = (await reader.read(2)).readUInt16BE(0);
		let channel;
		try {
			channel = await forward(host, port);
		} catch {
			reader.dispose();
			socksRefuse(socket, SOCKS_CONNECTION_REFUSED);
			return;
		}
		const rest = reader.dispose();
		socket.write(SOCKS_GRANTED);
		bridge(socket, channel, info);
		if (rest.length > 0) channel.write(rest);
	} catch {
		reader.dispose();
		socket.destroy();
	}
}
var TunnelManager = class {
	#sessions;
	#net;
	#now;
	#entries = /* @__PURE__ */ new Map();
	/** 会话 id → -R 事件路由（每会话至多一个，不随隧道启停累积）。 */
	#routers = /* @__PURE__ */ new Map();
	#detach;
	#sequence = 0;
	constructor(options) {
		this.#sessions = options.sessions;
		this.#net = options.net ?? nodeTunnelNet;
		this.#now = options.now ?? Date.now;
		this.#detach = options.onSessionClosed?.((sessionId) => this.#reclaim(sessionId)) ?? (() => {});
	}
	/** 装配销毁时解除与会话关闭事件的绑定（隧道本身由 stopAll 收）。 */
	dispose() {
		this.#detach();
		for (const sessionId of [...this.#routers.keys()]) this.#dropRouter(sessionId);
	}
	list() {
		return [...this.#entries.values()].map((entry) => ({ ...entry.info }));
	}
	/** 开一条隧道；失败时不留半条记录（端口/监听/远端绑定都要么全成、要么全不留）。 */
	async start(input) {
		const spec = assertSpec(input);
		const capability = await this.#sessions(spec.sessionId);
		const info = {
			id: "t" + String(++this.#sequence),
			sessionId: spec.sessionId,
			mode: spec.mode,
			bindHost: spec.bindHost,
			bindPort: spec.bindPort,
			destHost: spec.destHost,
			destPort: spec.destPort,
			state: "active",
			bytesIn: 0,
			bytesOut: 0,
			createdAt: this.#now()
		};
		const sockets = /* @__PURE__ */ new Set();
		let stopServing;
		switch (spec.mode) {
			case "local":
				stopServing = await this.#openLocal(spec, capability, info, sockets);
				break;
			case "remote":
				stopServing = await this.#openRemote(spec, capability, info, sockets);
				break;
			case "socks": stopServing = await this.#openSocks(spec, capability, info, sockets);
		}
		this.#entries.set(info.id, {
			info,
			teardown: () => {
				for (const socket of sockets) socket.destroy();
				sockets.clear();
				stopServing();
			}
		});
		return { ...info };
	}
	/** 停一条隧道；不存在的 id 返回 false（幂等，路由层据此同时给出 200 与 stopped:false）。 */
	async stop(id) {
		const entry = this.#entries.get(id);
		if (entry === void 0) return false;
		this.#entries.delete(id);
		entry.info.state = "stopped";
		try {
			entry.teardown();
		} catch {}
		return true;
	}
	/** 回收某个会话派生的全部隧道（会话关闭时自动调用）。 */
	async stopSession(sessionId) {
		const ids = [...this.#entries.values()].filter((entry) => entry.info.sessionId === sessionId).map((entry) => entry.info.id);
		for (const id of ids) await this.stop(id);
		return ids.length;
	}
	/** 装配销毁时收掉全部隧道，避免端口在进程里继续被占着。 */
	async stopAll() {
		for (const id of [...this.#entries.keys()]) await this.stop(id);
	}
	/** -L / -D：本地 net server → 每条连接一条 forwardOut 通道。 */
	async #openLocal(spec, capability, info, sockets) {
		const listener = this.#net.createListener((socket) => {
			sockets.add(socket);
			socket.on("close", () => sockets.delete(socket));
			(async () => {
				let channel;
				try {
					channel = await capability.forwardOut(DEFAULT_BIND_HOST, info.bindPort, spec.destHost ?? "", spec.destPort ?? 0);
				} catch {
					socket.destroy();
					return;
				}
				bridge(socket, channel, info);
			})();
		});
		await this.#listen(listener, spec);
		return () => this.#closeListener(listener);
	}
	/**
	* -R：bindHost:bindPort 是**请求服务端监听**的地址（等价 ssh -R 的远端侧），
	* destHost:destPort 是本地要连的目标。远端每来一条连接就连一次本地目标再 pipe。
	* 实际生效的端口以服务端分配为准，写回 info.bindPort（tcpip 事件按它认领）。
	*
	* M3-11：监听挂在**会话**的路由上（一条会话一个），本隧道只认领一个端口。
	* 停止 = 把端口交还路由：之后到达的连接由路由统一拒绝，既不会再漏进已停的隧道，
	* 也不会像从前那样在 ssh2 连接上按启动次数无限累积监听器。
	*/
	async #openRemote(spec, capability, info, sockets) {
		const destHost = spec.destHost ?? "";
		const destPort = spec.destPort ?? 0;
		let stopped = false;
		const claim = this.#claim(this.#route(spec.sessionId, capability), spec.bindPort, (event) => {
			(async () => {
				let channel;
				try {
					channel = await event.accept();
				} catch {
					return;
				}
				if (stopped) {
					channel.destroy();
					return;
				}
				const socket = this.#net.connect(destPort, destHost);
				sockets.add(channel);
				channel.on("close", () => sockets.delete(channel));
				sockets.add(socket);
				socket.on("close", () => sockets.delete(socket));
				bridge(socket, channel, info);
			})();
		});
		try {
			info.bindPort = await capability.forwardIn(spec.bindHost, spec.bindPort);
			claim.move(info.bindPort);
		} catch (error) {
			stopped = true;
			claim.revoke();
			throw new TunnelError("remote-refused", "uniterminal: 服务器拒绝了远程转发 " + spec.bindHost + ":" + spec.bindPort + "（服务器可能禁用了远程转发，AllowTcpForwarding no）：" + messageOf$4(error));
		}
		return () => {
			stopped = true;
			claim.revoke();
		};
	}
	/** -D：本地 net server → 每个 SOCKS 请求一条 forwardOut 通道。 */
	async #openSocks(spec, capability, info, sockets) {
		const listener = this.#net.createListener((socket) => {
			sockets.add(socket);
			socket.on("close", () => sockets.delete(socket));
			socksServe(socket, (host, port) => capability.forwardOut(DEFAULT_BIND_HOST, info.bindPort, host, port), info);
		});
		await this.#listen(listener, spec);
		return () => this.#closeListener(listener);
	}
	/** 监听失败（端口占用等）在这里统一成一类可读错误。 */
	async #listen(listener, spec) {
		await new Promise((resolve, reject) => {
			let settled = false;
			listener.on("error", (error) => {
				if (settled) return;
				settled = true;
				reject(bindFailure(spec.bindPort, error));
			});
			listener.listen(spec.bindPort, spec.bindHost, () => {
				if (settled) return;
				settled = true;
				resolve();
			});
		});
	}
	#closeListener(listener) {
		try {
			listener.close();
		} catch {}
	}
	/** 取这条会话的路由；连接换了（重连）就换一条，旧连接上的监听必须摘掉。 */
	#route(sessionId, capability) {
		const existing = this.#routers.get(sessionId);
		if (existing !== void 0 && existing.capability === capability) return existing;
		if (existing !== void 0) this.#dropRouter(sessionId);
		const owners = /* @__PURE__ */ new Map();
		const revoke = capability.onTcpipEvent((event) => {
			const owner = owners.get(event.destPort);
			if (owner === void 0) {
				event.reject();
				return;
			}
			owner(event);
		});
		const router = {
			capability,
			owners,
			detach: () => {
				if (typeof revoke === "function") revoke();
			}
		};
		this.#routers.set(sessionId, router);
		return router;
	}
	#dropRouter(sessionId) {
		const router = this.#routers.get(sessionId);
		if (router === void 0) return;
		this.#routers.delete(sessionId);
		try {
			router.detach();
		} catch {}
	}
	/** 认领一个端口；交回去的取消函数由隧道 teardown 调用。 */
	#claim(router, port, owner) {
		let current = port;
		router.owners.set(current, owner);
		return {
			move: (next) => {
				if (next === current) return;
				if (router.owners.get(current) === owner) router.owners.delete(current);
				current = next;
				router.owners.set(current, owner);
			},
			revoke: () => {
				if (router.owners.get(current) === owner) router.owners.delete(current);
			}
		};
	}
	#reclaim(sessionId) {
		this.stopSession(sessionId).finally(() => this.#dropRouter(sessionId));
	}
};
const bindFailure = (port, error) => {
	const code = error.code;
	if (code === "EADDRINUSE") return new TunnelError("bind-failed", "uniterminal: 本地端口 " + port + " 已被占用，请换一个端口（EADDRINUSE）");
	const reason = typeof code === "string" ? code : messageOf$4(error);
	return new TunnelError("bind-failed", "uniterminal: 本地端口 " + port + " 监听失败（" + reason + "），请换一个端口");
};
// src/engine/session-manager.ts
/** 非主动断线的退避表；表长即重连次数上限。 */
const DEFAULT_RECONNECT_DELAYS_MS = [
	1e3,
	2e3,
	4e3,
	8e3,
	16e3
];
/** 重连成功后推给订阅者的一行提示：客户端 WS 路径不变，但用户需要知道链路已重建。 */
const RECONNECT_NOTICE = "\n[uniterminal] reconnected\n";
var SessionManager = class {
	#registry;
	#sessions = /* @__PURE__ */ new Map();
	#bufferBytes;
	#now;
	#reconnectDelaysMs;
	#openedListeners = /* @__PURE__ */ new Set();
	#closedListeners = /* @__PURE__ */ new Set();
	#sequence = 0;
	constructor(registry, options = {}) {
		this.#registry = registry;
		this.#bufferBytes = options.bufferBytes ?? 1 << 20;
		this.#now = options.now ?? Date.now;
		const delays = options.autoReconnect?.delaysMs;
		this.#reconnectDelaysMs = delays === void 0 ? DEFAULT_RECONNECT_DELAYS_MS : [...delays];
	}
	/** 会话 open 成功后回调；返回取消订阅函数。 */
	onOpened(cb) {
		this.#openedListeners.add(cb);
		return () => void this.#openedListeners.delete(cb);
	}
	/** 会话关闭后回调（含重连用尽与用户主动 close）；返回取消订阅函数。 */
	onClosed(cb) {
		this.#closedListeners.add(cb);
		return () => void this.#closedListeners.delete(cb);
	}
	async open(profile, channel) {
		const adapter = this.#registry.require(profile.kind);
		const handle = await adapter.open(profile, new AbortController().signal);
		const id = "s" + String(++this.#sequence);
		const info = {
			id,
			kind: profile.kind,
			capabilities: adapter.capabilities,
			createdAt: this.#now(),
			status: "open",
			host: profile.host,
			user: profile.user,
			port: profile.port,
			...channel === void 0 ? {} : { channel }
		};
		const entry = {
			info,
			profile,
			buffer: new RingBuffer(this.#bufferBytes),
			handle,
			listeners: /* @__PURE__ */ new Set(),
			detachers: [],
			reconnectAttempts: 0,
			reconnectTimer: void 0,
			tunnels: void 0,
			closing: false
		};
		this.#attach(entry);
		this.#sessions.set(id, entry);
		this.#emit(this.#openedListeners, info);
		return info;
	}
	list() {
		return [...this.#sessions.values()].map((entry) => entry.info);
	}
	write(id, chunk) {
		this.#entry(id).handle.write(chunk);
	}
	resize(id, cols, rows) {
		this.#entry(id).handle.resize(cols, rows);
	}
	read(id, cursor) {
		return this.#entry(id).buffer.since(cursor);
	}
	subscribe(id, listener) {
		const entry = this.#entry(id);
		entry.listeners.add(listener);
		return () => void entry.listeners.delete(listener);
	}
	/**
	* M3-1 能力入口：在**已有**会话上打开 SFTP 通道，复用同一条 SSH 连接。
	* 刻意不返回 SessionHandle——写/关/订阅这类控制面不该交给调用方；
	* 三类失败用 SftpChannelError.reason 区分，路由层据此给出 404 / 400 / 500。
	*/
	async openSftp(id) {
		const entry = this.#sessions.get(id);
		if (entry === void 0) throw new SftpChannelError("unknown-session", "uniterminal: unknown session '" + id + "'");
		const openSftp = entry.handle.openSftp;
		if (openSftp === void 0) throw new SftpChannelError("unsupported", "uniterminal: session '" + id + "' does not support sftp (ssh only)");
		try {
			return await openSftp.call(entry.handle);
		} catch (error) {
			throw new SftpChannelError("open-failed", error instanceof Error ? error.message : String(error));
		}
	}
	/**
	* M3-2 能力入口：取**已有**会话的端口转发能力（forwardOut / forwardIn / onTcpipEvent）。
	* 同样不返回 SessionHandle：写/关/订阅这类控制面不该交给调用方。
	* 会话当场不支持就立刻抛出（而不是等到第一条连接才失败），路由层据此给出 404 / 400。
	* 与 openSftp 同一条口径：能力握在取用那一刻的句柄上。重连会换掉底层连接，通道随之失效，
	* 因此隧道不跨重连存活——会话彻底关闭时由 TunnelManager 的回收兜底，绝不留悬空的端口。
	*/
	async openTunnels(id) {
		const entry = this.#sessions.get(id);
		if (entry === void 0) throw new TunnelError("unknown-session", "uniterminal: unknown session '" + id + "'");
		const handle = entry.handle;
		const cached = entry.tunnels;
		if (cached !== void 0 && cached.handle === handle) return cached.capability;
		const { forwardOut, forwardIn, onTcpipEvent } = handle;
		if (forwardOut === void 0 || forwardIn === void 0 || onTcpipEvent === void 0) throw new TunnelError("unsupported", "uniterminal: session '" + id + "' does not support port forwarding (ssh only)");
		const capability = {
			forwardOut: (srcHost, srcPort, dstHost, dstPort) => forwardOut.call(handle, srcHost, srcPort, dstHost, dstPort),
			forwardIn: (host, port) => forwardIn.call(handle, host, port),
			onTcpipEvent: (listener) => onTcpipEvent.call(handle, listener)
		};
		entry.tunnels = {
			handle,
			capability
		};
		return capability;
	}
	/**
	* M5-1 能力入口：在**已有**会话上跑一条命令（ssh2 的独立通道，不碰用户的交互式 shell）。
	* 与 openSftp 同一口径——刻意不返回 SessionHandle；失败用 ExecChannelError.reason 区分，
	* 路由层据此给出 404 / 400 / 500，而不是拿一条含糊的 500 盖住「会话不存在」。
	*/
	async exec(id, command, options) {
		const entry = this.#sessions.get(id);
		if (entry === void 0) throw new ExecChannelError("unknown-session", "uniterminal: unknown session '" + id + "'");
		const exec = entry.handle.exec;
		if (exec === void 0) throw new ExecChannelError("unsupported", "uniterminal: session '" + id + "' does not support exec (ssh only)");
		try {
			return await exec.call(entry.handle, command, options);
		} catch (error) {
			throw new ExecChannelError("failed", error instanceof Error ? error.message : String(error));
		}
	}
	async close(id) {
		const entry = this.#sessions.get(id);
		if (entry === void 0) return;
		entry.closing = true;
		this.#clearReconnectTimer(entry);
		this.#detachAll(entry);
		this.#sessions.delete(id);
		try {
			await entry.handle.close();
		} finally {
			entry.info.status = "closed";
			this.#emit(this.#closedListeners, id);
		}
	}
	#attach(entry) {
		entry.detachers.push(entry.handle.onData((chunk) => {
			this.#deliver(entry, chunk);
		}));
		entry.detachers.push(entry.handle.onClose(() => {
			if (entry.closing) return;
			this.#scheduleReconnect(entry);
		}));
	}
	#deliver(entry, chunk) {
		entry.buffer.push(chunk);
		for (const listener of entry.listeners) listener(chunk);
	}
	#scheduleReconnect(entry) {
		const delayMs = this.#reconnectDelaysMs[entry.reconnectAttempts];
		if (delayMs === void 0) {
			this.#abandon(entry);
			return;
		}
		entry.reconnectAttempts += 1;
		entry.reconnectTimer = setTimeout(() => {
			entry.reconnectTimer = void 0;
			this.#reconnect(entry);
		}, delayMs);
	}
	async #reconnect(entry) {
		if (entry.closing) return;
		this.#detachAll(entry);
		let handle;
		try {
			handle = await this.#registry.require(entry.profile.kind).open(entry.profile, new AbortController().signal);
		} catch {
			if (entry.closing) return;
			this.#scheduleReconnect(entry);
			return;
		}
		if (entry.closing) {
			await handle.close().catch(() => {});
			return;
		}
		entry.handle = handle;
		this.#attach(entry);
		this.#deliver(entry, new TextEncoder().encode(RECONNECT_NOTICE));
	}
	/** 退避用尽：会话就此结束，与主动关闭走同一条收尾路径。 */
	#abandon(entry) {
		const id = entry.info.id;
		entry.closing = true;
		this.#clearReconnectTimer(entry);
		this.#detachAll(entry);
		this.#sessions.delete(id);
		entry.info.status = "closed";
		this.#emit(this.#closedListeners, id);
	}
	#clearReconnectTimer(entry) {
		if (entry.reconnectTimer === void 0) return;
		clearTimeout(entry.reconnectTimer);
		entry.reconnectTimer = void 0;
	}
	#detachAll(entry) {
		for (const detach of entry.detachers.splice(0)) try {
			detach();
		} catch {}
	}
	#emit(listeners, value) {
		for (const listener of [...listeners]) try {
			listener(value);
		} catch {}
	}
	#entry(id) {
		const entry = this.#sessions.get(id);
		if (entry === void 0) throw new Error("uniterminal: unknown session '" + id + "'");
		return entry;
	}
};
// src/store/known-hosts.ts
const VERSION$3 = 1;
const SHA256_PREFIX = "SHA256:";
const asRecord$4 = (value) => typeof value === "object" && value !== null && !Array.isArray(value) ? value : void 0;
const isMissingFile$5 = (error) => asRecord$4(error)?.code === "ENOENT";
const messageOf$3 = (error) => error instanceof Error ? error.message : String(error);
/** ssh2 的 hostVerifier 在 hostHash 模式下给出不带前缀的 base64，两种写法都按同一指纹比较。 */
const normalizeFingerprint = (fingerprint) => {
	const trimmed = fingerprint.trim();
	return trimmed.slice(0, 7).toUpperCase() === SHA256_PREFIX ? trimmed.slice(7).trim() : trimmed;
};
const entryKey = (host, port) => host.toLowerCase() + "\0" + port;
const formatTarget = (host, port) => host + ":" + port;
const parseEntry = (value) => {
	const record = asRecord$4(value);
	if (record === void 0) throw new Error("entry must be an object");
	const host = record.host;
	if (typeof host !== "string" || host === "") throw new Error("field 'host' must be a non-empty string");
	const port = record.port;
	if (typeof port !== "number" || !Number.isInteger(port)) throw new Error("field 'port' must be an integer");
	const fingerprint = record.fingerprint;
	if (typeof fingerprint !== "string" || fingerprint === "") throw new Error("field 'fingerprint' must be a non-empty string");
	const addedAt = record.addedAt;
	if (typeof addedAt !== "number" || !Number.isFinite(addedAt)) throw new Error("field 'addedAt' must be a finite number");
	return {
		host,
		port,
		fingerprint,
		addedAt
	};
};
var KnownHosts = class {
	#file;
	#entries = /* @__PURE__ */ new Map();
	constructor(file) {
		this.#file = file;
	}
	async load() {
		let text;
		try {
			text = await readFile(this.#file, "utf8");
		} catch (error) {
			if (isMissingFile$5(error)) return;
			throw error;
		}
		const entries = this.#parse(text);
		this.#entries.clear();
		for (const entry of entries) this.#entries.set(entryKey(entry.host, entry.port), entry);
	}
	check(host, port, fingerprint) {
		const entry = this.#entries.get(entryKey(host, port));
		if (entry === void 0) return "unknown";
		return normalizeFingerprint(entry.fingerprint) === normalizeFingerprint(fingerprint) ? "match" : "mismatch";
	}
	async trust(host, port, fingerprint) {
		const key = entryKey(host, port);
		const existing = this.#entries.get(key);
		this.#entries.set(key, {
			host,
			port,
			fingerprint,
			addedAt: existing?.addedAt ?? Date.now()
		});
		await this.#persist();
	}
	async #persist() {
		await mkdir(dirname(this.#file), { recursive: true });
		const payload = JSON.stringify({
			version: VERSION$3,
			hosts: [...this.#entries.values()]
		}, null, 2) + "\n";
		const temp = this.#file + "." + randomBytes(6).toString("hex") + ".tmp";
		try {
			await writeFile(temp, payload, "utf8");
			await rename(temp, this.#file);
		} catch (error) {
			await rm(temp, { force: true }).catch(() => void 0);
			throw error;
		}
	}
	#parse(text) {
		let raw;
		try {
			raw = JSON.parse(text);
		} catch {
			throw this.#invalid("content is not valid JSON");
		}
		const record = asRecord$4(raw);
		if (record === void 0) throw this.#invalid("root must be an object");
		if (record.version !== VERSION$3) throw this.#invalid("version must be 1");
		const entries = record.hosts;
		if (!Array.isArray(entries)) throw this.#invalid("'hosts' must be an array");
		const parsed = [];
		for (let index = 0; index < entries.length; index += 1) try {
			parsed.push(parseEntry(entries[index]));
		} catch (error) {
			throw this.#invalid("hosts[" + index + "]: " + messageOf$3(error));
		}
		return parsed;
	}
	#invalid(reason) {
		return /* @__PURE__ */ new Error("uniterminal: known_hosts.json is invalid (" + this.#file + "): " + reason);
	}
};
/**
* 把 known_hosts 判定包成 ssh2 的 hostVerifier 形态：返回 true 放行，拒绝时抛出
* 带 uniterminal 前缀的错误，供调用方直接呈现给用户。
*/
function decideHostKey(policy, host, port) {
	return (fingerprint) => {
		const verdict = policy.knownHosts.check(host, port, fingerprint);
		if (verdict === "match") return true;
		if (verdict === "unknown") {
			if ((policy.onUnknownHostKey ?? "reject") === "trust") {
				policy.knownHosts.trust(host, port, fingerprint).catch(() => void 0);
				return true;
			}
			throw new Error("uniterminal: unknown host key for " + formatTarget(host, port) + " (" + fingerprint + ")");
		}
		throw new Error("uniterminal: host key changed for " + formatTarget(host, port) + " (presented " + fingerprint + ")");
	};
}
// src/engine/ssh-transport.ts
const SSH_CAPABILITIES = {
	exec: true,
	sftp: true,
	tunnel: true,
	resize: true
};
const DEFAULT_SSH_PORT = 22;
/** 错误文案里的跳点定位：`proxy hop 2 (jump2:2222)`。 */
const hopLabel = (index, hop) => "proxy hop " + (index + 1) + " (" + hop.host + ":" + hop.port + ")";
/**
* 解析一跳（`user@host:port`）。非法描述立刻报错——写错的跳板链必须看得见，
* 绝不能悄悄退化成直连（那会把「我以为经跳板」变成「其实直连目标」的安全事故）。
*/
function parseProxyHop(spec, index) {
	const invalid = () => /* @__PURE__ */ new Error("uniterminal: invalid proxy jump '" + spec + "' in proxyChain[" + index + "]");
	const trimmed = spec.trim();
	if (trimmed === "") throw invalid();
	const at = trimmed.lastIndexOf("@");
	const user = at > 0 ? trimmed.slice(0, at).trim() : void 0;
	if (user === "") throw invalid();
	const authority = at < 0 ? trimmed : trimmed.slice(at + 1);
	let host = authority;
	let portText;
	if (authority.startsWith("[")) {
		const closing = authority.indexOf("]");
		if (closing < 0) throw invalid();
		host = authority.slice(1, closing);
		const rest = authority.slice(closing + 1);
		if (rest !== "") {
			if (!rest.startsWith(":")) throw invalid();
			portText = rest.slice(1);
		}
	} else {
		const first = authority.indexOf(":");
		if (first >= 0 && first === authority.lastIndexOf(":")) {
			host = authority.slice(0, first);
			portText = authority.slice(first + 1);
		}
	}
	if (host === "") throw invalid();
	const hop = {
		host,
		port: DEFAULT_SSH_PORT
	};
	if (user !== void 0) hop.user = user;
	if (portText === void 0) return hop;
	if (!/^\d+$/.test(portText)) throw invalid();
	const port = Number.parseInt(portText, 10);
	if (port < 1 || port > 65535) throw invalid();
	hop.port = port;
	return hop;
}
function createSshTransport(factory, defaults = {}) {
	const term = defaults.term ?? "xterm-256color";
	/** 这台主机的 known_hosts 校验器：跳板逐跳共用同一个指纹库（跳板自己也可能是首次见到的机器）。 */
	const hostKeyVerifierFor = (profile) => {
		if (defaults.knownHosts === void 0) return void 0;
		return decideHostKey({
			knownHosts: defaults.knownHosts,
			onUnknownHostKey: defaults.onUnknownHostKey ?? "reject"
		}, profile.host ?? "", profile.port ?? DEFAULT_SSH_PORT);
	};
	const connectConfigFor = (profile, sock) => {
		const config = {
			host: profile.host,
			port: profile.port ?? DEFAULT_SSH_PORT,
			username: profile.user,
			password: profile.password,
			keepaliveInterval: profile.keepaliveMs,
			readyTimeout: profile.connectTimeoutMs ?? defaults.connectTimeoutMs ?? 2e4,
			hostHash: "sha256"
		};
		if (profile.privateKey !== void 0) config.privateKey = profile.privateKey;
		if (profile.passphrase !== void 0) config.passphrase = profile.passphrase;
		if (sock !== void 0) config.sock = sock;
		return config;
	};
	/** 建立一条连接并等到 'ready'；wrap 负责把失败定位到具体跳点。 */
	const connectOnce = (client, profile, sock, signal, wrap) => new Promise((resolve, reject) => {
		let settled = false;
		const onAbort = () => fail(/* @__PURE__ */ new Error("uniterminal: connection aborted"));
		const fail = (error) => {
			if (settled) return;
			settled = true;
			signal.removeEventListener("abort", onAbort);
			try {
				client.destroy();
			} catch {}
			const reason = asError(error);
			reject(wrap === void 0 ? reason : wrap(reason));
		};
		signal.addEventListener("abort", onAbort, { once: true });
		client.on("error", fail);
		client.on("ready", () => {
			if (settled) return;
			settled = true;
			signal.removeEventListener("abort", onAbort);
			try {
				client.setNoDelay?.(true);
			} catch {}
			resolve();
		});
		const config = connectConfigFor(profile, sock);
		const checkHostKey = hostKeyVerifierFor(profile);
		if (checkHostKey !== void 0) config.hostVerifier = (hashedKey, callback) => {
			try {
				callback(checkHostKey(hashedKey));
			} catch (error) {
				fail(error);
				try {
					callback(false);
				} catch {}
			}
		};
		client.connect(config);
	});
	/**
	* 在这条连接上开一条 direct-tcpip 通道（ssh2 未连接时会**同步抛**）。
	* 失败一律带跳点定位：`proxy hop N (host:port) failed: <原因>`。
	*/
	const openForward = async (client, destHost, destPort, label, context) => {
		const forwardOut = client.forwardOut;
		try {
			if (typeof forwardOut !== "function") throw new Error("direct-tcpip forwarding is unavailable");
			return await new Promise((resolve, reject) => {
				try {
					forwardOut.call(client, "127.0.0.1", 0, destHost, destPort, (error, channel) => {
						if (error !== void 0) reject(error);
						else resolve(channel);
					});
				} catch (error) {
					reject(asError(error));
				}
			});
		} catch (error) {
			const detail = context === void 0 ? "" : context + ": ";
			throw new Error(label + " failed: " + detail + asError(error).message);
		}
	};
	/** 拿到 shell 后组装 SessionHandle；close 由调用方的 closeAll 负责收掉整条链。 */
	const startShell = (client, profile, closeAll) => new Promise((resolve, reject) => {
		client.shell({
			term,
			cols: 80,
			rows: 24
		}, (error, stream) => {
			if (error !== void 0) {
				reject(error);
				return;
			}
			const dataListeners = /* @__PURE__ */ new Set();
			const closeListeners = /* @__PURE__ */ new Set();
			stream.on("data", (chunk) => {
				const bytes = new Uint8Array(chunk);
				for (const listener of dataListeners) listener(bytes);
			});
			stream.on("close", () => {
				for (const listener of closeListeners) listener("stream closed");
			});
			const sftp = createSftpChannel(client);
			resolve({
				id: profile.id,
				kind: "ssh",
				capabilities: SSH_CAPABILITIES,
				write: (chunk) => void stream.write(chunk),
				resize: (cols, rows) => stream.setWindow(rows, cols, 0, 0),
				onData: (cb) => {
					dataListeners.add(cb);
					return () => void dataListeners.delete(cb);
				},
				onClose: (cb) => {
					closeListeners.add(cb);
					return () => void closeListeners.delete(cb);
				},
				close: async () => {
					sftp.close();
					stream.close();
					closeAll();
				},
				openSftp: () => sftp.open(),
				...forwardingOf(client),
				...execOf(client)
			});
		});
	});
	/**
	* M3-3 跳板链：直连第一跳 → 用它的 forwardOut 通道当第二跳的 sock → 依此类推，
	* 最后一跳的 forwardOut 通道则作为目标连接的 sock。
	* **限制**：每一跳都带与目标相同的认证材料（同一口令/私钥）——逐跳不同凭据留待后续。
	*/
	const openOverChain = async (profile, signal) => {
		const hops = (profile.proxyChain ?? []).map((spec, index) => parseProxyHop(spec, index));
		const targetHost = profile.host ?? "";
		const targetPort = profile.port ?? DEFAULT_SSH_PORT;
		/** 链上所有连接（跳板 + 目标）：任何一步失败与 close() 都要逐个收掉。 */
		const clients = [];
		const closeAll = (how) => {
			for (const created of [...clients].reverse()) try {
				created[how]();
			} catch {}
		};
		try {
			let upstream;
			for (let index = 0; index < hops.length; index += 1) {
				const hop = hops[index];
				const label = hopLabel(index, hop);
				const sock = upstream === void 0 ? void 0 : await openForward(upstream, hop.host, hop.port, label);
				const hopProfile = {
					...profile,
					host: hop.host,
					port: hop.port,
					user: hop.user ?? profile.user,
					proxyChain: void 0
				};
				const hopClient = factory(hopProfile);
				clients.push(hopClient);
				await connectOnce(hopClient, hopProfile, sock, signal, (reason) => /* @__PURE__ */ new Error(label + " failed: " + reason.message));
				upstream = hopClient;
			}
			const lastHop = hops[hops.length - 1];
			const targetSock = upstream === void 0 || lastHop === void 0 ? void 0 : await openForward(upstream, targetHost, targetPort, hopLabel(hops.length - 1, lastHop), "forward to " + targetHost + ":" + targetPort);
			const client = factory(profile);
			clients.push(client);
			await connectOnce(client, profile, targetSock, signal);
			return await startShell(client, profile, () => closeAll("end"));
		} catch (error) {
			closeAll("destroy");
			throw error;
		}
	};
	return {
		kind: "ssh",
		capabilities: SSH_CAPABILITIES,
		open(profile, signal) {
			return openOverChain(profile, signal);
		}
	};
}
/**
* 通道类失败：ssh2 在通道被服务端或网络收掉之后给这些文案。
* 换一条通道重试有意义；路径不存在、权限不足这类业务失败不在此列，绝不拿重试去掩盖。
*/
const CHANNEL_FAILED = /channel|not connected|no response|econnreset|epipe|eof/i;
/**
* 一条 SSH 连接上的 SFTP 通道（M3-5）：懒开、复用、可重建。
* 缺陷现场：早先每次文件操作都 client.sftp() 一遍且从不 end，终端自己还占一个通道，
* 攒到 sshd 的 MaxSessions（默认 10）就再也开不出通道——列表先能用，随后报
* "Channel open failure: open failed" 并变空。这里缓存的是「开通道」这个 Promise 本身，
* 因此并发的第二次调用会搭上同一趟，通道数恒为 1。
*/
function createSftpChannel(client) {
	/** 缓存的 Promise：首次调用才创建；开失败即清掉，让下一次调用重新尝试而不是永久失败。 */
	let opening;
	/** 当前可用的通道，以及它背后的 ssh2 wrapper（close 要按 wrapper 收口）。 */
	let active;
	let wrapper;
	const openOnce = () => new Promise((resolve, reject) => {
		const openSftp = client.sftp;
		if (openSftp === void 0) {
			reject(/* @__PURE__ */ new Error("uniterminal: sftp subsystem unavailable"));
			return;
		}
		openSftp.call(client, (error, opened) => {
			if (error !== void 0) {
				reject(error);
				return;
			}
			const channel = sftpFromSsh2(opened);
			wrapper = opened;
			active = channel;
			resolve(channel);
		});
	});
	/** 只丢掉刚失败的那一条：并发里别的调用可能已经建好了新的。 */
	const drop = (channel) => {
		if (active !== channel) return;
		active = void 0;
		wrapper = void 0;
		opening = void 0;
	};
	const take = () => {
		const cached = opening;
		if (cached !== void 0) return cached;
		const started = openOnce();
		opening = started;
		started.then(void 0, () => {
			if (opening === started) opening = void 0;
		});
		return started;
	};
	/** 通道类失败换一条重建一次；第二次仍失败就把 ssh2 原文抛给调用方。 */
	const run = async (action) => {
		const channel = await take();
		try {
			return await action(channel);
		} catch (error) {
			if (!CHANNEL_FAILED.test(error instanceof Error ? error.message : String(error))) throw error;
			drop(channel);
			return await action(await take());
		}
	};
	/** 流是同步返回的，没法重试：只交给当前通道（open() 成功即保证它存在）。 */
	const streaming = () => {
		if (active === void 0) throw new Error("uniterminal: sftp channel is not open");
		return active;
	};
	/** 恒定返回同一个 wrapper：通道重建对调用方透明，路由层拿到的引用不会变。 */
	const facade = {
		list: (path) => run((channel) => channel.list(path)),
		stat: (path) => run((channel) => channel.stat(path)),
		mkdir: (path) => run((channel) => channel.mkdir(path)),
		unlink: (path) => run((channel) => channel.unlink(path)),
		rmdir: (path) => run((channel) => channel.rmdir(path)),
		rename: (from, to) => run((channel) => channel.rename(from, to)),
		renameOverwrite: (from, to) => run((channel) => channel.renameOverwrite(from, to)),
		chmod: (path, mode) => run((channel) => channel.chmod(path, mode)),
		createReadStream: (path) => streaming().createReadStream(path),
		createWriteStream: (path) => streaming().createWriteStream(path)
	};
	return {
		open: async () => {
			await take();
			return facade;
		},
		close: () => {
			const closing = wrapper;
			active = void 0;
			wrapper = void 0;
			opening = void 0;
			if (closing === void 0) return;
			try {
				closing.end?.();
			} catch {}
		}
	};
}
const asError = (error) => error instanceof Error ? error : new Error(String(error));
/**
* exec 每路输出（stdout、stderr 各自）的上限：超出即截断并打标记，
* 绝不让一条命令把内存吃光，也不会让 stderr 被 stdout 挤掉。
*/
const EXEC_OUTPUT_LIMIT = 262144;
/**
* M5-1：把 ssh2 的 client.exec 变成句柄能力。
* 客户端没有 exec 就整体不暴露（与 forwardOut 同一口径）——句柄上不会出现半条能力。
* 超时是**收掉整条连接**（destroy）：挂着一条跑不完的命令比断开更糟，
* SessionManager 的退避重连会随后把会话接回来。
*/
function execOf(client) {
	const exec = client.exec;
	if (typeof exec !== "function") return {};
	return { exec: (command, options) => new Promise((resolve, reject) => {
		const timeoutMs = options?.timeoutMs;
		const stdout = [];
		const stderr = [];
		let truncated = false;
		let timedOut = false;
		let settled = false;
		let timer;
		let stream;
		const stopTimer = () => {
			if (timer === void 0) return;
			clearTimeout(timer);
			timer = void 0;
		};
		const finish = (code, extraStderr = "") => {
			if (settled) return;
			settled = true;
			stopTimer();
			resolve({
				stdout: Buffer.concat(stdout).toString("utf8"),
				stderr: Buffer.concat(stderr).toString("utf8") + extraStderr,
				code,
				truncated,
				timedOut
			});
		};
		/** 每路各自计数：stdout 撑满上限不该把 stderr 一起挤没。 */
		const sink = (target) => {
			let bytes = 0;
			return (chunk) => {
				const room = EXEC_OUTPUT_LIMIT - bytes;
				if (room <= 0) {
					truncated = true;
					return;
				}
				if (chunk.length > room) {
					target.push(chunk.subarray(0, room));
					bytes += room;
					truncated = true;
					return;
				}
				target.push(chunk);
				bytes += chunk.length;
			};
		};
		const appendStdout = sink(stdout);
		const appendStderr = sink(stderr);
		const fail = (error) => {
			if (settled) return;
			settled = true;
			stopTimer();
			reject(error);
		};
		try {
			exec.call(client, command, (error, opened) => {
				if (error !== void 0) {
					fail(error);
					return;
				}
				stream = opened;
				if (settled) {
					try {
						opened.close?.();
					} catch {}
					return;
				}
				opened.on("data", (chunk) => {
					appendStdout(chunk);
				});
				opened.stderr?.on("data", (chunk) => {
					appendStderr(chunk);
				});
				opened.on("close", (code) => {
					finish(code);
				});
				opened.on("error", (failure) => {
					finish(null, failure.message === "" ? "" : "\n" + failure.message);
				});
			});
		} catch (error) {
			fail(asError(error));
			return;
		}
		if (typeof timeoutMs === "number" && timeoutMs > 0) timer = setTimeout(() => {
			timedOut = true;
			try {
				stream?.close?.();
			} catch {}
			try {
				client.destroy();
			} catch {}
			finish(null);
		}, timeoutMs);
	}) };
}
/**
* ssh2 的三件套 → SessionHandle 的可选转发方法。
* ssh2 在未连接时**同步抛**（forwardOut/forwardIn 都直接 throw 'Not connected'），
* 因此这里必须 try/catch：上层拿到的永远是一个 Promise，不会变成未捕获异常。
*/
function forwardingOf(client) {
	const { forwardOut, forwardIn } = client;
	if (typeof forwardOut !== "function" || typeof forwardIn !== "function") return {};
	/** 当前订阅者：撤销就从这里摘掉，旧回调之后再收不到事件。 */
	const subscribers = /* @__PURE__ */ new Set();
	let attached = false;
	const openTcpip = (data, accept, rejectRequest) => {
		if (subscribers.size === 0) {
			rejectRequest();
			return;
		}
		const event = {
			destIP: data.destIP,
			destPort: data.destPort,
			srcIP: data.srcIP,
			srcPort: data.srcPort,
			accept: async () => accept(),
			reject: () => rejectRequest()
		};
		for (const subscriber of [...subscribers]) subscriber(event);
	};
	return {
		forwardOut: (srcHost, srcPort, dstHost, dstPort) => new Promise((resolve, reject) => {
			try {
				forwardOut.call(client, srcHost, srcPort, dstHost, dstPort, (error, channel) => {
					if (error !== void 0) reject(error);
					else resolve(channel);
				});
			} catch (error) {
				reject(asError(error));
			}
		}),
		forwardIn: (host, port) => new Promise((resolve, reject) => {
			try {
				forwardIn.call(client, host, port, (error, boundPort) => {
					if (error !== void 0) reject(error);
					else resolve(boundPort);
				});
			} catch (error) {
				reject(asError(error));
			}
		}),
		onTcpipEvent: (listener) => {
			subscribers.add(listener);
			if (!attached) {
				attached = true;
				client.on("tcp connection", openTcpip);
			}
			let live = true;
			return () => {
				if (!live) return;
				live = false;
				subscribers.delete(listener);
			};
		}
	};
}
async function loadSshClientFactory() {
	const { Client } = await import("ssh2");
	return () => new Client();
}
// src/auth-kinds.ts
/**
* 「认证方式有几种」的唯一事实来源。
*
* 事故背景（M15 前后）：这个契约曾散在 8 个地方——类型联合、store 的数组、
* routes 的两个 Set、RequestAuthKind、回落映射、客户端的两个局部类型与两个判断函数。
* 加一个 "both" 时只改到其中一处，结果：存档存不下 → 保存报 400 → 图标不显示，
* 三次连续返工，每次都是同一根因的不同侧面。
*
* 现在：**这里定义一次，其余全部派生**。新增一种认证方式只需改这个文件。
*/
/** 顺序即错误信息里的展示顺序。 */
const AUTH_KINDS = [
	"password",
	"key",
	"both"
];
/** 没有任何表态时的默认值（老数据、直接调 API）。 */
const DEFAULT_AUTH_KIND = "password";
function isAuthKind(value) {
	return typeof value === "string" && AUTH_KINDS.includes(value);
}
/** 错误信息里的取值列表，避免各处手写 "password|key|both" 而与上面脱节。 */
function authKindsText() {
	return AUTH_KINDS.join("|");
}
/** 任意外部输入 → 确定的认证方式；不认识的一律回落到默认值，绝不抛。 */
function authKindOr(kind) {
	return isAuthKind(kind) ? kind : DEFAULT_AUTH_KIND;
}
function nameTooLong(value) {
	return value.trim().length > 16;
}
/** 统一的错误文案；label 用中文（"名称"/"分组名"）。 */
function nameLimitMessage(label) {
	return label + "不能超过 16 个字符";
}
// src/monitor.ts
/** 命令里用 echo 拼出的段落分隔线。 */
const SEPARATOR$1 = "---";
/** CPU / 内存 / uptime / 用户数 / 网卡 / df 六段，缺一段就没有可用的状态栏。 */
const REQUIRED_SECTIONS = 5;
/**
* 状态栏命令的**脚本正文**（不含 sh -c 包装）：五段指标的唯一事实来源。
*
* 巡检（host-inspect.ts）在它末尾追加三段、交给同一个 parseMonitor 解析前五段，
* 因此它一旦改动（增删段、调顺序），两边**一起**变。
* 导出而不是各抄一份的原因很具体：抄一份的写法在改动时不会报错，
* 只会让巡检静默按错位的下标读数据——这一类缺陷正是本仓库用源码断言防的那种。
*/
const MONITOR_SECTIONS = "cat /proc/stat | head -1; echo ---; grep -E \"^(MemTotal|MemAvailable)\" /proc/meminfo; echo ---; cat /proc/uptime; echo ---; who 2>/dev/null | wc -l; echo ---; cat /proc/net/dev";
/** 解析不出来时的空样本：supported:false + 原因，其余字段全 0（路由在 exec 失败时也用它）。 */
const unsupportedSample = (reason) => ({
	supported: false,
	cpuPct: null,
	memUsedBytes: 0,
	memTotalBytes: 0,
	rxBytesPerSec: 0,
	txBytesPerSec: 0,
	uptimeSec: 0,
	users: 0,
	reason
});
const unsupported = (reason, prev) => ({
	sample: unsupportedSample(reason),
	next: prev
});
/** 按 echo --- 切成段；段内保留原始行（空行也算，df 与网卡都要靠"有没有内容"判缺失）。 */
function splitSections$1(raw) {
	const sections = [];
	let current = [];
	for (const line of raw.split(/\r?\n/)) {
		if (line.trim() === SEPARATOR$1) {
			sections.push(current);
			current = [];
			continue;
		}
		current.push(line);
	}
	sections.push(current);
	return sections;
}
/**
* /proc/stat 首行：total = 所有字段之和，idle = idle + iowait。
* 后面那个 0 0 0 是 guest/guest_nice 一类字段：一并计入 total，与内核自己的口径一致。
*/
function parseCpu(section) {
	const line = section?.find((item) => item.trimStart().startsWith("cpu "));
	if (line === void 0) return void 0;
	const fields = line.trim().split(/\s+/).slice(1);
	if (fields.length < 4) return void 0;
	let total = 0;
	for (const field of fields) {
		const value = Number(field);
		if (!Number.isFinite(value) || value < 0) return void 0;
		total += value;
	}
	const idle = Number(fields[3] ?? "0") + Number(fields[4] ?? "0");
	if (!Number.isFinite(idle)) return void 0;
	return {
		total,
		idle
	};
}
/** /proc/meminfo 的一行：`MemTotal:        3708744 kB` → 3708744（kB）。 */
function parseMemKb(section, key) {
	for (const line of section) {
		if (!line.startsWith(key + ":")) continue;
		const value = Number(line.slice(key.length + 1).replace(/kB/i, "").trim());
		return Number.isFinite(value) && value >= 0 ? value : void 0;
	}
}
/** 段首那个数字：用于 /proc/uptime（带小数）与 who | wc -l（整数）。 */
function parseLeadingNumber(section) {
	const first = section?.find((line) => line.trim() !== "");
	if (first === void 0) return void 0;
	const value = Number((first.trim().split(/\s+/)[0] ?? "").trim());
	return Number.isFinite(value) && value >= 0 ? value : void 0;
}
/**
* /proc/net/dev：每行 `name: rx ... tx ...`，接收第 1 列、发送第 9 列。
* lo 必须排除——回环流量会随本地服务放大，算进"网络速率"完全是噪音。
* 只要认出至少一个接口（含被排除的 lo）就算这一段可读，避免把"只有 lo 的容器"当成非 Linux。
*/
function parseNet(section) {
	if (section === void 0) return void 0;
	let rx = 0;
	let tx = 0;
	let interfaces = 0;
	for (const line of section) {
		const colon = line.indexOf(":");
		if (colon <= 0) continue;
		const name = line.slice(0, colon).trim();
		if (name === "") continue;
		const fields = line.slice(colon + 1).trim().split(/\s+/);
		const received = Number(fields[0] ?? "");
		const transmitted = Number(fields[8] ?? "");
		if (!Number.isFinite(received) || !Number.isFinite(transmitted)) continue;
		interfaces += 1;
		if (name === "lo") continue;
		rx += received;
		tx += transmitted;
	}
	return interfaces === 0 ? void 0 : {
		rx,
		tx
	};
}
/**
* 解析一次 exec 的输出。prev 是同一会话上一份样本（首次没有）：
* CPU 用两次 jiffies 的差值，网络用两次累计字节数除 Δ 秒；首次一律给 null / 0。
* 任何一段缺失或格式不对都返回 supported:false + reason，绝不抛。
*/
function parseMonitor(raw, prev) {
	const sections = splitSections$1(raw);
	if (sections.length < REQUIRED_SECTIONS) return unsupported("missing sections", prev);
	const cpu = parseCpu(sections[0]);
	if (cpu === void 0) return unsupported("unreadable /proc/stat", prev);
	const memSection = sections[1] ?? [];
	const totalKb = parseMemKb(memSection, "MemTotal");
	const availableKb = parseMemKb(memSection, "MemAvailable");
	if (totalKb === void 0 || availableKb === void 0) return unsupported("unreadable /proc/meminfo", prev);
	const uptime = parseLeadingNumber(sections[2]);
	if (uptime === void 0) return unsupported("unreadable /proc/uptime", prev);
	const users = parseLeadingNumber(sections[3]);
	if (users === void 0 || !Number.isInteger(users)) return unsupported("unreadable user count", prev);
	const net = parseNet(sections[4]);
	if (net === void 0) return unsupported("unreadable /proc/net/dev", prev);
	let cpuPct = null;
	if (prev !== void 0) {
		const totalDelta = cpu.total - prev.jiffies.total;
		if (totalDelta > 0) {
			const idleDelta = cpu.idle - prev.jiffies.idle;
			cpuPct = Math.min(100, Math.max(0, (totalDelta - idleDelta) / totalDelta * 100));
		}
	}
	const elapsedSec = prev === void 0 ? 0 : uptime - prev.at;
	const rate = (current, previous) => elapsedSec > 0 ? Math.max(0, current - previous) / elapsedSec : 0;
	return {
		sample: {
			supported: true,
			cpuPct,
			memUsedBytes: (totalKb - availableKb) * 1024,
			memTotalBytes: totalKb * 1024,
			rxBytesPerSec: rate(net.rx, prev?.rx ?? net.rx),
			txBytesPerSec: rate(net.tx, prev?.tx ?? net.tx),
			uptimeSec: uptime,
			users
		},
		next: {
			jiffies: cpu,
			at: uptime,
			rx: net.rx,
			tx: net.tx
		}
	};
}
/** 段分隔线：与 monitor.ts 同一口径（命令里用 echo --- 拼出来）。 */
const SEPARATOR = "---";
/** 伪文件系统：容量对「磁盘占用」没有意义（与 monitor.ts 同一份名单）。 */
const PSEUDO_FILESYSTEMS = /* @__PURE__ */ new Set([
	"tmpfs",
	"devtmpfs",
	"overlay",
	"squashfs"
]);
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
const INSPECT_COMMAND = "sh -c '" + MONITOR_SECTIONS + "; echo ---; cat /proc/stat; echo ---; cat /etc/os-release 2>/dev/null; echo ---; df -Pk 2>/dev/null'";
/** 段下标：前五段归 parseMonitor，这里只认后三段。 */
const SECTION_STAT = 5;
const SECTION_OS_RELEASE = 6;
const SECTION_DF = 7;
/** 按 echo --- 切成段：段内保留原始行（空段就是「这一项没读到」）。 */
function splitSections(raw) {
	const sections = [];
	let current = [];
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
const firstNonEmpty = (...values) => {
	for (const value of values) {
		const trimmed = value?.trim();
		if (trimmed !== void 0 && trimmed !== "") return trimmed;
	}
};
/**
* os-release 允许带引号（PRETTY_NAME="Ubuntu 22.04.3 LTS"）：
* 引号内按 systemd 的规则把反斜杠转义还原，单引号内则原样保留。
*/
function unquote$1(value) {
	const quote = value.charAt(0);
	if (value.length < 2 || quote !== "\"" && quote !== "'" || !value.endsWith(quote)) return value;
	const inner = value.slice(1, -1);
	return quote === "'" ? inner : inner.replace(/\\(.)/g, "$1");
}
/**
* /etc/os-release 的 KEY=VALUE 行 → { name, version }。
*
* 文件读不到（非 Linux、精简容器）时传进来的是空文本，这里返回 undefined，
* 巡检其余字段照常——「读不到 os-release」不是错误，只是一项缺席。
*/
function parseOsRelease(text) {
	const fields = /* @__PURE__ */ new Map();
	for (const line of (text ?? "").split(/\r?\n/)) {
		const trimmed = line.trim();
		if (trimmed === "" || trimmed.startsWith("#")) continue;
		const eq = trimmed.indexOf("=");
		if (eq <= 0) continue;
		const key = trimmed.slice(0, eq).trim();
		if (key === "") continue;
		fields.set(key, unquote$1(trimmed.slice(eq + 1).trim()));
	}
	const name = firstNonEmpty(fields.get("PRETTY_NAME"), fields.get("NAME"));
	if (name === void 0) return void 0;
	const version = firstNonEmpty(fields.get("VERSION_ID"), fields.get("VERSION"));
	return version === void 0 ? { name } : {
		name,
		version
	};
}
/**
* 核数：/proc/stat 里每个逻辑 CPU 一行（cpu0、cpu1…），首行的 "cpu " 是总量行。
* 数不出任何一行就返回 undefined——宁可空着，也不编一个数字。
*/
function parseCores(section) {
	let cores = 0;
	for (const line of section ?? []) if (/^cpu\d+\s/.test(line)) cores += 1;
	return cores > 0 ? cores : void 0;
}
/**
* df -Pk：POSIX 输出，列固定为 源 总KB 已用KB 可用KB 容量 挂载点。
* 容量列必须以 "%" 收尾——表头（Capacity）与脏行因此自动被挡掉。
* 挂载点理论上可带空格，从第 6 列整段接回来。
*/
function parseDisks(section) {
	const disks = [];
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
		if (!Number.isFinite(sizeKb) || !Number.isFinite(usedKb) || sizeKb < 0 || usedKb < 0) continue;
		const pct = Number(capacity.slice(0, -1));
		if (!Number.isFinite(pct)) continue;
		disks.push({
			mount,
			sizeMb: Math.round(sizeKb / 1024),
			usedMb: Math.round(usedKb / 1024),
			pct
		});
	}
	return disks;
}
const toMb = (bytes) => Math.round(bytes / 1024 / 1024);
/**
* 一次 exec 的原始 stdout → 抽屉要的结构。
* 每一段各自独立降级：os-release 缺了就只少 os，df 读不出来就只少 disk。
*/
function parseHostInspect(raw) {
	const sections = splitSections(raw);
	const sample = {};
	const monitor = parseMonitor(raw).sample;
	if (monitor.supported) {
		const totalMb = toMb(monitor.memTotalBytes);
		sample.mem = {
			totalMb,
			usedMb: Math.max(0, Math.min(totalMb, toMb(monitor.memUsedBytes)))
		};
		sample.uptimeSec = Math.round(monitor.uptimeSec);
	}
	const cores = parseCores(sections[SECTION_STAT]);
	if (cores !== void 0) sample.cpu = { cores };
	const os = parseOsRelease((sections[SECTION_OS_RELEASE] ?? []).join("\n"));
	if (os !== void 0) sample.os = os;
	const disk = parseDisks(sections[SECTION_DF]);
	if (disk.length > 0) sample.disk = disk;
	return sample;
}
// src/store/appearance.ts
/** 内置默认值（契约里的示例值）；插件 config 的 appearance 只覆盖其中给出来的字段。 */
const DEFAULT_APPEARANCE = {
	fontFamily: "Cascadia Mono, Consolas, monospace",
	fontSize: 14,
	lineHeight: 1.2,
	letterSpacing: 0,
	themeMode: "follow",
	background: "#101418",
	foreground: "#d6dde4",
	cursor: "#7aa2f7",
	selectionBackground: "#2a3441"
};
/** 越界/格式错一律用它：路由据此映射 400，其余异常仍是 500。 */
var AppearanceError = class extends Error {
	constructor(message) {
		super(message);
		this.name = "AppearanceError";
	}
};
const FILE_NAME = "appearance.json";
const VERSION$2 = 1;
const FONT_SIZE_MIN = 8;
const FONT_SIZE_MAX = 32;
const LINE_HEIGHT_MIN = 1;
const LINE_HEIGHT_MAX = 2;
const LETTER_SPACING_MIN = 0;
const LETTER_SPACING_MAX = 5;
const FONT_FAMILY_MAX = 200;
const GROUP_KEY_MAX = 200;
const GROUP_COLORS_MAX = 200;
/** 只认 #rgb 与 #rrggbb：别的写法（rgb()/颜色名）在 xterm theme 里同样是合法值，但契约只承诺这两形。 */
const COLOR_PATTERN$1 = /^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/;
const THEME_MODES = [
	"follow",
	"dark",
	"light",
	"custom"
];
const APPEARANCE_KEYS = [
	"fontFamily",
	"fontSize",
	"lineHeight",
	"letterSpacing",
	"themeMode",
	"background",
	"foreground",
	"cursor",
	"selectionBackground",
	"groupColors"
];
const messageOf$2 = (error) => error instanceof Error ? error.message : String(error);
const isMissingFile$4 = (error) => typeof error === "object" && error !== null && error.code === "ENOENT";
const isRecord = (value) => typeof value === "object" && value !== null && !Array.isArray(value);
/** 文案统一带上字段名：界面要能直接告诉用户改哪一个字段。 */
const invalid$2 = (field, expected) => new AppearanceError("字段 " + field + " " + expected);
const validFontFamily = (value) => {
	if (typeof value !== "string") throw invalid$2("fontFamily", "必须是非空字符串");
	const family = value.trim();
	if (family === "" || family.length > FONT_FAMILY_MAX) throw invalid$2("fontFamily", "必须是非空字符串（最多 200 个字符）");
	return family;
};
const validFontSize = (value) => {
	if (typeof value !== "number" || !Number.isInteger(value) || value < FONT_SIZE_MIN || value > FONT_SIZE_MAX) throw invalid$2("fontSize", "必须是 8..32 之间的整数");
	return value;
};
const validLineHeight = (value) => {
	if (typeof value !== "number" || !Number.isFinite(value) || value < LINE_HEIGHT_MIN || value > LINE_HEIGHT_MAX) throw invalid$2("lineHeight", "必须是 1..2 之间的数");
	return value;
};
const validLetterSpacing = (value) => {
	if (typeof value !== "number" || !Number.isFinite(value) || value < LETTER_SPACING_MIN || value > LETTER_SPACING_MAX) throw invalid$2("letterSpacing", "必须是 0..5 之间的数");
	return value;
};
const validThemeMode = (value) => {
	if (typeof value !== "string" || !THEME_MODES.includes(value)) throw invalid$2("themeMode", "必须是 " + THEME_MODES.join(" / ") + " 之一");
	return value;
};
const colorOf = (field) => (value) => {
	if (typeof value !== "string" || !COLOR_PATTERN$1.test(value)) throw invalid$2(field, "必须是 #rgb 或 #rrggbb 形式的颜色");
	return value;
};
/**
* M6-5 分组颜色表：整张表一起校验，任何一条不合法就整次拒绝——
* 半张表落盘会让用户既不知道哪条错了，也删不掉那条错色。
*/
const validGroupColors = (value) => {
	if (!isRecord(value)) throw invalid$2("groupColors", "必须是对象（分组名 → #rgb 或 #rrggbb）");
	const entries = Object.entries(value);
	if (entries.length > GROUP_COLORS_MAX) throw new AppearanceError("字段 groupColors 最多 200 条（当前 " + entries.length + " 条）");
	const colors = {};
	for (const [key, color] of entries) {
		if (key.trim() === "" || key.length > GROUP_KEY_MAX || /[\n\r\t]/.test(key)) throw new AppearanceError("字段 groupColors 的 key 不合法：" + JSON.stringify(key) + "；必须是非空字符串、不含换行或制表符、最多 200 个字符");
		if (typeof color !== "string" || !COLOR_PATTERN$1.test(color)) throw new AppearanceError("字段 groupColors 中分组 " + JSON.stringify(key) + " 的颜色不合法：" + JSON.stringify(color) + "；必须是 #rgb 或 #rrggbb 形式");
		colors[key] = color;
	}
	return colors;
};
/**
* 把 patch 叠在 base 上：strict 供 save（越界即抛），lenient 供插件 config 的 seed
* （一条写错的配置不该让外观整体失效，逐字段回落内置默认并留痕）。
*/
function applyPatch(base, patch, mode) {
	if (!isRecord(patch)) throw invalid$2("appearance", "必须是对象");
	const ignored = [];
	for (const key of Object.keys(patch)) {
		if (APPEARANCE_KEYS.includes(key)) continue;
		if (mode === "strict") throw new AppearanceError("未知的外观字段 " + key);
		ignored.push(key);
	}
	const pick = (field, validate, fallback) => {
		const raw = patch[field];
		if (raw === void 0) return fallback;
		try {
			return validate(raw);
		} catch (error) {
			if (mode === "strict") throw error;
			ignored.push(field);
			return fallback;
		}
	};
	const appearance = {
		fontFamily: pick("fontFamily", validFontFamily, base.fontFamily),
		fontSize: pick("fontSize", validFontSize, base.fontSize),
		lineHeight: pick("lineHeight", validLineHeight, base.lineHeight),
		letterSpacing: pick("letterSpacing", validLetterSpacing, base.letterSpacing),
		themeMode: pick("themeMode", validThemeMode, base.themeMode),
		background: pick("background", colorOf("background"), base.background),
		foreground: pick("foreground", colorOf("foreground"), base.foreground),
		cursor: pick("cursor", colorOf("cursor"), base.cursor),
		selectionBackground: pick("selectionBackground", colorOf("selectionBackground"), base.selectionBackground)
	};
	const groupColors = pick("groupColors", validGroupColors, base.groupColors);
	if (groupColors !== void 0) appearance.groupColors = groupColors;
	return {
		appearance,
		ignored
	};
}
/** 插件 config 的 appearance 作为 seed：非法字段回落内置默认并记一条诊断。 */
function seedDefaults(seed) {
	if (!isRecord(seed)) return { ...DEFAULT_APPEARANCE };
	const { appearance, ignored } = applyPatch(DEFAULT_APPEARANCE, seed, "lenient");
	if (ignored.length > 0) diag("appearance.seed-invalid", { fields: ignored.join(",") });
	return appearance;
}
function parsePersisted(text, defaults) {
	let raw;
	try {
		raw = JSON.parse(text);
	} catch {
		throw new AppearanceError("content is not valid JSON");
	}
	if (!isRecord(raw)) throw new AppearanceError("root must be an object");
	if (raw.version !== VERSION$2) throw new AppearanceError("version must be 1");
	return applyPatch(defaults, raw.appearance, "strict").appearance;
}
/**
* `~/.dsh/uniterminal/appearance.json` 的唯一读写者（M6-1）。
* 原子写（tmp → rename），与项目既有 store 同款；文件损坏/字段非法绝不抛错——
* 外观是装饰，一条坏文件不该让插件起不来，只回落默认值并记 diag。
*/
var AppearanceStore = class {
	#file;
	#defaults;
	#appearance;
	/**
	* 保存串行化：随机临时文件名只解决了「两个 save 共用一个 tmp」，
	* 但 **Windows 上两个 rename 同时落到同一目标会 EPERM**。
	* 这里把整段 read-modify-write 排队，彻底避免并发改名。
	*/
	#writeQueue = Promise.resolve();
	constructor(dir, seed) {
		this.#file = join(dir, FILE_NAME);
		this.#defaults = seedDefaults(seed);
		this.#appearance = { ...this.#defaults };
	}
	async load() {
		let text;
		try {
			text = await readFile(this.#file, "utf8");
		} catch (error) {
			if (!isMissingFile$4(error)) diag("appearance.load-failed", {
				path: this.#file,
				error: messageOf$2(error).slice(0, 160)
			});
			this.#appearance = { ...this.#defaults };
			return;
		}
		try {
			this.#appearance = parsePersisted(text, this.#defaults);
		} catch (error) {
			this.#appearance = { ...this.#defaults };
			diag("appearance.corrupt", {
				path: this.#file,
				error: messageOf$2(error).slice(0, 160)
			});
		}
	}
	/** 返回副本：调用方手里的对象改不动 store 的状态。 */
	current() {
		return { ...this.#appearance };
	}
	/** 只接受合法值：越界抛 AppearanceError（文案带字段名），落盘成功后才改内存状态。 */
	async save(patch) {
		const run = async () => {
			const next = applyPatch(this.#appearance, patch, "strict").appearance;
			await this.#persist(next);
			this.#appearance = next;
			return { ...next };
		};
		const task = this.#writeQueue.then(run, run);
		this.#writeQueue = task.then(() => void 0, () => void 0);
		return task;
	}
	async #persist(appearance) {
		await mkdir(dirname(this.#file), { recursive: true });
		const payload = JSON.stringify({
			version: VERSION$2,
			appearance
		}, null, 2) + "\n";
		const temp = this.#file + "." + randomBytes(6).toString("hex") + ".tmp";
		try {
			await writeFile(temp, payload, "utf8");
			await rename(temp, this.#file);
		} catch (error) {
			await rm(temp, { force: true }).catch(() => void 0);
			throw error;
		}
	}
};
// src/store/profile-store.ts
const VERSION$1 = 2;
const LEGACY_VERSION = 1;
/** 迁移前的原文件副本：只写一次为 v1 的那一份，重名覆盖。 */
const BACKUP_SUFFIX = ".bak-v1";
/** 与 profiles.json 同目录的外观测文件：里头的 groupColors 是颜色的唯一迁移来源。 */
const APPEARANCE_FILE = "appearance.json";
const PROTOCOLS$1 = [
	"ssh",
	"local",
	"telnet",
	"serial"
];
const GROUP_SEPARATOR = "\0";
/** 旧颜色表的键是显示名：与客户端 groupLabel 同一条拼接规则。 */
const GROUP_LABEL_SEPARATOR = " / ";
const COLOR_PATTERN = /^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/;
const asRecord$3 = (value) => typeof value === "object" && value !== null && !Array.isArray(value) ? value : void 0;
const messageOf$1 = (error) => error instanceof Error ? error.message : String(error);
const isMissingFile$3 = (error) => asRecord$3(error)?.code === "ENOENT";
const compareGroupPaths = (left, right) => {
	const a = left.join(GROUP_SEPARATOR);
	const b = right.join(GROUP_SEPARATOR);
	if (a === b) return 0;
	return a < b ? -1 : 1;
};
/**
* 分组路径校验：非空数组、每段非空且不含 "/"。
* 多级由数组本身表达，绝不靠分隔符——这正是宿主路由踩过尾斜杠事故的同类问题。
*/
const normalizeFolderPath = (value) => {
	if (!Array.isArray(value) || value.length === 0) throw new TypeError("folder path must be a non-empty array of non-empty strings");
	const segments = [];
	for (const item of value) {
		if (typeof item !== "string") throw new TypeError("folder path must be a non-empty array of non-empty strings");
		const segment = item.trim();
		if (segment === "") throw new TypeError("folder path must be a non-empty array of non-empty strings");
		if (segment.includes("/")) throw new TypeError("folder path segments must not contain '/'");
		segments.push(segment);
	}
	return segments;
};
/**
* 迁移用的宽松版本：坏数据一律降级（丢弃该段），绝不抛。
* 旧存档是手改过的可能性最高的一份数据，宁可少一个分组也不要让插件起不来。
*/
const sanitizeGroupPath = (value) => {
	if (!Array.isArray(value)) return [];
	const segments = [];
	for (const item of value) {
		if (typeof item !== "string") continue;
		const segment = item.trim();
		if (segment === "" || segment.includes("/")) continue;
		segments.push(segment);
	}
	return segments;
};
const isProtocolKind = (value) => typeof value === "string" && PROTOCOLS$1.includes(value);
const isStringArray = (value) => Array.isArray(value) && value.every((item) => typeof item === "string");
const optionalString = (record, key) => {
	const value = record[key];
	if (value === void 0) return void 0;
	if (typeof value !== "string") throw new Error("field '" + key + "' must be a string");
	return value;
};
const optionalNumber$1 = (record, key) => {
	const value = record[key];
	if (value === void 0) return void 0;
	if (typeof value !== "number" || !Number.isFinite(value)) throw new Error("field '" + key + "' must be a finite number");
	return value;
};
const optionalStringArray$1 = (record, key) => {
	const value = record[key];
	if (value === void 0) return void 0;
	if (!isStringArray(value)) throw new Error("field '" + key + "' must be a string array");
	return value.map((item) => String(item));
};
/**
* 跳板链：每一项都是非空字符串（user@host:port）。非法一律报错并保留原文件，
* 绝不悄悄丢掉整条链——那样用户会以为自己在直连。
*/
const optionalProxyJump = (record) => {
	const value = record.proxyJump;
	if (value === void 0) return void 0;
	const invalid = () => /* @__PURE__ */ new Error("field 'proxyJump' must be a non-empty string array");
	if (!Array.isArray(value)) throw invalid();
	const hops = [];
	for (const item of value) {
		if (typeof item !== "string") throw invalid();
		const hop = item.trim();
		if (hop === "") throw invalid();
		hops.push(hop);
	}
	return hops;
};
const optionalBoolean$1 = (record, key) => {
	const value = record[key];
	if (value === void 0) return void 0;
	if (typeof value !== "boolean") throw new Error("field '" + key + "' must be a boolean");
	return value;
};
/**
* auth 块只认方式与路径：私钥内容（privateKey / passphrase）不在白名单里，
* 就算有人手改了文件也解析不出来，下一次落盘即被丢弃。
*/
const optionalAuth$1 = (record) => {
	const value = record.auth;
	if (value === void 0) return void 0;
	const auth = asRecord$3(value);
	if (auth === void 0) throw new Error("field 'auth' must be an object");
	const kind = auth.kind;
	if (!isAuthKind(kind)) throw new Error("field 'auth.kind' must be one of " + AUTH_KINDS.join(", "));
	const identityPath = auth.identityPath;
	if (identityPath === void 0) return { kind };
	if (typeof identityPath !== "string" || identityPath.trim() === "") throw new Error("field 'auth.identityPath' must be a non-empty string");
	return {
		kind,
		identityPath
	};
};
/**
* 分组引用只认非空字符串 id，其余（缺省、null、数字、空串）一律当根层：
* 指向不存在的分组也由 parseV2 统一回收到根层，绝不让主机凭空消失。
*/
const groupIdOf = (record) => {
	const value = record.groupId;
	return typeof value === "string" && value !== "" ? value : null;
};
const parseStoredProfile = (value) => {
	const record = asRecord$3(value);
	if (record === void 0) throw new Error("entry must be an object");
	const id = record.id;
	if (typeof id !== "string" || id === "") throw new Error("field 'id' must be a non-empty string");
	const name = record.name;
	if (typeof name !== "string") throw new Error("field 'name' must be a string");
	const kind = record.kind;
	if (!isProtocolKind(kind)) throw new Error("field 'kind' must be one of " + PROTOCOLS$1.join(", "));
	const createdAt = record.createdAt;
	if (typeof createdAt !== "number" || !Number.isFinite(createdAt)) throw new Error("field 'createdAt' must be a finite number");
	const updatedAt = record.updatedAt;
	if (typeof updatedAt !== "number" || !Number.isFinite(updatedAt)) throw new Error("field 'updatedAt' must be a finite number");
	return {
		id,
		name,
		kind,
		groupId: groupIdOf(record),
		host: optionalString(record, "host"),
		port: optionalNumber$1(record, "port"),
		user: optionalString(record, "user"),
		keepaliveMs: optionalNumber$1(record, "keepaliveMs"),
		connectTimeoutMs: optionalNumber$1(record, "connectTimeoutMs"),
		tags: optionalStringArray$1(record, "tags"),
		remember: optionalBoolean$1(record, "remember"),
		pinned: optionalBoolean$1(record, "pinned"),
		auth: optionalAuth$1(record),
		proxyJump: optionalProxyJump(record),
		createdAt,
		updatedAt
	};
};
/** 单条分组：坏到无法解释的行返回 undefined（由 repairGroups 之外的上层计数丢弃）。 */
const parseGroup = (value) => {
	const record = asRecord$3(value);
	if (record === void 0) return void 0;
	const id = record.id;
	if (typeof id !== "string" || id === "") return void 0;
	const rawName = record.name;
	if (typeof rawName !== "string") return void 0;
	const name = rawName.trim();
	if (name === "" || name.includes("/")) return void 0;
	const rawParent = record.parentId;
	const group = {
		id,
		name,
		parentId: typeof rawParent === "string" && rawParent !== "" ? rawParent : null
	};
	const color = record.color;
	if (typeof color === "string" && COLOR_PATTERN.test(color)) group.color = color;
	return group;
};
/**
* 坏数据修复：重复 id 只留第一条；父级不存在、自指、成环、或自己就在环上——一律挂到根层。
* 判定用修复前的快照，结果因此与遍历顺序无关：同一份坏文件读两次得到同一棵树。
*/
const repairGroups = (groups) => {
	const unique = /* @__PURE__ */ new Map();
	for (const group of groups) if (!unique.has(group.id)) unique.set(group.id, group);
	const flatten = /* @__PURE__ */ new Set();
	for (const group of unique.values()) {
		const seen = /* @__PURE__ */ new Set();
		let current = group;
		while (current !== void 0) {
			if (seen.has(current.id)) {
				flatten.add(group.id);
				break;
			}
			seen.add(current.id);
			current = current.parentId === null ? void 0 : unique.get(current.parentId);
		}
	}
	const repaired = [];
	for (const group of unique.values()) {
		const parentId = group.parentId;
		const broken = parentId === null || parentId === group.id || !unique.has(parentId) || flatten.has(group.id);
		repaired.push(broken && parentId !== null ? {
			...group,
			parentId: null
		} : group);
	}
	return repaired;
};
/** 路径按首次出现顺序建分组：a/b 一定同时有 a，parentId 逐级串联。 */
const buildGroups = (paths) => {
	const groups = [];
	const byPath = /* @__PURE__ */ new Map();
	const idOfPath = /* @__PURE__ */ new Map();
	for (const path of paths) {
		let parentId = null;
		for (let depth = 1; depth <= path.length; depth += 1) {
			const key = path.slice(0, depth).join(GROUP_SEPARATOR);
			let group = byPath.get(key);
			if (group === void 0) {
				group = {
					id: "g" + String(groups.length + 1),
					name: path[depth - 1] ?? "",
					parentId
				};
				groups.push(group);
				byPath.set(key, group);
			}
			idOfPath.set(key, group.id);
			parentId = group.id;
		}
	}
	return {
		groups,
		idOfPath
	};
};
/**
* version 1 → 2：folders 的路径与每个 profile 的 groupPath 一起变成 groups 表；
* profile 只留最深那一级的 id；颜色表（键是显示名）落成 group.color，对不上的键丢弃。
* 顺序：先 folders 再 profiles 的路径，按首次出现去重——同一份旧文件迁移多少次都得到同一张表。
*/
const migrateV1 = (record, legacyGroupColors) => {
	const entries = record.profiles;
	if (!Array.isArray(entries)) throw new Error("'profiles' must be an array");
	const legacy = [];
	for (let index = 0; index < entries.length; index += 1) {
		const draft = asRecord$3(entries[index]);
		try {
			const parsed = parseStoredProfile(draft === void 0 ? entries[index] : {
				...draft,
				groupId: null
			});
			legacy.push({
				profile: parsed,
				path: sanitizeGroupPath(draft?.groupPath)
			});
		} catch (error) {
			throw new Error("profiles[" + index + "]: " + messageOf$1(error));
		}
	}
	const folderPaths = [];
	const rawFolders = record.folders;
	if (Array.isArray(rawFolders)) for (const entry of rawFolders) {
		const path = sanitizeGroupPath(entry);
		if (path.length > 0) folderPaths.push(path);
	}
	const { groups, idOfPath } = buildGroups([...folderPaths, ...legacy.map((entry) => entry.path)]);
	const profiles = legacy.map((entry) => {
		const id = entry.path.length === 0 ? void 0 : idOfPath.get(entry.path.join(GROUP_SEPARATOR));
		return {
			...entry.profile,
			groupId: id ?? null
		};
	});
	const byId = new Map(groups.map((group) => [group.id, group]));
	let droppedColors = 0;
	for (const [label, color] of Object.entries(legacyGroupColors)) {
		const path = sanitizeGroupPath(label.split(GROUP_LABEL_SEPARATOR));
		const id = path.length === 0 ? void 0 : idOfPath.get(path.join(GROUP_SEPARATOR));
		const group = id === void 0 ? void 0 : byId.get(id);
		if (group === void 0) {
			droppedColors += 1;
			continue;
		}
		group.color = color;
	}
	return {
		data: {
			version: VERSION$1,
			groups,
			profiles
		},
		migrated: true,
		droppedColors
	};
};
const parseVersion2 = (record) => {
	const rawGroups = record.groups;
	if (rawGroups !== void 0 && !Array.isArray(rawGroups)) throw new Error("'groups' must be an array");
	const parsedGroups = [];
	for (const entry of rawGroups ?? []) {
		const group = parseGroup(entry);
		if (group !== void 0) parsedGroups.push(group);
	}
	const groups = repairGroups(parsedGroups);
	const entries = record.profiles;
	if (!Array.isArray(entries)) throw new Error("'profiles' must be an array");
	const profiles = [];
	for (let index = 0; index < entries.length; index += 1) try {
		profiles.push(parseStoredProfile(entries[index]));
	} catch (error) {
		throw new Error("profiles[" + index + "]: " + messageOf$1(error));
	}
	const known = new Set(groups.map((group) => group.id));
	const repaired = profiles.map((profile) => profile.groupId !== null && !known.has(profile.groupId) ? {
		...profile,
		groupId: null
	} : profile);
	return {
		data: {
			version: VERSION$1,
			groups,
			profiles: repaired
		},
		migrated: false,
		droppedColors: 0
	};
};
/**
* 解析存档：version 2 直接读；version 1 当场迁移（加载时自动执行）；别的版本沿用旧口径报错。
* 纯函数——颜色以参数传入，读文件与落盘都由 ProfileStore 负责。
*/
function parseProfilesFile(text, legacyGroupColors = {}) {
	let raw;
	try {
		raw = JSON.parse(text);
	} catch {
		throw new Error("content is not valid JSON");
	}
	const record = asRecord$3(raw);
	if (record === void 0) throw new Error("root must be an object");
	if (record.version === VERSION$1) return parseVersion2(record);
	if (record.version === LEGACY_VERSION) return migrateV1(record, legacyGroupColors);
	throw new Error("version must be 1 or 2");
}
/** 规范形：字段顺序固定，同一份数据永远序列化成同一串字节（幂等的地基）。 */
function serializeProfilesFile(data) {
	return JSON.stringify({
		version: VERSION$1,
		groups: data.groups,
		profiles: data.profiles
	}, null, 2) + "\n";
}
var ProfileStore = class {
	#file;
	#groups = /* @__PURE__ */ new Map();
	#profiles = /* @__PURE__ */ new Map();
	constructor(file) {
		this.#file = file;
	}
	async load() {
		let text;
		try {
			text = await readFile(this.#file, "utf8");
		} catch (error) {
			if (isMissingFile$3(error)) return;
			throw error;
		}
		const legacyColors = await this.#legacyGroupColorsIfNeeded(text);
		let parsed;
		try {
			parsed = parseProfilesFile(text, legacyColors);
		} catch (error) {
			throw this.#invalid(messageOf$1(error));
		}
		this.#groups.clear();
		this.#profiles.clear();
		for (const group of parsed.data.groups) this.#groups.set(group.id, group);
		for (const profile of parsed.data.profiles) this.#profiles.set(profile.id, profile);
		if (!parsed.migrated) return;
		if (parsed.droppedColors > 0) diag("profile.migrate-colors-dropped", { count: parsed.droppedColors });
		await this.#writeBackup(text);
		await this.#persist();
	}
	list() {
		return [...this.#profiles.values()];
	}
	get(id) {
		return this.#profiles.get(id);
	}
	/** 全部分组，按完整路径排序：树的形状对调用方是确定的。 */
	listGroups() {
		return [...this.#groups.values()].sort((left, right) => compareGroupPaths(this.groupPath(left.id), this.groupPath(right.id)));
	}
	groupById(id) {
		return this.#groups.get(id);
	}
	/** 分组到根层的路径（显示名按 " / " 拼接由调用方做）；断链或成环都停在那里，绝不抛。 */
	groupPath(groupId) {
		const segments = [];
		const seen = /* @__PURE__ */ new Set();
		let currentId = groupId;
		while (currentId !== null && !seen.has(currentId)) {
			const group = this.#groups.get(currentId);
			if (group === void 0) break;
			seen.add(currentId);
			segments.unshift(group.name);
			currentId = group.parentId;
		}
		return segments;
	}
	/** 逐段按名字下行；客户端仍用路径寻址，这是那条旧契约的唯一入口。 */
	groupByPath(path) {
		let parentId = null;
		let found;
		for (const name of path) {
			found = this.#childByName(parentId, name);
			if (found === void 0) return void 0;
			parentId = found.id;
		}
		return found;
	}
	/** 让这条路径上每一级分组都存在（同级同名唯一）；已存在则复用，没有任何新建就不落盘。 */
	async ensureGroup(path) {
		const segments = normalizeFolderPath(path);
		let parentId = null;
		let current;
		let created = false;
		for (const name of segments) {
			current = this.#childByName(parentId, name);
			if (current === void 0) {
				current = {
					id: randomUUID(),
					name,
					parentId
				};
				this.#groups.set(current.id, current);
				created = true;
			}
			parentId = current.id;
		}
		if (created) await this.#persist();
		if (current === void 0) throw new TypeError("folder path must be a non-empty array of non-empty strings");
		return current;
	}
	/**
	* 分组改名：**只改一个字段**。主机靠 groupId 引用分组，
	* 因此没有一台主机会被重写，updatedAt 也不会被刷新。
	*/
	async renameGroup(id, name) {
		const group = this.#groups.get(id);
		if (group === void 0) return false;
		const next = name.trim();
		if (next === "" || next.includes("/") || next === group.name) return false;
		this.#groups.set(id, {
			...group,
			name: next
		});
		await this.#persist();
		return true;
	}
	/** 颜色随分组走：写进 group.color，不再碰 appearance.groupColors。 */
	async setGroupColor(id, color) {
		const group = this.#groups.get(id);
		if (group === void 0) return void 0;
		if (color !== null && !COLOR_PATTERN.test(color)) throw new TypeError("color must be #rgb or #rrggbb");
		const next = {
			id: group.id,
			name: group.name,
			parentId: group.parentId
		};
		if (color !== null) next.color = color;
		this.#groups.set(id, next);
		await this.#persist();
		return next;
	}
	/** 删除分组子树；其中的主机一律保留，回到根层。返回是否真的动过东西。 */
	async removeFolder(path) {
		const group = this.groupByPath(path);
		if (group === void 0) return false;
		const doomed = /* @__PURE__ */ new Set([group.id]);
		let grew = true;
		while (grew) {
			grew = false;
			for (const candidate of this.#groups.values()) {
				if (candidate.parentId === null || doomed.has(candidate.id)) continue;
				if (!doomed.has(candidate.parentId)) continue;
				doomed.add(candidate.id);
				grew = true;
			}
		}
		const now = Date.now();
		let changed = false;
		for (const id of doomed) if (this.#groups.delete(id)) changed = true;
		for (const profile of this.list()) {
			if (profile.groupId === null || !doomed.has(profile.groupId)) continue;
			this.#profiles.set(profile.id, {
				...profile,
				groupId: null,
				updatedAt: now
			});
			changed = true;
		}
		if (changed) await this.#persist();
		return changed;
	}
	async upsert(profile) {
		const existing = this.#profiles.get(profile.id);
		const now = Date.now();
		const groupId = profile.groupId !== null && this.#groups.has(profile.groupId) ? profile.groupId : null;
		this.#profiles.set(profile.id, {
			...profile,
			groupId,
			createdAt: existing?.createdAt ?? now,
			updatedAt: now
		});
		await this.#persist();
	}
	async remove(id) {
		if (!this.#profiles.delete(id)) return;
		await this.#persist();
	}
	async #persist() {
		await mkdir(dirname(this.#file), { recursive: true });
		const payload = serializeProfilesFile({
			version: VERSION$1,
			groups: this.listGroups(),
			profiles: this.list()
		});
		const temp = this.#file + "." + randomBytes(6).toString("hex") + ".tmp";
		try {
			await writeFile(temp, payload, "utf8");
			await rename(temp, this.#file);
		} catch (error) {
			await rm(temp, { force: true }).catch(() => void 0);
			throw error;
		}
	}
	/** 备份失败只留痕：迁移本身是硬要求，备份只是后悔药。 */
	async #writeBackup(text) {
		const backup = this.#file + BACKUP_SUFFIX;
		try {
			await writeFile(backup, text, "utf8");
		} catch (error) {
			diag("profile.backup-failed", {
				path: backup,
				error: messageOf$1(error).slice(0, 160)
			});
		}
	}
	/** 只有真要读旧颜色时才碰 appearance.json；读不到/坏掉都等于「没有颜色表」。 */
	async #legacyGroupColorsIfNeeded(text) {
		try {
			const probe = JSON.parse(text);
			if (asRecord$3(probe)?.version !== LEGACY_VERSION) return {};
		} catch {
			return {};
		}
		let raw;
		try {
			raw = JSON.parse(await readFile(join(dirname(this.#file), APPEARANCE_FILE), "utf8"));
		} catch (error) {
			if (!isMissingFile$3(error)) diag("profile.legacy-colors-failed", { error: messageOf$1(error).slice(0, 160) });
			return {};
		}
		const colors = asRecord$3(asRecord$3(raw)?.appearance)?.groupColors;
		if (colors === void 0) return {};
		const legacy = {};
		const record = asRecord$3(colors);
		if (record === void 0) return {};
		for (const [label, color] of Object.entries(record)) if (typeof color === "string" && COLOR_PATTERN.test(color)) legacy[label] = color;
		return legacy;
	}
	#childByName(parentId, name) {
		for (const group of this.#groups.values()) if (group.parentId === parentId && group.name === name) return group;
	}
	#invalid(reason) {
		return /* @__PURE__ */ new Error("uniterminal: profiles.json is invalid (" + this.#file + "): " + reason);
	}
};
// src/store/credential-backend.ts
/**
* 凭据后端：**秘密存哪**是一个可替换的实现，不是一条写在 store 里的 if。
*
* 上一批（M65）把自研的 protected 档（主密码 + 插件自管的加密文件）整套删掉了——
* 那套密码学在产品流程里走不到，是审查负债。删完之后剩下的问题是：
* "密码该不该明文落盘"？本批给出业内标准的那一档答案：
*
* - 有系统密码箱的机器（Windows 凭据管理器 / macOS 钥匙串 / Linux Secret Service）
*   → 交给操作系统保管，**本仓库不自己实现任何加密**；
* - 没有系统密码箱的机器 → 回落明文文件（0600 / NTFS ACL），并**在界面上明说**。
*
* 三条不可让步的底线（贯穿本文件）：
* ① 密码本体只在宿主 Node 进程里：不进浏览器、不进 profiles.json、不进日志与诊断；
* ② 后端不可用（原生模块装不上 / 密码箱被锁 / 条目歧义）必须**降级**，绝不让插件起不来；
* ③ 绝不把底层异常原文（可能带路径、库名）透给界面。
*/
/**
* 凭据 ref 的三种前缀。account 就是 ref 名本身，浏览器与界面只见 ref 名字，不见密钥。
*
* 这一份是**唯一**定义处：src/routes.ts 也从这里取（同一个东西两份实现迟早会走偏）。
*/
const CREDENTIAL_PREFIX = "profile:";
const KEY_PREFIX = "key:";
const KEY_PASSPHRASE_PREFIX = "key-passphrase:";
/** 认得的三种前缀；系统密码箱里**同名但不是我们的**条目一律不认。 */
const CREDENTIAL_REF_PREFIXES = [
	CREDENTIAL_PREFIX,
	KEY_PREFIX,
	KEY_PASSPHRASE_PREFIX
];
/** 这个 ref 是不是我们自己的凭据条目？（别人的同名条目不是。） */
function isCredentialRef(ref) {
	return CREDENTIAL_REF_PREFIXES.some((prefix) => ref.startsWith(prefix));
}
/** 系统密码箱里的 service 名：够独特，别和别的应用撞。 */
const KEYCHAIN_SERVICE = "dsh-uniterminal";
/**
* 界面文案：密码存在哪。
*
* 这几句话在**三处一致**：src（这里 + 客户端）、测试（test/store/security.test.ts）、
* 文档（docs/SECURITY.md / docs/copy-guide.md）。改动任何一句都要三处一起改。
*
* 注意：界面上不许出现「加密」「主密码」「解锁」「锁定」（docs/acceptance-m2a.md 判据 3）——
* 描述的是**操作系统密码箱**，不是本插件自造的档位。
*/
const STORAGE_LABEL_KEYCHAIN_WINDOWS = "密码保存在 Windows 凭据管理器";
const STORAGE_LABEL_KEYCHAIN_MACOS = "密码保存在 macOS 钥匙串";
const STORAGE_LABEL_KEYCHAIN_LINUX = "密码保存在系统钥匙环（Secret Service）";
const STORAGE_LABEL_KEYCHAIN_OTHER = "密码保存在系统密码箱";
const STORAGE_LABEL_FILE = "这台机器没有可用的系统密码箱，密码明文保存在本机凭据文件（仅当前账户可读）";
const STORAGE_LABEL_DEGRADED = "系统密码箱暂时不可用，已临时改用本机文件保存";
/** 平台 → 密码箱那一句话。Linux 必须显式说清是 Secret Service（内核 keyring 不跨重启）。 */
function keychainLabel(platform = process.platform) {
	if (platform === "win32") return STORAGE_LABEL_KEYCHAIN_WINDOWS;
	if (platform === "darwin") return STORAGE_LABEL_KEYCHAIN_MACOS;
	if (platform === "linux") return STORAGE_LABEL_KEYCHAIN_LINUX;
	return STORAGE_LABEL_KEYCHAIN_OTHER;
}
/**
* 「这个后端现在不可用」。
*
* 密码箱被锁 / 服务没起 / 原生模块装不上 / 同名条目歧义（Ambiguous）——
* 这几种在用户看来是同一件事：**这台机器此刻取不到系统密码箱**。
* 底层异常原文可能带路径与库名，**绝不透给界面**：由上层翻译成一句固定文案。
*/
var CredentialBackendUnavailableError = class extends Error {
	constructor(message = "credential backend unavailable") {
		super(message);
		this.name = "CredentialBackendUnavailableError";
	}
};
/** 凭据文件：明文。只给本人读写；win32 上 chmod 只切换只读位，实际由 NTFS ACL 保障。 */
const FILE_MODE = 384;
/** credentials.json 的格式版本。 */
const CREDENTIALS_VERSION = 1;
/** 凭据文件名（本仓库唯一一处）。 */
const CREDENTIALS_FILE = "credentials.json";
const asRecord$2 = (value) => typeof value === "object" && value !== null && !Array.isArray(value) ? value : void 0;
const isMissingFile$2 = (error) => asRecord$2(error)?.code === "ENOENT";
const invalid$1 = (file, reason) => /* @__PURE__ */ new Error("uniterminal: " + file.split(/[\\/]/).pop() + " is invalid (" + file + "): " + reason);
/**
* 简单档是明文落盘，只允许本人读写（与 dsh-credentials-local 同策略）。
* win32 的 chmod 只能切换只读位，stat().mode 恒报 0o666；那里的等价保障是 %USERPROFILE% 的 NTFS ACL，
* 因此 POSIX 位只在其平台上校验。
*/
const assertOwnerOnly = (modeBits, platform, file) => {
	if (platform === "win32") return;
	if ((modeBits & 63) === 0) return;
	const name = file.split(/[\\/]/).pop();
	throw new Error("uniterminal: " + name + " permissions are too open (" + file + "): mode 0" + (modeBits & 511).toString(8) + " lets other users read it; expected 0600");
};
const parseEntries = (text, file) => {
	let raw;
	try {
		raw = JSON.parse(text);
	} catch {
		throw invalid$1(file, "content is not valid JSON");
	}
	const record = asRecord$2(raw);
	if (record === void 0) throw invalid$1(file, "root must be an object");
	if (record.version !== CREDENTIALS_VERSION) throw invalid$1(file, "version must be 1");
	const entries = asRecord$2(record.entries);
	if (entries === void 0) throw invalid$1(file, "'entries' must be an object");
	const parsed = /* @__PURE__ */ new Map();
	for (const [ref, secret] of Object.entries(entries)) {
		if (typeof secret !== "string") throw invalid$1(file, "entry '" + ref + "' must be a string");
		parsed.set(ref, secret);
	}
	return parsed;
};
/**
* 文件后端：明文凭据文件。
*
* 这一档的规矩是从上一批**原样搬过来**的，一条都不许弱化：
* 0600 + 临时文件 + rename 的原子写、POSIX 属主校验、损坏即报错。
*/
var FileBackend = class {
	kind = "file";
	label = STORAGE_LABEL_FILE;
	#dir;
	#entries = /* @__PURE__ */ new Map();
	#loaded = false;
	/** 读盘失败的原因缓存住：坏了就是坏了，每次都报同一个错，不假装"没存过"。 */
	#loadError;
	constructor(dir) {
		this.#dir = dir;
	}
	/** 读盘：文件不存在视为尚未记住任何密码；权限过宽或内容损坏直接抛错，绝不清空。 */
	async load() {
		if (this.#loadError !== void 0) throw this.#loadError;
		if (this.#loaded) return;
		try {
			const path = join(this.#dir, CREDENTIALS_FILE);
			let text;
			try {
				text = await readFile(path, "utf8");
			} catch (error) {
				if (isMissingFile$2(error)) {
					this.#entries = /* @__PURE__ */ new Map();
					this.#loaded = true;
					return;
				}
				throw error;
			}
			assertOwnerOnly((await stat(path)).mode, process.platform, path);
			this.#entries = parseEntries(text, path);
			this.#loaded = true;
		} catch (error) {
			this.#loadError = error;
			throw error;
		}
	}
	async get(ref) {
		await this.load();
		return this.#entries.get(ref);
	}
	async put(ref, secret) {
		await this.load();
		const next = new Map(this.#entries);
		next.set(ref, secret);
		await this.#persist(next);
		this.#entries = next;
	}
	async remove(ref) {
		await this.load();
		if (!this.#entries.has(ref)) return;
		const next = new Map(this.#entries);
		next.delete(ref);
		await this.#persist(next);
		this.#entries = next;
	}
	async listRefs() {
		await this.load();
		return [...this.#entries.keys()];
	}
	/** 迁移用：读出全部条目（明文）。调用方负责立刻把它们搬走。 */
	async readAll() {
		await this.load();
		return new Map(this.#entries);
	}
	/**
	* 确保凭据文件在：**没有就建一个空的，已存在就原样保留**。
	*
	* 这条规矩只有一份实现（ensureStorage 与 clearLegacy 共用）：credentials.json 里装的是
	* 用户已经记住的密码，任何"顺手覆盖成空"都会毁掉它们。
	*/
	async ensureFile() {
		if (await this.#exists(join(this.#dir, "credentials.json"))) return;
		await this.#writeJson(join(this.#dir, CREDENTIALS_FILE), {
			version: CREDENTIALS_VERSION,
			entries: {}
		});
	}
	/** 迁移用：删掉明文副本（**只在全部条目都搬完之后**才调）。 */
	async removeFile() {
		await rm(join(this.#dir, CREDENTIALS_FILE), { force: true });
		this.#entries = /* @__PURE__ */ new Map();
		this.#loaded = true;
	}
	async #persist(entries) {
		await this.#writeJson(join(this.#dir, CREDENTIALS_FILE), {
			version: CREDENTIALS_VERSION,
			entries: Object.fromEntries(entries)
		});
	}
	/** 文件在不在：只关心存在性，读不动的内容不归它管。 */
	async #exists(path) {
		try {
			await stat(path);
			return true;
		} catch (error) {
			if (isMissingFile$2(error)) return false;
			throw error;
		}
	}
	/** 临时文件 + chmod 0600 + rename：任何时刻都不存在非本人可读的成品文件。 */
	async #writeJson(file, value) {
		await mkdir(this.#dir, { recursive: true });
		const temp = file + "." + randomBytes(6).toString("hex") + ".tmp";
		await writeFile(temp, JSON.stringify(value, null, 2) + "\n", "utf8");
		await chmod(temp, FILE_MODE);
		await rename(temp, file);
	}
};
/**
* Linux 必须**显式 pin** secret-service。
*
* 不 pin 的话库会"Secret Service → 内核 keyring"自动回落，而内核 keyring
* **不跨重启、也不是加密存储**——静默用它会导致"密码存了、重启就没"，是欺骗用户。
* pin 之后该后端不可用会**抛错而不是回落**，正是我们要的行为（上层据此降级到文件后端）。
*/
const LINUX_OPTIONS = { linux: { store: "secret-service" } };
let keyringModule;
let keyringLoadFailed = false;
/**
* 动态载入原生模块。
*
* **动态导入**是硬要求：原生模块装不上（或平台没有预编译二进制）时，
* 这里抛错由上层降级到文件后端——**绝不能让插件启动失败**。
* 静态 import 会在模块加载阶段就把整个插件一起带崩。
*/
async function loadKeyring() {
	if (keyringModule !== void 0) return keyringModule;
	if (keyringLoadFailed) throw new CredentialBackendUnavailableError("keyring module unavailable");
	try {
		keyringModule = await import("@napi-rs/keyring");
		return keyringModule;
	} catch (error) {
		keyringLoadFailed = true;
		diag("credential.keyring-load-failed", { error: String(error).slice(0, 160) });
		throw new CredentialBackendUnavailableError("keyring module unavailable");
	}
}
/**
* 系统密码箱后端。
*
* - service = "dsh-uniterminal"（够独特，不与别的应用撞）；
* - account = ref 名本身（profile:&lt;id&gt; / key:&lt;id&gt; / key-passphrase:&lt;id&gt;）。
*
* **不在内存里缓存秘密**：每次 get 现读现用（比上一批的内存 Map 更安全）。
*/
var KeychainBackend = class {
	kind = "keychain";
	label;
	#service;
	constructor(service = KEYCHAIN_SERVICE, platform = process.platform) {
		this.#service = service;
		this.label = keychainLabel(platform);
	}
	async get(ref) {
		const entry = await this.#entry(ref);
		try {
			const password = await entry.getPassword();
			return password === null ? void 0 : password;
		} catch (error) {
			throw this.#unavailable(error, "get");
		}
	}
	async put(ref, secret) {
		const entry = await this.#entry(ref);
		try {
			await entry.setPassword(secret);
		} catch (error) {
			throw this.#unavailable(error, "put");
		}
	}
	async remove(ref) {
		const entry = await this.#entry(ref);
		try {
			await entry.deletePassword();
		} catch (error) {
			throw this.#unavailable(error, "remove");
		}
	}
	/**
	* 列出我们自己的 ref：按 service 枚举，再**只保留符合那三种前缀的**。
	*
	* 同一个 service 下别人的同名条目不是我们的——它们既不该出现在界面上，也不该被迁移。
	*/
	async listRefs() {
		const { findCredentialsAsync } = await loadKeyring();
		let credentials;
		try {
			credentials = await findCredentialsAsync(this.#service);
		} catch (error) {
			throw this.#unavailable(error, "list");
		}
		return credentials.map((item) => item.account).filter((account) => isCredentialRef(account));
	}
	async #entry(ref) {
		const { AsyncEntry } = await loadKeyring();
		return new AsyncEntry(this.#service, ref, LINUX_OPTIONS);
	}
	/**
	* 密码箱被锁 / 服务没起 / 条目歧义（Ambiguous）——在用户看来都是同一件事：
	* **这个后端现在不可用**。原文只进诊断。
	*/
	#unavailable(error, action) {
		diag("credential.keychain-unavailable", {
			action,
			error: String(error).slice(0, 160)
		});
		return new CredentialBackendUnavailableError("keychain unavailable");
	}
};
/**
* 探测系统密码箱：**只读**。
*
* 用 findCredentialsAsync 试一次列举（**不为了探测去写一条测试凭据**——
* 写进去再删掉会在用户的凭据管理器里留下痕迹，也可能在半路失败留下垃圾）。
*
* 返回 undefined 表示"这台机器没有可用的系统密码箱"（含原生模块装不上的情况）。
*/
async function probeKeychainBackend(service = KEYCHAIN_SERVICE) {
	try {
		const backend = new KeychainBackend(service);
		await backend.listRefs();
		return backend;
	} catch (error) {
		diag("credential.keychain-probe-failed", { error: String(error).slice(0, 160) });
		return;
	}
}
// src/store/ssh-config-import.ts
const KNOWN_DIRECTIVES = [
	"hostname",
	"user",
	"port",
	"identityfile",
	"proxyjump",
	"localforward"
];
const unquote = (value) => {
	const trimmed = value.trim();
	if (trimmed.length < 2) return trimmed;
	const head = trimmed[0];
	if ((head === "\"" || head === "'") && trimmed.endsWith(head)) return trimmed.slice(1, -1);
	return trimmed;
};
const splitWords = (value) => value.split(/\s+/).map(unquote).filter((word) => word !== "");
const splitDirective = (line) => {
	const matched = /^([^=\s]+)(?:\s*=\s*|\s+)(.*)$/.exec(line);
	if (matched === null) return {
		key: line,
		value: ""
	};
	return {
		key: matched[1] ?? "",
		value: (matched[2] ?? "").trim()
	};
};
const parsePort = (value) => {
	if (!/^\d+$/.test(value)) return void 0;
	const port = Number.parseInt(value, 10);
	return port > 0 && port <= 65535 ? port : void 0;
};
const stripBrackets = (value) => value.startsWith("[") && value.endsWith("]") ? value.slice(1, -1) : value;
const parseForward = (value) => {
	const words = splitWords(value);
	if (words.length !== 2) return void 0;
	const bindSpec = words[0] ?? "";
	const destSpec = words[1] ?? "";
	const bindPort = parsePort(bindSpec.slice(bindSpec.lastIndexOf(":") + 1));
	const splitAt = destSpec.lastIndexOf(":");
	if (bindPort === void 0 || splitAt <= 0) return void 0;
	const destHost = stripBrackets(destSpec.slice(0, splitAt));
	const destPort = parsePort(destSpec.slice(splitAt + 1));
	if (destHost === "" || destPort === void 0) return void 0;
	return {
		bindPort,
		destHost,
		destPort
	};
};
const isWildcardAlias = (alias) => alias.includes("*") || alias.includes("?");
/**
* Parses the subset of ~/.ssh/config that a host list can represent.
* Include is never followed and Match switches the remainder of the file off.
*/
function parseSshConfig(text) {
	const hosts = [];
	const skipped = [];
	const directives = [];
	const seenDirectives = /* @__PURE__ */ new Set();
	let block = [];
	let matching = false;
	const apply = (entry, name, value) => {
		if (name === "hostname") {
			const host = unquote(value);
			if (host !== "") entry.host = host;
			return;
		}
		if (name === "user") {
			const user = unquote(value);
			if (user !== "") entry.user = user;
			return;
		}
		if (name === "port") {
			const port = parsePort(unquote(value));
			if (port !== void 0) entry.port = port;
			return;
		}
		if (name === "identityfile") {
			const identityFile = unquote(value);
			if (identityFile !== "") entry.identityFile = identityFile;
			return;
		}
		if (name === "proxyjump") {
			const hops = splitWords(unquote(value).split(",").join(" ")).filter((hop) => hop !== "");
			if (hops.length > 0) entry.proxyJump = hops;
			return;
		}
		const forward = parseForward(value);
		if (forward !== void 0) entry.localForwards.push(forward);
	};
	for (const rawLine of text.split(/\r?\n/)) {
		const line = rawLine.trim();
		if (line === "" || line.startsWith("#")) continue;
		const { key, value } = splitDirective(line);
		const name = key.toLowerCase();
		if (name === "match") {
			if (!matching) skipped.push({
				alias: value,
				reason: "match-unsupported"
			});
			matching = true;
			block = [];
			continue;
		}
		if (matching) continue;
		if (name === "include") {
			skipped.push({
				alias: value,
				reason: "include-unsupported"
			});
			continue;
		}
		if (name === "host") {
			block = [];
			for (const alias of splitWords(value)) {
				if (isWildcardAlias(alias)) {
					skipped.push({
						alias,
						reason: "wildcard"
					});
					continue;
				}
				const entry = {
					alias,
					localForwards: []
				};
				block.push(entry);
				hosts.push(entry);
			}
			continue;
		}
		if (!KNOWN_DIRECTIVES.includes(name)) {
			if (!seenDirectives.has(name)) {
				seenDirectives.add(name);
				directives.push(key);
			}
			continue;
		}
		for (const entry of block) apply(entry, name, value);
	}
	return {
		hosts,
		skipped,
		directives
	};
}
// src/routes.ts
const LOOPBACK_ADDRESSES = /* @__PURE__ */ new Set([
	"127.0.0.1",
	"::1",
	"::ffff:127.0.0.1"
]);
const PROTOCOLS = /* @__PURE__ */ new Set([
	"ssh",
	"local",
	"telnet",
	"serial"
]);
/**
* 凭据类字段一律不接受：profiles.json 只有非敏感字段。
* privateKey 与口令同级——私钥内容只许进 credentials.json。
*/
const CREDENTIAL_FIELDS = [
	"password",
	"passphrase",
	"secret",
	"privateKey"
];
/** 导入的主机统一挂在这个分组下，保证「按分组缩进」在只有导入数据时也可见。 */
const IMPORTED_GROUP = "ssh-config";
/**
* M2d：读不到私钥时给一条能照着做的出路——回表单把认证方式切回「密码」再点「保存配置」。
* 文案里只出现路径，绝不出现任何密钥内容。
*/
const identityNotReadable = (identityPath) => "私钥文件读不到：" + identityPath + "。可在表单里把认证方式切回「密码」并点「保存配置」。";
/**
* M2d-3：用户明确「只用私钥」时，私钥读不到就 400，文案必须给出把密码这一路选回来的退路——
* 静默改用密码（哪怕保险库里正好有）比报错更糟：它绕过了用户的明确表态。
*/
const KEY_ONLY_RETRY_HINT = "如果想用密码登录，请勾选「使用密码」后再连接，或点「保存配置」把默认认证方式改成密码。";
/** 中文句号收尾的直接接，英文原文补一个空格，两条文案不会粘在一起。 */
const withKeyOnlyHint = (reason) => reason.endsWith("。") ? reason + KEY_ONLY_RETRY_HINT : reason + " 如果想用密码登录，请勾选「使用密码」后再连接，或点「保存配置」把默认认证方式改成密码。";
const NO_PRIVATE_KEY = "uniterminal: no private key configured";
/** 私钥类请求体的解析失败文案：JSON 解析错误原文可能带着含私钥的请求体片段。 */
const INVALID_JSON = "body is not valid JSON";
const PASSWORD_REQUIRED = "uniterminal: password required";
/** M2d-2：空私钥配置（kind 为 key 却没有任何私钥）永不落库，落库被摘掉时用它告诉界面。 */
const KEY_AUTH_UNCONFIGURED = "私钥尚未配置，未保存该认证方式";
/** 测试连接的超时缺省：profile 没写 connectTimeoutMs 时用它（口径见计划 M2c-2）。 */
const TEST_CONNECT_TIMEOUT_MS = 15e3;
/** M5-1 允许的执行模式：exec 走独立通道，shell 写进用户正在用的那个 shell。 */
const EXEC_MODES = /* @__PURE__ */ new Set(["exec", "shell"]);
/** M3-7：上传完成等待的上限。写流既不 finish 也不 close 时，绝不永久挂起。 */
const SFTP_UPLOAD_FINISH_TIMEOUT_MS = 6e4;
/**
* M8-20 状态栏取数：一次 exec 把六段指标全拿回来（CPU / 内存 / uptime / 用户数 / 网卡 / df），
* 减少往返。只用 POSIX sh 与 /proc——Linux 都有；非 Linux 上命令失败或输出不可解析，路由回 supported:false。
*/
/**
* 状态栏取数命令：只读 /proc 与 who，不再调用 df（用户已要求取消磁盘监控）。
* 顺带的好处是彻底避开了「远端挂失联 NFS 时 df 永久阻塞」这条挂死路径。
*/
const MONITOR_COMMAND = "sh -c '" + MONITOR_SECTIONS + "'";
/** 状态栏 4 秒轮询一次：单次取数的上限比一轮短，挂住的通道不会一轮压一轮。 */
const MONITOR_TIMEOUT_MS = 6e3;
/**
* 巡检总时限到点：单独一类错误，好把「取数太慢」与「连不上」分开说。
* 不这么做的话，classifyTransportError 会把它归成传输层超时，界面就会讲成「主机可能离线」。
*/
var InspectTimeoutError = class extends Error {
	constructor(timeoutMs) {
		super("巡检超时（" + String(Math.round(timeoutMs)) + " ms 内没有取到数据），请稍后重试");
		this.name = "InspectTimeoutError";
	}
};
/** 等待写流完成超过上限：单独一类错误，好把「超时」与「写流报错」分开记。 */
var SftpUploadTimeoutError = class extends Error {
	constructor(timeoutMs) {
		super("uniterminal: 上传超时（等待写流完成超过 " + String(Math.round(timeoutMs / 1e3)) + " 秒）");
		this.name = "SftpUploadTimeoutError";
	}
};
const UNITERMINAL_ROUTES = {
	health: "/api/uniterminal/health",
	sessions: "/api/uniterminal/sessions",
	sessionClose: "/api/uniterminal/sessions/close",
	sessionExec: "/api/uniterminal/sessions/exec",
	wsPrefix: "/api/uniterminal/ws",
	diag: "/api/uniterminal/diag",
	profiles: "/api/uniterminal/profiles",
	profilesPrefix: "/api/uniterminal/profiles",
	profilesImport: "/api/uniterminal/profiles/import",
	profilesTest: "/api/uniterminal/profiles/test",
	profilesInspect: "/api/uniterminal/profiles/inspect",
	profilesKey: "/api/uniterminal/profiles/key",
	profilesKeyDelete: "/api/uniterminal/profiles/key/delete",
	profilesForget: "/api/uniterminal/profiles/forget-password",
	profilesRemember: "/api/uniterminal/profiles/remember-password",
	profilesReveal: "/api/uniterminal/profiles/reveal-password",
	folders: "/api/uniterminal/folders",
	foldersDelete: "/api/uniterminal/folders/delete",
	foldersRename: "/api/uniterminal/folders/rename",
	groups: "/api/uniterminal/groups",
	groupsColor: "/api/uniterminal/groups/color",
	hostTrust: "/api/uniterminal/hosts/trust",
	security: "/api/uniterminal/security",
	securityClearLegacy: "/api/uniterminal/security/clear-legacy",
	securityRefs: "/api/uniterminal/security/refs",
	sftpOp: "/api/uniterminal/sftp/op",
	sftpDownload: "/api/uniterminal/sftp/download",
	sftpUpload: "/api/uniterminal/sftp/upload",
	/** M8-14：浏览器不发 upload.onprogress 时，客户端靠这条拿"宿主真实收到多少字节"。 */
	sftpUploadProgress: "/api/uniterminal/sftp/upload-progress",
	tunnels: "/api/uniterminal/tunnels",
	tunnelsStop: "/api/uniterminal/tunnels/stop",
	appearance: "/api/uniterminal/appearance",
	monitor: "/api/uniterminal/monitor"
};
function isLoopback(address) {
	return address !== void 0 && LOOPBACK_ADDRESSES.has(address);
}
/** 分组单段名的长度上限：与客户端输入框同一口径。 */
/** 分组颜色与 appearance 的旧口径同一形：只认 #rgb 与 #rrggbb。 */
const GROUP_COLOR_PATTERN = /^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/;
const requireGroupColor = (value) => {
	if (typeof value !== "string" || !GROUP_COLOR_PATTERN.test(value)) throw new TypeError("color must be #rgb or #rrggbb");
	return value;
};
const messageOf = (error) => error instanceof Error ? error.message : String(error);
/**
* 判定表：code 或错误文案命中即归这一类，表序即优先级。
* 同一类里 code 与文案都要能命中——ssh2 的 readyTimeout 只给文案，socket 层只给 code。
*/
const TRANSPORT_ERROR_RULES = [
	{
		code: "timeout",
		needles: [
			"ETIMEDOUT",
			"Timed out while waiting for handshake",
			"Timed out while waiting for socket",
			"timed out"
		],
		message: "目标主机无响应（连接超时）：主机可能离线、被防火墙拦截，或端口不对"
	},
	{
		code: "refused",
		needles: ["ECONNREFUSED"],
		message: "连接被拒绝：该端口没有 SSH 服务，或端口写错"
	},
	{
		code: "dns",
		needles: ["ENOTFOUND", "EAI_AGAIN"],
		message: "主机名解析失败：检查主机地址或 DNS"
	},
	{
		code: "unreachable",
		needles: ["EHOSTUNREACH", "ENETUNREACH"],
		message: "网络不可达：本机到目标主机之间没有路由"
	},
	{
		code: "hostkey",
		needles: ["host key changed"],
		message: "主机指纹已变更（可能是重装或被冒充）：确认后重新信任"
	},
	{
		code: "hostkey",
		needles: ["unknown host key"],
		message: "主机指纹未知：这是第一次连接这台主机，确认指纹无误后再信任"
	},
	{
		code: "auth",
		needles: [
			"All configured authentication methods failed",
			"Permission denied",
			"authentication"
		],
		message: "认证失败：用户名、口令或公钥不被接受"
	}
];
/** 传输层原话：优先取 message（Error 与 { message } 两种形状都认），否则按字符串化兜底。 */
const transportErrorText = (error) => {
	if (typeof error === "string") return error;
	if (typeof error === "object" && error !== null) {
		const message = error.message;
		if (typeof message === "string" && message !== "") return message;
	}
	return String(error);
};
const transportErrorCode = (error) => {
	if (typeof error !== "object" || error === null) return "";
	const code = error.code;
	return typeof code === "string" ? code : "";
};
/**
* M8-1：把传输层失败按真实原因分类（纯函数，无 IO）。
* 用户实报：TCP 超时（readyTimeout 的 "Timed out while waiting for handshake"）被报成
* 「密码：认证失败：…」，把人引去查口令，而真实原因是主机离线 / 网络 / 端口 / 防火墙。
*/
function classifyTransportError(error) {
	const raw = transportErrorText(error);
	const code = transportErrorCode(error);
	const haystack = raw.toLowerCase();
	for (const rule of TRANSPORT_ERROR_RULES) if (rule.needles.some((needle) => code === needle || haystack.includes(needle.toLowerCase()))) return {
		code: rule.code,
		message: rule.message
	};
	return {
		code: "unknown",
		message: raw
	};
}
/**
* 传输层原文里的指纹三元组（纯函数、无 IO、不抛错；解析不出来返回 undefined）。
* 原文形态见 src/store/known-hosts.ts：uniterminal: unknown host key for <host>:<port> (<SHA256:...>)
* 指纹变更那条形态是 (... (presented <SHA256:...>))，指纹同样解得出来。
* host 里可能有冒号（IPv6，如 [::1]:22），所以端口从**最后一个**冒号切，host 原样回显。
*/
const HOST_KEY_DETAIL = /(?:unknown host key for|host key changed for)\s+(\S+):(\d+)\s+\((?:presented\s+)?([^)\s]+)\)/;
function hostKeyDetails(error) {
	const matched = HOST_KEY_DETAIL.exec(transportErrorText(error));
	if (matched === null) return void 0;
	const host = matched[1];
	const port = matched[2];
	const fingerprint = matched[3];
	if (host === void 0 || port === void 0 || fingerprint === void 0) return void 0;
	const parsedPort = Number.parseInt(port, 10);
	if (!Number.isInteger(parsedPort) || parsedPort < 1 || parsedPort > 65535) return void 0;
	return {
		host,
		port: parsedPort,
		fingerprint
	};
}
const isMissingFile$1 = (error) => typeof error === "object" && error !== null && error.code === "ENOENT";
function sendJson(res, status, body) {
	res.writeHead(status, { "content-type": "application/json; charset=utf-8" });
	res.end(JSON.stringify(body));
}
/**
* 客户端重连用的 ws 端点（M4-1）：建会话与列会话共用同一份拼接，两处形状必须一致，
* 否则「接管孤儿会话」拿到的地址连不上。port 取当前请求所在监听口——页面 origin 可能是 app://，
* location.host 不是可连的主机，因此一律由宿主给出回环地址。
*/
function wsEndpoint(req, sessionId) {
	return {
		host: "127.0.0.1",
		port: req.socket.localPort,
		path: UNITERMINAL_ROUTES.wsPrefix + "/" + sessionId
	};
}
/** 每个路由的第一道闸：非 loopback 一律 403，且不读请求体。 */
function allowLoopback(req, res) {
	if (isLoopback(req.socket.remoteAddress)) return true;
	sendJson(res, 403, { error: "forbidden" });
	return false;
}
/** 旧版凭据文件在场时的固定文案：用户下一步只有一个动作——清理。 */
const LEGACY_CREDENTIALS = "旧版凭据文件还在，请先清理旧版凭据";
/**
* 系统密码箱这一刻取不到（被锁 / 服务没起 / 原生模块装不上）。
*
* 这是**独立**的一类错误：原来所有异常都被说成"请输入密码"，密码箱不可用时那句话是错的——
* 用户会以为自己的密码没记住，于是重新输入一遍（而真相是后端暂时用不了）。
* 底层异常原文（可能带路径、库名）绝不透给界面：这里只有一句固定文案。
*/
const KEYCHAIN_UNAVAILABLE = "系统密码箱不可用，请稍后重试";
/** store 抛这句英文原文时，翻译成用户看得懂的 409，而不是裸奔的 500。 */
const LEGACY_CREDENTIALS_MARK = "legacy credentials are present";
/**
* store 的异常一律 500：凭据文件读不了 / 写不了是服务端故障，不是用户的请求写错了。
*
* 旧档位那套状态码（409「已配置」/ 401「口令错」/ 400「不是严格档」）已随旧档位一起删除——
* 现在没有"档位"这回事，也就没有与之对应的 4xx。唯一保留的 4xx 是上面那条新状态：旧档在场。
*/
function sendSecurityFailure(res, error) {
	const message = messageOf(error);
	if (message.includes(LEGACY_CREDENTIALS_MARK)) {
		sendJson(res, 409, { error: LEGACY_CREDENTIALS });
		return;
	}
	diag("security.failed", { error: message.slice(0, 160) });
	if (error instanceof CredentialBackendUnavailableError) {
		sendJson(res, 503, { error: KEYCHAIN_UNAVAILABLE });
		return;
	}
	sendJson(res, 500, { error: message.startsWith("uniterminal: ") ? message : "uniterminal: " + message });
}
async function readJson(req) {
	const chunks = [];
	for await (const chunk of req) chunks.push(chunk);
	return JSON.parse(Buffer.concat(chunks).toString("utf8"));
}
/** 请求体的 auth 校验口径与存档层一致（kind 白名单、identityPath 非空字符串），另加 'both'。 */
function parseRequestAuth(record) {
	const value = record.auth;
	if (value === void 0 || value === null) return void 0;
	const auth = requireRecord(value, "profile.auth");
	rejectCredentialFields(auth, "auth.");
	const kind = requireText(auth.kind, "profile.auth.kind");
	if (!isAuthKind(kind)) throw new TypeError("profile.auth.kind must be one of " + authKindsText());
	const rawPath = auth.identityPath;
	if (rawPath !== void 0 && rawPath !== null && typeof rawPath !== "string") throw new TypeError("profile.auth.identityPath must be a string");
	if (typeof rawPath === "string" && rawPath.trim() === "") throw new TypeError("profile.auth.identityPath must be a non-empty string");
	return typeof rawPath === "string" ? {
		kind,
		identityPath: rawPath
	} : { kind };
}
/**
* 建会话只支持 SSH：注册表里目前只有 ssh 适配器（src/index.ts 只注册它），
* 其它 kind 能存进档案却连必 500。与其让用户看到一句 transport "local" is not available，
* 不如在建会话这一步就说清楚「目前只支持 SSH 连接」。
*/
var UnsupportedProtocolError = class extends Error {
	constructor() {
		super("目前只支持 SSH 连接");
		this.name = "UnsupportedProtocolError";
	}
};
function parseProfile(input) {
	const profile = input?.profile;
	if (profile === null || typeof profile !== "object") throw new TypeError("profile is required");
	const { id, kind } = profile;
	if (typeof id !== "string" || id.length === 0) throw new TypeError("profile.id must be a non-empty string");
	if (kind !== "ssh") throw new UnsupportedProtocolError();
	for (const field of ["privateKey", "passphrase"]) {
		const value = profile[field];
		if (value !== void 0 && value !== null && typeof value !== "string") throw new TypeError("profile." + field + " must be a string");
	}
	const auth = parseRequestAuth(profile);
	const identityPath = optionalText(profile, "identityPath");
	const proxyChain = optionalStringArray(profile, "proxyChain");
	const requested = profile;
	const withAuth = auth === void 0 ? requested : {
		...requested,
		auth
	};
	const withIdentityPath = identityPath === void 0 ? withAuth : {
		...withAuth,
		identityPath
	};
	return proxyChain === void 0 ? withIdentityPath : {
		...withIdentityPath,
		proxyChain
	};
}
const asRecord$1 = (value) => typeof value === "object" && value !== null && !Array.isArray(value) ? value : void 0;
function requireRecord(value, what) {
	const record = asRecord$1(value);
	if (record === void 0) throw new TypeError(what + " must be an object");
	return record;
}
function requireText(value, what) {
	if (typeof value !== "string" || value.trim() === "") throw new TypeError(what + " must be a non-empty string");
	return value;
}
const optionalText = (record, key) => {
	const value = record[key];
	if (value === void 0 || value === null) return void 0;
	if (typeof value !== "string") throw new TypeError("profile." + key + " must be a string");
	return value;
};
const optionalNumber = (record, key) => {
	const value = record[key];
	if (value === void 0 || value === null) return void 0;
	if (typeof value !== "number" || !Number.isFinite(value)) throw new TypeError("profile." + key + " must be a finite number");
	return value;
};
const optionalPort = (record, key) => {
	const port = optionalNumber(record, key);
	if (port === void 0) return void 0;
	if (!Number.isInteger(port) || port < 1 || port > 65535) throw new TypeError("profile." + key + " must be a port");
	return port;
};
const optionalStringArray = (record, key) => {
	const value = record[key];
	if (value === void 0 || value === null) return void 0;
	if (!Array.isArray(value) || !value.every((item) => typeof item === "string")) throw new TypeError("profile." + key + " must be a string array");
	return value.map((item) => String(item).trim()).filter((item) => item !== "");
};
const optionalBoolean = (record, key) => {
	const value = record[key];
	if (value === void 0 || value === null) return void 0;
	if (typeof value !== "boolean") throw new TypeError("profile." + key + " must be a boolean");
	return value;
};
const rejectCredentialFields = (record, prefix = "") => {
	for (const field of CREDENTIAL_FIELDS) if (field in record) throw new TypeError("uniterminal: " + prefix + field + " is rejected: profiles never store credentials");
};
/** auth 块只留方式与路径：私钥内容连字段名都不接受。 */
const optionalAuth = (record) => {
	const value = record.auth;
	if (value === void 0 || value === null) return void 0;
	const auth = requireRecord(value, "profile.auth");
	rejectCredentialFields(auth, "auth.");
	const kind = auth.kind === void 0 ? "password" : requireText(auth.kind, "profile.auth.kind");
	if (!isAuthKind(kind)) throw new TypeError("profile.auth.kind must be one of " + authKindsText());
	const rawPath = auth.identityPath;
	if (rawPath !== void 0 && rawPath !== null && typeof rawPath !== "string") throw new TypeError("profile.auth.identityPath must be a string");
	if (typeof rawPath === "string" && rawPath.trim() === "") throw new TypeError("profile.auth.identityPath must be a non-empty string");
	return typeof rawPath === "string" ? {
		kind,
		identityPath: rawPath
	} : { kind };
};
/** 白名单取值：请求体里没被列出的字段（含任何凭据字段）都不可能进入 profiles.json。 */
function parseProfileInput(input) {
	const body = requireRecord(input, "body");
	const raw = requireRecord(body.profile ?? body, "profile");
	rejectCredentialFields(raw);
	const id = raw.id === void 0 || raw.id === null ? randomUUID() : requireText(raw.id, "profile.id");
	const name = raw.name === void 0 || raw.name === null ? requireText(raw.host ?? id, "profile.name") : requireText(raw.name, "profile.name");
	if (nameTooLong(name)) throw new TypeError(nameLimitMessage("名称"));
	const kind = raw.kind === void 0 ? "ssh" : requireText(raw.kind, "profile.kind");
	if (!PROTOCOLS.has(kind)) throw new TypeError("profile.kind must be one of ssh|local|telnet|serial");
	return {
		profile: {
			id,
			name,
			kind,
			groupId: raw.groupId === void 0 || raw.groupId === null ? null : requireText(raw.groupId, "profile.groupId"),
			host: optionalText(raw, "host"),
			port: optionalPort(raw, "port"),
			user: optionalText(raw, "user"),
			keepaliveMs: optionalNumber(raw, "keepaliveMs"),
			connectTimeoutMs: optionalNumber(raw, "connectTimeoutMs"),
			tags: optionalStringArray(raw, "tags"),
			remember: optionalBoolean(raw, "remember"),
			pinned: optionalBoolean(raw, "pinned"),
			auth: optionalAuth(raw),
			proxyJump: optionalStringArray(raw, "proxyJump"),
			createdAt: 0,
			updatedAt: 0
		},
		groupPath: optionalStringArray(raw, "groupPath")
	};
}
/**
* 对外的档案视图：pinned 在存档里是**可选**的（旧存档没有这个字段），
* 对外一律给显式布尔，客户端不必自己兜底 undefined。
* 注意只改响应形状，不改落盘内容——旧 profiles.json 因此不会被整份改写。
*/
function profileView(profile) {
	return {
		...profile,
		pinned: profile.pinned === true
	};
}
function importedToStored(host, groupId) {
	return {
		id: "ssh-config:" + host.alias,
		name: host.alias,
		kind: "ssh",
		groupId,
		host: host.host ?? host.alias,
		port: host.port,
		user: host.user,
		proxyJump: host.proxyJump,
		createdAt: 0,
		updatedAt: 0
	};
}
/** 依赖是否可用：未注入或加载失败都返回可直接回给客户端的原因。 */
async function storeBlocker(deps, kind) {
	if (deps?.[kind] === void 0) return "uniterminal: " + kind + " store unavailable";
	try {
		await deps?.ready;
		return;
	} catch (error) {
		return "uniterminal: " + kind + " store unavailable (" + messageOf(error) + ")";
	}
}
const requestPath = (req) => (req.url ?? "").split("?")[0] ?? "";
/** 缺省模式就是 exec：AI 会话默认不该往用户的终端里打字。 */
function parseExecMode(value) {
	if (value === void 0 || value === null) return "exec";
	if (typeof value !== "string" || !EXEC_MODES.has(value)) throw new TypeError("mode must be 'exec' or 'shell'");
	return value === "shell" ? "shell" : "exec";
}
const optionalTimeoutMs = (value) => {
	if (value === void 0 || value === null) return void 0;
	if (typeof value !== "number" || !Number.isFinite(value) || value <= 0) throw new TypeError("timeoutMs must be a positive number");
	return value;
};
/** 从 /profiles/<id> 里取 id：去一位斜杠后再解码（id 可能含 ":"，如 ssh-config:192.0.2.25）。 */
function profileIdFrom(pathname) {
	const prefix = UNITERMINAL_ROUTES.profilesPrefix;
	if (!pathname.startsWith(prefix + "/")) return void 0;
	const raw = pathname.slice(prefix.length + 1);
	if (raw === "") return void 0;
	let id;
	try {
		id = decodeURIComponent(raw);
	} catch {
		return;
	}
	if (id === "" || id.includes("/")) return void 0;
	return id;
}
const defaultSshConfigPath = () => join(homedir(), ".ssh", "config");
function createRoutes(manager, deps) {
	const activeUploads = /* @__PURE__ */ new Map();
	const profiles = deps?.profiles;
	const knownHosts = deps?.knownHosts;
	const security = deps?.security;
	const registry = deps?.registry;
	const sftpSource = deps?.sftp;
	const uploadTimeoutMs = deps?.sftpUploadTimeoutMs ?? SFTP_UPLOAD_FINISH_TIMEOUT_MS;
	const tunnelManager = deps?.tunnels;
	const execSource = deps?.exec;
	const agentExecEnabled = (deps?.agentExec ?? "on") !== "off";
	const appearance = deps?.appearance;
	/**
	* M8-20 状态栏：sessionId → 上一份样本（参考 activeUploads 的写法）。
	* CPU 与网络都是累计计数器，差值只能在宿主侧算；按会话隔离，别的会话的差值不会串进来。
	*/
	const monitorPrev = /* @__PURE__ */ new Map();
	/** 诊断文案永不回显口令：命中即整体抹掉（put 抛出的错误消息里也可能拼着口令）。 */
	const scrub = (message, secret) => secret === "" ? message : message.split(secret).join("***");
	/** store 未注入或加载失败一律视为「没有存档档案」：口令路径不给任何特权，也不会误存。 */
	const storedProfile = async (id) => {
		if (profiles === void 0) return void 0;
		try {
			await deps?.ready;
		} catch {
			return;
		}
		return profiles.get(id);
	};
	/**
	* D10 口令解析：请求体给了就用请求体的；没给才查保险库。
	* profiles 未注入 = 这台宿主没启用持久化（旧的调用方式），此时不做强制，行为保持不变。
	*/
	const resolvePassword = async (profile) => {
		const supplied = typeof profile.password === "string" && profile.password !== "" ? profile.password : void 0;
		if (supplied !== void 0) return {
			ok: true,
			password: supplied
		};
		if (profiles === void 0) return {
			ok: true,
			password: void 0
		};
		await storedProfile(profile.id);
		if (security === void 0) return {
			ok: false,
			error: PASSWORD_REQUIRED
		};
		try {
			const saved = await security.get(CREDENTIAL_PREFIX + profile.id);
			if (saved === void 0 || saved === "") {
				if (security.degraded()) return {
					ok: false,
					error: KEYCHAIN_UNAVAILABLE
				};
				return {
					ok: false,
					error: PASSWORD_REQUIRED
				};
			}
			return {
				ok: true,
				password: saved
			};
		} catch (error) {
			if (error instanceof CredentialBackendUnavailableError) return {
				ok: false,
				error: KEYCHAIN_UNAVAILABLE
			};
			return {
				ok: false,
				error: PASSWORD_REQUIRED
			};
		}
	};
	/** 只在会话成功打开之后写库，remember 取存档里的真值；写失败绝不影响已经建立的会话。 */
	const rememberPassword = async (profile, password) => {
		if (security === void 0) return;
		if ((await storedProfile(profile.id))?.remember !== true) return;
		try {
			await security.put(CREDENTIAL_PREFIX + profile.id, password);
		} catch (error) {
			diag("credential.store-failed", {
				id: profile.id,
				error: scrub(messageOf(error), password).slice(0, 160)
			});
		}
	};
	/** 私钥口令（可选）：取不到只影响带口令的私钥，绝不把库状态拼进响应。 */
	const resolvePassphrase = async (id) => {
		if (security === void 0) return void 0;
		try {
			const saved = await security.get(KEY_PASSPHRASE_PREFIX + id);
			return saved === void 0 || saved === "" ? void 0 : saved;
		} catch {
			return;
		}
	};
	/**
	* 私钥材料（M2d-2）：请求里的路径 > 请求里直接给的私钥内容 > 存档里的路径 > 凭据库里的粘贴私钥。
	* 拿不到只是「这条方式不可用」：原因写进 notes，交给密码继续，绝不在这里把连接判死。
	*/
	const resolveKeyMaterial = async (profile, stored, notes) => {
		const requestPath = profile.auth?.identityPath ?? profile.identityPath;
		const identityPath = requestPath ?? stored?.auth?.identityPath;
		let privateKey;
		/** 路径方式：读不到只记原因，绝不在这里判死（可能还有密码、也可能还有存档路径）。 */
		const readIdentity = async (path) => {
			try {
				const text = await readFile(path, "utf8");
				if (text.trim() !== "") privateKey = text;
			} catch {
				privateKey = void 0;
			}
			if (privateKey === void 0) notes.key = identityNotReadable(path);
		};
		if (requestPath !== void 0) await readIdentity(requestPath);
		else if (typeof profile.privateKey === "string" && profile.privateKey !== "") privateKey = profile.privateKey;
		else if (identityPath !== void 0) await readIdentity(identityPath);
		else if (security !== void 0) try {
			const saved = await security.get(KEY_PREFIX + profile.id);
			if (saved !== void 0 && saved !== "") privateKey = saved;
			else notes.key = security.degraded() ? KEYCHAIN_UNAVAILABLE : NO_PRIVATE_KEY;
		} catch (error) {
			notes.key = error instanceof CredentialBackendUnavailableError ? KEYCHAIN_UNAVAILABLE : NO_PRIVATE_KEY;
		}
		else notes.key = NO_PRIVATE_KEY;
		if (privateKey === void 0) return {};
		const passphrase = profile.passphrase ?? await resolvePassphrase(profile.id);
		return passphrase === void 0 ? { privateKey } : {
			privateKey,
			passphrase
		};
	};
	/** 请求显式勾选的认证方式优先；没表态才用存档里的 kind（D10 口令 / M2b 私钥的旧口径）。 */
	const requestedMethods = (profile, stored) => {
		const kind = profile.auth?.kind ?? authKindOr(stored?.auth?.kind);
		return {
			password: kind !== "key",
			key: kind !== "password"
		};
	};
	/**
	* 认证解析（M2d-3）：请求里的 auth.kind 是用户的明确表态，必须被尊重——
	*  - 显式 key：只有私钥这一条路，读不到就 400 并给出退路，绝不静默改用密码；
	*  - 显式 both：两条路都交给传输层，私钥读不到就降级用密码并记一条 diag；
	*  - 显式 password：只走密码，即使存档里留着 key 配置也不碰；
	*  - 没表态（老数据、直接调 API）：保留防锁死兜底——私钥不可用但有密码就继续用密码，同样记 diag。
	*/
	const resolveAuth = async (profile) => {
		const stored = await storedProfile(profile.id);
		const explicit = profile.auth?.kind !== void 0;
		const methods = requestedMethods(profile, stored);
		const notes = {};
		const key = methods.key ? await resolveKeyMaterial(profile, stored, notes) : {};
		const secret = await resolvePassword(profile);
		let password = secret.ok ? secret.password : void 0;
		if (!secret.ok) notes.password = secret.error;
		const keyOk = key.privateKey !== void 0;
		if (!methods.password && keyOk) password = void 0;
		const keyOnlyRefusal = !methods.password && !keyOk && explicit;
		if (methods.key && !keyOk) diag("auth.key-unavailable", {
			id: profile.id,
			reason: (notes.key ?? NO_PRIVATE_KEY).slice(0, 160),
			fallback: keyOnlyRefusal || password === void 0 ? "none" : "password"
		});
		if (keyOnlyRefusal) {
			const reason = notes.key ?? NO_PRIVATE_KEY;
			return {
				ok: false,
				error: reason === KEYCHAIN_UNAVAILABLE ? reason : withKeyOnlyHint(reason)
			};
		}
		if (!keyOk && password === void 0 && (notes.key !== void 0 || !secret.ok)) return {
			ok: false,
			error: notes.key ?? notes.password ?? NO_PRIVATE_KEY
		};
		return {
			ok: true,
			password,
			privateKey: key.privateKey,
			passphrase: key.passphrase,
			notes
		};
	};
	/**
	* 传输层失败的用户文案：先看分类（M8-1），只有 auth 才拼 M2d-2 的合并文案
	* ——「私钥为什么没用上 / 密码为什么没用上」各一句，再附上传输层的原话；
	* 其余分类（超时/拒绝/解析/不可达/指纹）只给分类结论，用户才不会被引去查口令。
	*/
	const describeAuthFailure = (error, auth, classification) => {
		if (classification.code !== "auth") return classification.message;
		if (!auth.ok) return error;
		const keyNote = auth.privateKey !== void 0 ? "认证失败" : auth.notes.key;
		const passwordNote = auth.password !== void 0 ? "认证失败" : auth.notes.password;
		const parts = [];
		if (keyNote !== void 0) parts.push("私钥：" + keyNote);
		if (passwordNote !== void 0) parts.push("密码：" + passwordNote);
		return parts.length === 0 ? error : parts.join(" / ") + "：" + error;
	};
	const guard = async (res, kind) => {
		const blocker = await storeBlocker(deps, kind);
		if (blocker === void 0) return true;
		sendJson(res, 503, { error: blocker });
		return false;
	};
	/**
	* 测试连接（M2c-2）：按存档解析认证，直接走传输层建一条**临时**连接再立刻关掉。
	* 刻意不经过 SessionManager——不入 manager、不占 ring buffer、不注册升级路由。
	*/
	const testProfileConnection = async (req, res) => {
		if (!await guard(res, "profiles")) return;
		if (req.method !== "POST") {
			sendJson(res, 405, { error: "method not allowed" });
			return;
		}
		if (registry === void 0) {
			sendJson(res, 503, { error: "uniterminal: transport registry unavailable" });
			return;
		}
		let id;
		try {
			id = requireText(requireRecord(await readJson(req), "body").id, "id");
		} catch (error) {
			diag("profile.test-bad-request", { error: messageOf(error).slice(0, 160) });
			sendJson(res, 400, { error: messageOf(error) });
			return;
		}
		const stored = profiles?.get(id);
		if (stored === void 0) {
			diag("profile.test", {
				id,
				ok: false,
				reason: "unknown-profile"
			});
			sendJson(res, 404, { error: "uniterminal: unknown profile" });
			return;
		}
		const startedAt = Date.now();
		const elapsed = () => Date.now() - startedAt;
		const target = {
			id: stored.id,
			kind: stored.kind,
			host: stored.host,
			port: stored.port,
			user: stored.user,
			keepaliveMs: stored.keepaliveMs,
			connectTimeoutMs: stored.connectTimeoutMs,
			proxyChain: stored.proxyJump
		};
		const auth = await resolveAuth(target);
		if (!auth.ok) {
			const ms = elapsed();
			diag("profile.test", {
				id,
				kind: stored.kind,
				host: stored.host,
				port: stored.port,
				ok: false,
				ms,
				error: auth.error
			});
			sendJson(res, 200, {
				ok: false,
				error: auth.error,
				ms
			});
			return;
		}
		const resolved = { ...target };
		if (auth.password !== void 0) resolved.password = auth.password;
		if (auth.privateKey !== void 0) resolved.privateKey = auth.privateKey;
		if (auth.passphrase !== void 0) resolved.passphrase = auth.passphrase;
		const scrubFailure = (message) => scrub(scrub(scrub(message, auth.password ?? ""), auth.privateKey ?? ""), auth.passphrase ?? "");
		const timeoutMs = stored.connectTimeoutMs ?? TEST_CONNECT_TIMEOUT_MS;
		const controller = new AbortController();
		let timer;
		const timedOut = new Promise((_resolve, reject) => {
			timer = setTimeout(() => {
				controller.abort();
				reject(/* @__PURE__ */ new Error("uniterminal: connection timed out after " + timeoutMs + " ms"));
			}, timeoutMs);
		});
		try {
			const opening = registry.require(stored.kind).open(resolved, controller.signal);
			opening.catch(() => void 0);
			const handle = await Promise.race([opening, timedOut]);
			try {
				await handle.close();
			} catch {}
			const ms = elapsed();
			diag("profile.test", {
				id,
				kind: stored.kind,
				host: stored.host,
				port: stored.port,
				ok: true,
				ms
			});
			sendJson(res, 200, {
				ok: true,
				ms
			});
		} catch (error) {
			const classification = classifyTransportError(error);
			const detail = scrubFailure(classification.message);
			const ms = elapsed();
			diag("profile.test", {
				id,
				kind: stored.kind,
				host: stored.host,
				port: stored.port,
				ok: false,
				ms,
				code: classification.code,
				error: detail.slice(0, 160)
			});
			sendJson(res, 200, {
				ok: false,
				error: detail,
				ms,
				code: classification.code
			});
		} finally {
			if (timer !== void 0) clearTimeout(timer);
		}
	};
	/**
	* 主机巡检（客户端抽屉展示）：按存档解析认证 → 开一条**临时**连接跑一条只读命令 → 立刻关掉。
	*
	* 与 /profiles/test 走同一条路（registry 直连，刻意不经 SessionManager）：
	* 不入 manager、不占 ring buffer、不注册升级路由，因此**绝不会出现在会话列表里**，
	* 也不会被当成"这个主机已经连上了"。
	*
	* 契约：成功 200 { ok:true, at, ...指标 }；取数失败 200 { ok:false, error, at }。
	* 连不上、超时、输出解析不出来都只是"这次巡检没结论"，绝不 500（见 host-inspect.ts）。
	*/
	const inspectProfileHost = async (req, res) => {
		if (!await guard(res, "profiles")) return;
		if (req.method !== "POST") {
			sendJson(res, 405, { error: "method not allowed" });
			return;
		}
		if (registry === void 0) {
			sendJson(res, 503, { error: "uniterminal: transport registry unavailable" });
			return;
		}
		let id;
		try {
			id = requireText(requireRecord(await readJson(req), "body").id, "id");
		} catch (error) {
			diag("profile.inspect-bad-request", { error: messageOf(error).slice(0, 160) });
			sendJson(res, 400, { error: messageOf(error) });
			return;
		}
		const stored = profiles?.get(id);
		if (stored === void 0) {
			diag("profile.inspect", {
				id,
				ok: false,
				reason: "unknown-profile"
			});
			sendJson(res, 404, { error: "uniterminal: unknown profile" });
			return;
		}
		const startedAt = Date.now();
		const timeoutMs = deps?.inspectTimeoutMs ?? 8e3;
		const deadline = startedAt + timeoutMs;
		/**
		* 连接与取数共享同一个总时限：巡检最多只花 timeoutMs，
		* 到点先 abort（让传输层自己收尾），再让等的一方立刻拿到定时错误。
		*/
		const beforeDeadline = (work, onExpire) => {
			let timer;
			const expired = new Promise((_resolve, reject) => {
				timer = setTimeout(() => {
					onExpire();
					reject(new InspectTimeoutError(timeoutMs));
				}, Math.max(1, deadline - Date.now()));
			});
			return Promise.race([work, expired]).finally(() => {
				if (timer !== void 0) clearTimeout(timer);
			});
		};
		const reply = (body) => {
			diag("profile.inspect", {
				id,
				kind: stored.kind,
				host: stored.host,
				port: stored.port,
				ok: body.ok,
				ms: Date.now() - startedAt,
				...body.ok ? {} : { error: body.error.slice(0, 160) }
			});
			sendJson(res, 200, body);
		};
		const failed = (error) => reply({
			ok: false,
			error,
			at: Date.now()
		});
		const target = {
			id: stored.id,
			kind: stored.kind,
			host: stored.host,
			port: stored.port,
			user: stored.user,
			keepaliveMs: stored.keepaliveMs,
			connectTimeoutMs: stored.connectTimeoutMs,
			proxyChain: stored.proxyJump
		};
		const auth = await resolveAuth(target);
		if (!auth.ok) {
			failed(auth.error);
			return;
		}
		const resolved = { ...target };
		if (auth.password !== void 0) resolved.password = auth.password;
		if (auth.privateKey !== void 0) resolved.privateKey = auth.privateKey;
		if (auth.passphrase !== void 0) resolved.passphrase = auth.passphrase;
		const scrubFailure = (message) => scrub(scrub(scrub(message, auth.password ?? ""), auth.privateKey ?? ""), auth.passphrase ?? "");
		const controller = new AbortController();
		let handle;
		/** 超时先到（这次 open 已被放弃）：晚一步连上的那条连接要由下面的 then 收掉。 */
		let abandoned = false;
		try {
			const opening = registry.require(stored.kind).open(resolved, controller.signal);
			opening.then((late) => {
				if (abandoned) late.close().catch(() => void 0);
			}, () => void 0);
			handle = await beforeDeadline(opening, () => {
				abandoned = true;
				controller.abort();
			});
			if (handle.exec === void 0) {
				failed("uniterminal: 该连接协议不支持巡检（没有 exec 通道）");
				return;
			}
			const running = handle.exec(INSPECT_COMMAND, { timeoutMs: Math.max(1, deadline - Date.now()) });
			running.catch(() => void 0);
			const outcome = await beforeDeadline(running, () => controller.abort());
			if (outcome.timedOut) throw new InspectTimeoutError(timeoutMs);
			if (outcome.code !== 0 && outcome.stdout.trim() === "") {
				failed("uniterminal: 巡检命令执行失败（exit " + String(outcome.code) + "）");
				return;
			}
			reply({
				ok: true,
				at: Date.now(),
				...parseHostInspect(outcome.stdout)
			});
		} catch (error) {
			failed(error instanceof InspectTimeoutError ? error.message : scrubFailure(classifyTransportError(error).message));
		} finally {
			if (handle !== void 0) try {
				await handle.close();
			} catch {}
		}
	};
	const listProfiles = async (req, res) => {
		if (!await guard(res, "profiles")) return;
		if (req.method !== "GET") {
			sendJson(res, 405, { error: "method not allowed" });
			return;
		}
		sendJson(res, 200, {
			profiles: (profiles?.list() ?? []).map(profileView),
			groups: profiles?.listGroups() ?? []
		});
	};
	/**
	* M2d-2：绝不让「空私钥配置」落库——kind 为 key 却没有路径、凭据库里也没有 key:<id> 时，
	* 整条 auth 都不写（回落到密码），并回一条 warning 让界面说清楚为什么没保存。
	*/
	const persistableAuth = async (profile) => {
		const authKind = profile.auth?.kind;
		if (authKind !== "key" && authKind !== "both" || profile.auth?.identityPath !== void 0) return profile;
		let hasKey = false;
		if (security !== void 0) try {
			const saved = await security.get(KEY_PREFIX + profile.id);
			hasKey = saved !== void 0 && saved !== "";
		} catch {
			hasKey = false;
		}
		return hasKey ? profile : {
			...profile,
			auth: void 0
		};
	};
	const upsertProfile = async (req, res) => {
		if (!await guard(res, "profiles")) return;
		if (req.method !== "POST") {
			sendJson(res, 405, { error: "method not allowed" });
			return;
		}
		let parsed;
		try {
			parsed = await groupFromPath(parseProfileInput(await readJson(req)));
		} catch (error) {
			diag("profile.bad-request", { error: messageOf(error).slice(0, 160) });
			sendJson(res, 400, { error: messageOf(error) });
			return;
		}
		const profile = await persistableAuth(parsed);
		const authDropped = parsed.auth !== void 0 && profile.auth === void 0;
		await profiles?.upsert(profile);
		if (authDropped) diag("profile.auth-dropped", { id: profile.id });
		diag("profile.upserted", {
			id: profile.id,
			kind: profile.kind,
			host: profile.host,
			port: profile.port
		});
		const saved = profileView(profiles?.get(profile.id) ?? profile);
		sendJson(res, 201, authDropped ? {
			profile: saved,
			warning: KEY_AUTH_UNCONFIGURED
		} : { profile: saved });
	};
	const importProfiles = async (req, res) => {
		if (!await guard(res, "profiles")) return;
		let dryRun = false;
		try {
			dryRun = requireRecord(await readJson(req), "body").dryRun === true;
		} catch {
			dryRun = false;
		}
		const configPath = deps?.sshConfigPath ?? defaultSshConfigPath();
		let text = "";
		let missing = false;
		try {
			text = await readFile(configPath, "utf8");
		} catch (error) {
			if (!isMissingFile$1(error)) throw error;
			missing = true;
		}
		const result = parseSshConfig(text);
		if (dryRun) {
			diag("profile.import-preview", {
				path: configPath,
				found: result.hosts.length,
				skipped: result.skipped
			});
			sendJson(res, 200, {
				preview: true,
				found: result.hosts.length,
				skipped: result.skipped,
				path: configPath,
				missing,
				hosts: result.hosts.map((host) => host.alias)
			});
			return;
		}
		const importedGroup = profiles === void 0 ? void 0 : await profiles.ensureGroup([IMPORTED_GROUP]);
		for (const host of result.hosts) {
			const fresh = importedToStored(host, importedGroup?.id ?? null);
			const existing = profiles?.get(fresh.id);
			await profiles?.upsert(existing === void 0 ? fresh : {
				...fresh,
				remember: existing.remember,
				groupId: existing.groupId ?? fresh.groupId,
				createdAt: existing.createdAt
			});
		}
		diag("profile.imported", {
			path: configPath,
			imported: result.hosts.length,
			skipped: result.skipped.length,
			missing
		});
		sendJson(res, 200, {
			imported: result.hosts.length,
			skipped: result.skipped,
			directives: result.directives,
			path: configPath
		});
	};
	const removeProfile = async (req, res) => {
		if (!await guard(res, "profiles")) return;
		if (req.method !== "DELETE") {
			sendJson(res, 405, { error: "method not allowed" });
			return;
		}
		const id = profileIdFrom(requestPath(req));
		if (id === void 0) {
			sendJson(res, 404, { error: "uniterminal: profile id missing or malformed" });
			return;
		}
		const removed = profiles?.get(id) !== void 0;
		await profiles?.remove(id);
		diag("profile.removed", {
			id,
			removed
		});
		sendJson(res, 200, {
			id,
			removed
		});
	};
	/** 客户端旧契约：groupPath 路径 → 分组 id（不存在就建整条链）。空路径 = 根层。 */
	const groupFromPath = async (input) => {
		const path = input.groupPath;
		if (path === void 0) return input.profile;
		if (path.length === 0) return {
			...input.profile,
			groupId: null
		};
		const group = await profiles?.ensureGroup(path);
		return {
			...input.profile,
			groupId: group?.id ?? null
		};
	};
	/** 分组端点的公共寻址：group id 优先，其次路径（客户端旧契约）。 */
	const groupOf = (body) => {
		const groupId = body.groupId;
		if (typeof groupId === "string" && groupId !== "") return profiles?.groupById(groupId);
		const path = body.path;
		if (path === void 0) throw new TypeError("body must carry 'path' or 'groupId'");
		return profiles?.groupByPath(normalizeFolderPath(path));
	};
	/** M10-A：客户端要的是 {id, name, parentId, color}，不是拼出来的路径。 */
	const listGroups = async (req, res) => {
		if (!await guard(res, "profiles")) return;
		if (req.method !== "GET") {
			sendJson(res, 405, { error: "method not allowed" });
			return;
		}
		sendJson(res, 200, { groups: profiles?.listGroups() ?? [] });
	};
	/**
	* M10-A：颜色写进 group.color。appearance.groupColors 从此只作为迁移来源，
	* 这张表不再被写——改名也就不必再搬颜色键（M9-22 的那段迁移代码随之消失）。
	*/
	const saveGroupColor = async (req, res) => {
		if (!await guard(res, "profiles")) return;
		if (req.method !== "POST") {
			sendJson(res, 405, { error: "method not allowed" });
			return;
		}
		let group;
		let color;
		try {
			const body = requireRecord(await readJson(req), "body");
			color = body.color === void 0 || body.color === null ? null : requireGroupColor(body.color);
			group = groupOf(body);
		} catch (error) {
			diag("group.color-bad-request", { error: messageOf(error).slice(0, 160) });
			sendJson(res, 400, { error: messageOf(error) });
			return;
		}
		if (group === void 0) {
			sendJson(res, 404, { error: "uniterminal: group not found" });
			return;
		}
		const saved = await profiles?.setGroupColor(group.id, color);
		diag("group.color-saved", {
			id: group.id,
			color
		});
		sendJson(res, 200, { group: saved ?? group });
	};
	const addFolder = async (req, res) => {
		if (!await guard(res, "profiles")) return;
		if (req.method !== "POST") {
			sendJson(res, 405, { error: "method not allowed" });
			return;
		}
		let path;
		try {
			const body = requireRecord(await readJson(req), "body");
			path = normalizeFolderPath(body.path);
		} catch (error) {
			diag("folder.bad-request", { error: messageOf(error).slice(0, 160) });
			sendJson(res, 400, { error: messageOf(error) });
			return;
		}
		const group = await profiles?.ensureGroup(path);
		diag("folder.added", {
			path,
			id: group?.id
		});
		sendJson(res, 201, {
			path,
			group: group ?? null
		});
	};
	const deleteFolder = async (req, res) => {
		if (!await guard(res, "profiles")) return;
		if (req.method !== "POST") {
			sendJson(res, 405, { error: "method not allowed" });
			return;
		}
		let path;
		try {
			const body = requireRecord(await readJson(req), "body");
			path = normalizeFolderPath(body.path);
		} catch (error) {
			diag("folder.bad-request", { error: messageOf(error).slice(0, 160) });
			sendJson(res, 400, { error: messageOf(error) });
			return;
		}
		const removed = await profiles?.removeFolder(path) ?? false;
		diag("folder.removed", {
			path,
			removed
		});
		sendJson(res, 200, {
			path,
			removed
		});
	};
	/**
	* M9-22 的分组改名，M10-A 起内里只改一个字段：主机按 id 引用分组，
	* 子分组与其中的主机因此跟着组走——**没有一台主机会被重写**。
	* 路径参数保留以兼容客户端；名字与删除端点同款：先 loopback，再校验。
	*/
	const renameFolder = async (req, res) => {
		if (!await guard(res, "profiles")) return;
		if (req.method !== "POST") {
			sendJson(res, 405, { error: "method not allowed" });
			return;
		}
		let path;
		let name;
		try {
			const body = requireRecord(await readJson(req), "body");
			path = normalizeFolderPath(body.path);
			if (typeof body.name !== "string") throw new TypeError("name must be a string");
			name = body.name.trim();
			if (name === "") throw new TypeError("name must be a non-empty string");
			if (name.includes("/")) throw new TypeError("name must not contain '/'");
			if (nameTooLong(name)) throw new TypeError(nameLimitMessage("分组名"));
		} catch (error) {
			diag("folder.rename-bad-request", { error: messageOf(error).slice(0, 160) });
			sendJson(res, 400, { error: messageOf(error) });
			return;
		}
		const group = profiles?.groupByPath(path);
		const renamed = group === void 0 ? false : await profiles?.renameGroup(group.id, name) ?? false;
		diag("folder.renamed", {
			path,
			name,
			id: group?.id,
			renamed
		});
		if (!renamed || group === void 0) {
			sendJson(res, 200, { renamed: 0 });
			return;
		}
		sendJson(res, 200, {
			renamed: 1,
			group: profiles?.groupById(group.id) ?? group
		});
	};
	const trustHost = async (req, res) => {
		if (!await guard(res, "knownHosts")) return;
		if (req.method !== "POST") {
			sendJson(res, 405, { error: "method not allowed" });
			return;
		}
		let host;
		let port;
		let fingerprint;
		try {
			const body = requireRecord(await readJson(req), "body");
			host = requireText(body.host, "host");
			if (/\s/.test(host)) throw new TypeError("host must not contain whitespace");
			const rawPort = body.port;
			if (rawPort === void 0 || rawPort === null) port = 22;
			else if (typeof rawPort === "number" && Number.isInteger(rawPort) && rawPort >= 1 && rawPort <= 65535) port = rawPort;
			else throw new TypeError("port must be an integer between 1 and 65535");
			fingerprint = requireText(body.fingerprint, "fingerprint");
			if (/\s/.test(fingerprint) || fingerprint.length > 512) throw new TypeError("fingerprint is malformed");
		} catch (error) {
			diag("host.trust-bad-request", { error: messageOf(error).slice(0, 160) });
			sendJson(res, 400, { error: messageOf(error) });
			return;
		}
		if (knownHosts?.check(host, port, fingerprint) === "mismatch") {
			diag("host.trust-refused", {
				host,
				port
			});
			sendJson(res, 409, { error: "uniterminal: host key changed for " + host + ":" + port });
			return;
		}
		await knownHosts?.trust(host, port, fingerprint);
		diag("host.trusted", {
			host,
			port
		});
		sendJson(res, 200, {
			host,
			port,
			fingerprint
		});
	};
	/**
	* 关闭会话：未知名与已关闭会话一律 closed:false（幂等，不报错），
	* 只有真的从 list 里摘掉一个活会话才算 closed:true。
	*/
	const closeSession = async (req, res) => {
		if (req.method !== "POST") {
			sendJson(res, 405, { error: "method not allowed" });
			return;
		}
		let id;
		try {
			const body = requireRecord(await readJson(req), "body");
			if (typeof body.id !== "string") throw new TypeError("id must be a string");
			id = body.id;
		} catch (error) {
			diag("session.close-bad-request", { error: messageOf(error).slice(0, 160) });
			sendJson(res, 400, { error: messageOf(error) });
			return;
		}
		const closed = manager.list().some((session) => session.id === id);
		if (closed) {
			await manager.close(id);
			diag("session.closed", { id });
		}
		sendJson(res, 200, {
			id,
			closed
		});
	};
	/** 状态查询只读内存，恒 200：mode 恒为 "plain"，legacy 说明本机是否还留着已停用的旧版文件。 */
	const readSecurity = async (req, res) => {
		if (!await guard(res, "security")) return;
		if (req.method !== "GET") {
			sendJson(res, 405, { error: "method not allowed" });
			return;
		}
		sendJson(res, 200, security?.state() ?? {
			mode: "plain",
			legacy: false,
			storage: "file",
			storageLabel: "这台机器没有可用的系统密码箱，密码明文保存在本机凭据文件（仅当前账户可读）",
			degraded: false
		});
	};
	/**
	* 清理旧版凭据：删掉已停用的旧档文件，把本机登记回唯一的那一档。破坏性动作，body 必须是 { confirm: true }。
	* store 侧幂等：没有旧档时它自己直接返回，不会误清用户已经记住的密码。
	*/
	const clearSecurityLegacy = async (req, res) => {
		if (!await guard(res, "security")) return;
		if (req.method !== "POST") {
			sendJson(res, 405, { error: "method not allowed" });
			return;
		}
		try {
			if (requireRecord(await readJson(req), "body").confirm !== true) throw new TypeError("confirm must be true: this drops every saved password");
		} catch (error) {
			diag("security.clear-legacy-bad-request", { error: messageOf(error).slice(0, 160) });
			sendJson(res, 400, { error: messageOf(error) });
			return;
		}
		try {
			await security?.clearLegacy();
		} catch (error) {
			sendSecurityFailure(res, error);
			return;
		}
		diag("security.legacy-cleared", {});
		sendJson(res, 200, security?.state() ?? {
			mode: "plain",
			legacy: false,
			storage: "file",
			storageLabel: "这台机器没有可用的系统密码箱，密码明文保存在本机凭据文件（仅当前账户可读）",
			degraded: false
		});
	};
	/** 只回 ref 名字（profile:<id>），密钥一个字节都不出现在响应里；还没记住任何密码时就是空列表。 */
	const readSecurityRefs = async (req, res) => {
		if (!await guard(res, "security")) return;
		if (req.method !== "GET") {
			sendJson(res, 405, { error: "method not allowed" });
			return;
		}
		let refs;
		try {
			refs = await security?.listRefs() ?? [];
		} catch (error) {
			sendSecurityFailure(res, error);
			return;
		}
		diag("security.refs", { count: refs.length });
		sendJson(res, 200, { refs });
	};
	/**
	* 粘贴方式写入私钥：内容只进凭据库，响应体恒为 { ok: true }。
	* JSON 解析错误一律换成正文字案——V8 的解析错误会带上请求体片段，那里面就有私钥。
	*/
	const saveProfileKey = async (req, res) => {
		if (!await guard(res, "security")) return;
		if (req.method !== "POST") {
			sendJson(res, 405, { error: "method not allowed" });
			return;
		}
		let raw;
		try {
			raw = await readJson(req);
		} catch {
			diag("profile.key-bad-request", { error: INVALID_JSON });
			sendJson(res, 400, { error: INVALID_JSON });
			return;
		}
		let profileId;
		let privateKey;
		let passphrase;
		try {
			const body = requireRecord(raw, "body");
			profileId = requireText(body.profileId, "profileId");
			privateKey = requireText(body.privateKey, "privateKey");
			const rawPassphrase = body.passphrase;
			if (rawPassphrase !== void 0 && rawPassphrase !== null && typeof rawPassphrase !== "string") throw new TypeError("passphrase must be a string");
			passphrase = typeof rawPassphrase === "string" && rawPassphrase !== "" ? rawPassphrase : void 0;
		} catch (error) {
			diag("profile.key-bad-request", { error: messageOf(error).slice(0, 160) });
			sendJson(res, 400, { error: messageOf(error) });
			return;
		}
		try {
			await security?.put(KEY_PREFIX + profileId, privateKey);
			if (passphrase === void 0) await security?.remove(KEY_PASSPHRASE_PREFIX + profileId);
			else await security?.put(KEY_PASSPHRASE_PREFIX + profileId, passphrase);
		} catch (error) {
			sendSecurityFailure(res, error);
			return;
		}
		diag("profile.key-stored", {
			id: profileId,
			hasPassphrase: passphrase !== void 0
		});
		sendJson(res, 200, { ok: true });
	};
	/** 删除两条 ref，返回真的删掉了几个；重复调用幂等（removed: 0）。 */
	/**
	* 取消"记住密码"时调用：只删这条主机的口令（profile:<id>），
	* **不碰** key:<id> 与 key-passphrase:<id> —— 用户只是不想再记口令，不是要废掉私钥。
	*/
	const forgetProfilePassword = async (req, res) => {
		if (req.method !== "POST") {
			sendJson(res, 405, { error: "method not allowed" });
			return;
		}
		let profileId;
		try {
			profileId = requireText(requireRecord(await readJson(req), "body").profileId, "profileId");
		} catch (error) {
			diag("profile.forget-bad-request", { error: messageOf(error).slice(0, 160) });
			sendJson(res, 400, { error: messageOf(error) });
			return;
		}
		const ref = CREDENTIAL_PREFIX + profileId;
		let removed = 0;
		try {
			if ((await security?.listRefs() ?? []).includes(ref)) {
				await security?.remove(ref);
				removed = 1;
			}
		} catch (error) {
			sendSecurityFailure(res, error);
			return;
		}
		diag("profile.password-forgotten", {
			id: profileId,
			removed
		});
		sendJson(res, 200, {
			ok: true,
			removed
		});
	};
	/**
	* 显式保存口令：表单里勾了「记住密码」并点「保存配置」时调用。
	*
	* 与 `rememberPassword()` 的分工是时机：那条只在会话成功建立之后写库（口令已验证可用），
	* 这条是用户明确要求"现在就存"。两条写同一个 ref，后写覆盖先写。
	*
	* 口令只进凭据库：响应里不回显，诊断只记 id。
	*/
	const rememberProfilePassword = async (req, res) => {
		if (!await guard(res, "security")) return;
		if (req.method !== "POST") {
			sendJson(res, 405, { error: "method not allowed" });
			return;
		}
		let profileId;
		let password;
		try {
			const body = requireRecord(await readJson(req), "body");
			profileId = requireText(body.profileId, "profileId");
			password = requireText(body.password, "password");
		} catch (error) {
			diag("profile.remember-bad-request", { error: messageOf(error).slice(0, 160) });
			sendJson(res, 400, { error: messageOf(error) });
			return;
		}
		try {
			await security?.put(CREDENTIAL_PREFIX + profileId, password);
		} catch (error) {
			sendSecurityFailure(res, error);
			return;
		}
		diag("profile.password-remembered", { id: profileId });
		sendJson(res, 200, { ok: true });
	};
	/**
	* 用户点密码框「显示」时，把已记住的口令读回连接表单。
	*
	* 只有用户明确点击「显示」才会触发；平时界面只看得到「已记住」这个标记。
	* 日志只记 profile id，绝不记响应内容。
	*/
	const revealProfilePassword = async (req, res) => {
		if (!await guard(res, "security")) return;
		if (req.method !== "POST") {
			sendJson(res, 405, { error: "method not allowed" });
			return;
		}
		let profileId;
		try {
			profileId = requireText(requireRecord(await readJson(req), "body").profileId, "profileId");
		} catch (error) {
			diag("profile.reveal-bad-request", { error: messageOf(error).slice(0, 160) });
			sendJson(res, 400, { error: messageOf(error) });
			return;
		}
		let password;
		try {
			password = await security?.get(CREDENTIAL_PREFIX + profileId);
		} catch (error) {
			sendSecurityFailure(res, error);
			return;
		}
		if (password === void 0 || password === "") {
			diag("profile.password-reveal", {
				id: profileId,
				found: false
			});
			sendJson(res, 404, { error: "uniterminal: no saved password for this profile" });
			return;
		}
		diag("profile.password-revealed", { id: profileId });
		sendJson(res, 200, {
			ok: true,
			password
		});
	};
	const deleteProfileKey = async (req, res) => {
		if (!await guard(res, "security")) return;
		if (req.method !== "POST") {
			sendJson(res, 405, { error: "method not allowed" });
			return;
		}
		let raw;
		try {
			raw = await readJson(req);
		} catch {
			diag("profile.key-delete-bad-request", { error: INVALID_JSON });
			sendJson(res, 400, { error: INVALID_JSON });
			return;
		}
		let profileId;
		try {
			profileId = requireText(requireRecord(raw, "body").profileId, "profileId");
		} catch (error) {
			diag("profile.key-delete-bad-request", { error: messageOf(error).slice(0, 160) });
			sendJson(res, 400, { error: messageOf(error) });
			return;
		}
		const refs = [KEY_PREFIX + profileId, KEY_PASSPHRASE_PREFIX + profileId];
		let removed;
		try {
			const existing = new Set(await security?.listRefs() ?? []);
			for (const ref of refs) await security?.remove(ref);
			removed = refs.filter((ref) => existing.has(ref)).length;
		} catch (error) {
			sendSecurityFailure(res, error);
			return;
		}
		diag("profile.key-deleted", {
			id: profileId,
			removed
		});
		sendJson(res, 200, {
			ok: true,
			removed
		});
	};
	/**
	* M3-1：SFTP 通道源未注入时三个端点一律 503。打开失败按 reason 映射状态码：
	* 未知会话 404、不支持 SFTP 400、其余（含 ssh2 原文）500。拿到的只有通道能力。
	*/
	const openSftpChannel = async (sessionId, res) => {
		if (sftpSource === void 0) {
			sendJson(res, 503, { error: "uniterminal: sftp session source unavailable" });
			return;
		}
		try {
			return await sftpSource(sessionId);
		} catch (error) {
			const failure = error instanceof SftpChannelError ? error.reason : "open-failed";
			const status = failure === "unknown-session" ? 404 : failure === "unsupported" ? 400 : 500;
			diag("sftp.channel-failed", {
				sessionId,
				reason: failure,
				status,
				error: messageOf(error).slice(0, 160)
			});
			sendJson(res, status, { error: messageOf(error) });
			return;
		}
	};
	/** 流式端点用 query 传 sessionId/path：请求体整个留给文件内容。 */
	const sftpTargetOf = (req) => {
		const url = new URL(req.url ?? "", "http://127.0.0.1");
		return {
			sessionId: requireText(url.searchParams.get("sessionId") ?? void 0, "sessionId"),
			path: requireAbsolutePath(url.searchParams.get("path") ?? void 0)
		};
	};
	/**
	* M8-14：报告当前上传进度。
	* Chromium 在部分环境下**不派发 xhr.upload.onprogress**（实测：宿主已收 1.4 GB，
	* 界面仍显示 0 B），因此进度以宿主收到的字节为准，客户端定时来问。
	*/
	const sftpUploadProgress = async (req, res) => {
		if (req.method !== "GET") {
			sendJson(res, 405, { error: "method not allowed" });
			return;
		}
		let sessionId;
		try {
			sessionId = requireText(new URL(req.url ?? "", "http://127.0.0.1").searchParams.get("sessionId") ?? void 0, "sessionId");
		} catch (error) {
			sendJson(res, 400, { error: messageOf(error) });
			return;
		}
		const active = activeUploads.get(sessionId);
		sendJson(res, 200, active === void 0 ? {} : {
			path: active.path,
			receivedBytes: active.receivedBytes
		});
	};
	/** 七个文件操作共用这一条路由：{ sessionId, op, ... }。 */
	const sftpOp = async (req, res) => {
		if (req.method !== "POST") {
			sendJson(res, 405, { error: "method not allowed" });
			return;
		}
		let body;
		let sessionId;
		let op;
		try {
			body = requireRecord(await readJson(req), "body");
			sessionId = requireText(body.sessionId, "sessionId");
			op = requireText(body.op, "op");
		} catch (error) {
			diag("sftp.bad-request", { error: messageOf(error).slice(0, 160) });
			sendJson(res, 400, { error: messageOf(error) });
			return;
		}
		if (!isSftpOp(op)) {
			diag("sftp.bad-request", { op: op.slice(0, 32) });
			sendJson(res, 400, { error: "uniterminal: unknown sftp op: " + op });
			return;
		}
		const channel = await openSftpChannel(sessionId, res);
		if (channel === void 0) return;
		try {
			const result = await runSftpOp(channel, op, body);
			diag("sftp.op", {
				sessionId,
				op
			});
			sendJson(res, 200, {
				op,
				...result
			});
		} catch (error) {
			const status = error instanceof SftpRequestError ? 400 : 500;
			diag("sftp.op-failed", {
				sessionId,
				op,
				status,
				error: messageOf(error).slice(0, 160)
			});
			sendJson(res, status, { error: messageOf(error) });
		}
	};
	/**
	* 下载：createReadStream 直接 pipe 进响应。
	* 内容一个字节都不经过本进程的缓冲——按块转发，不拼字符串、不 base64。
	*/
	const sftpDownload = async (req, res) => {
		if (req.method !== "GET") {
			sendJson(res, 405, { error: "method not allowed" });
			return;
		}
		let target;
		try {
			target = sftpTargetOf(req);
		} catch (error) {
			diag("sftp.download-bad-request", { error: messageOf(error).slice(0, 160) });
			sendJson(res, 400, { error: messageOf(error) });
			return;
		}
		const channel = await openSftpChannel(target.sessionId, res);
		if (channel === void 0) return;
		let totalBytes;
		try {
			totalBytes = (await channel.stat(target.path)).size;
		} catch {}
		let stream;
		try {
			stream = channel.createReadStream(target.path);
		} catch (error) {
			diag("sftp.download-failed", {
				sessionId: target.sessionId,
				path: target.path,
				error: messageOf(error).slice(0, 160)
			});
			sendJson(res, 500, { error: messageOf(error) });
			return;
		}
		await new Promise((resolve) => {
			let started = false;
			let settled = false;
			const start = () => {
				if (started) return;
				started = true;
				const headers = { "content-type": "application/octet-stream" };
				if (totalBytes !== void 0) headers["content-length"] = String(totalBytes);
				headers["content-disposition"] = "attachment; filename*=UTF-8''" + encodeURIComponent(basename(target.path));
				res.writeHead(200, headers);
			};
			stream.on("data", (chunk) => {
				if (settled) return;
				start();
				res.write(chunk);
			});
			stream.on("end", () => {
				if (settled) return;
				start();
				settled = true;
				res.end();
				resolve();
			});
			stream.on("error", (error) => {
				if (settled) return;
				settled = true;
				if (started) res.end();
				else sendJson(res, 500, { error: messageOf(error) });
				diag("sftp.download-failed", {
					sessionId: target.sessionId,
					path: target.path,
					error: messageOf(error).slice(0, 160)
				});
				resolve();
			});
			stream.on("close", () => {
				if (settled) return;
				settled = true;
				const reason = "uniterminal: sftp download stream closed before it ended";
				if (started) res.end();
				else sendJson(res, 500, { error: reason });
				diag("sftp.download-failed", {
					sessionId: target.sessionId,
					path: target.path,
					error: reason
				});
				resolve();
			});
		});
	};
	/**
	* 上传：把请求体按块写进 sftp 的 writable。
	* 同样是流对流的转发；只有背压时才等一下 drain，不做整体缓存。
	* M3-6：请求体还没收完客户端就断开（aborted/close）＝上传被取消：销毁 sftp 写流、
	* 记一条只含 sessionId 与 path 的 sftp.upload-aborted，并且让等在那里的 drain 立刻返回，
	* 既不挂 fd 也不留悬挂的等待。响应已经发出去时只收尾。
	* M3-8：写入是原子的——数据先进同目录的临时文件，写成功后换名到目标；
	* 中断或失败则 unlink 临时文件，因此「取消」等于远端没有这个文件，
	* 也不会把同名旧文件覆盖成半截。
	* M3-9：提交走 renameOverwrite——普通 rename 在目标已存在时必然失败，
	* 覆盖上传必须用 posix-rename 扩展（不支持时才退化到 unlink + rename）。
	*/
	const sftpUpload = async (req, res) => {
		if (req.method !== "POST") {
			sendJson(res, 405, { error: "method not allowed" });
			return;
		}
		let target;
		try {
			target = sftpTargetOf(req);
		} catch (error) {
			diag("sftp.upload-bad-request", { error: messageOf(error).slice(0, 160) });
			sendJson(res, 400, { error: messageOf(error) });
			return;
		}
		const channel = await openSftpChannel(target.sessionId, res);
		if (channel === void 0) return;
		if (!(new URL(req.url ?? "", "http://127.0.0.1").searchParams.get("overwrite") === "true")) {
			let existingSize;
			try {
				existingSize = (await channel.stat(target.path)).size;
			} catch {}
			if (existingSize !== void 0) {
				diag("sftp.upload-exists-refused", {
					sessionId: target.sessionId,
					path: target.path
				});
				sendJson(res, 409, {
					error: "uniterminal: target already exists",
					code: "exists",
					path: target.path,
					size: existingSize
				});
				return;
			}
		}
		const tempPath = target.path + ".uniterminal-part-" + randomBytes(6).toString("hex");
		/** 清掉临时文件：清理失败只记 diag，绝不改写调用处已经确定的语义（尤其不覆盖 abort）。 */
		const discardTemp = async () => {
			try {
				await channel.unlink(tempPath);
				diag("sftp.upload-cleaned", {
					sessionId: target.sessionId,
					path: tempPath
				});
			} catch (error) {
				diag("sftp.upload-cleanup-failed", {
					sessionId: target.sessionId,
					path: tempPath,
					error: messageOf(error).slice(0, 160)
				});
			}
		};
		let sink;
		try {
			sink = channel.createWriteStream(tempPath);
		} catch (error) {
			diag("sftp.upload-failed", {
				sessionId: target.sessionId,
				path: target.path,
				error: messageOf(error).slice(0, 160)
			});
			sendJson(res, 500, { error: messageOf(error) });
			return;
		}
		const finished = new Promise((resolve, reject) => {
			let settled = false;
			const settle = (action) => {
				if (settled) return;
				settled = true;
				action();
			};
			sink.once("finish", () => settle(() => resolve()));
			sink.once("close", () => settle(() => resolve()));
			sink.once("error", (error) => settle(() => reject(error)));
		});
		finished.catch(() => void 0);
		/** 响应只发一次：连接已经作废时再写 JSON 只会污染套接字。 */
		let responded = false;
		const respond = (status, body) => {
			if (responded) return;
			responded = true;
			sendJson(res, status, body);
		};
		let receiving = true;
		let aborted = false;
		let sinkFailure;
		let wakeWait;
		const waitGate = new Promise((resolve) => {
			wakeWait = resolve;
		});
		const onDisconnect = () => {
			if (aborted || !receiving || responded || req.complete === true) return;
			aborted = true;
			if (sink instanceof Writable) sink.destroy(/* @__PURE__ */ new Error("upload aborted"));
			diag("sftp.upload-aborted", {
				sessionId: target.sessionId,
				path: target.path
			});
			wakeWait?.();
		};
		sink.on("error", (error) => {
			sinkFailure = error;
			wakeWait?.();
		});
		req.on("aborted", onDisconnect);
		req.on("close", onDisconnect);
		const PROGRESS_REPORT_BYTES = 16777216;
		let receivedBytes = 0;
		let reportedBytes = 0;
		let failure;
		try {
			for await (const chunk of req) {
				if (aborted) break;
				receivedBytes += chunk.byteLength;
				activeUploads.set(target.sessionId, {
					path: target.path,
					receivedBytes
				});
				if (receivedBytes - reportedBytes >= PROGRESS_REPORT_BYTES) {
					reportedBytes = receivedBytes;
					diag("sftp.upload-progress", {
						sessionId: target.sessionId,
						receivedBytes
					});
				}
				if (sink.write(chunk) === false) {
					await Promise.race([new Promise((resolve) => {
						sink.once("drain", () => resolve());
					}), waitGate]);
					if (aborted) break;
				}
			}
		} catch (error) {
			failure = error instanceof Error ? error : new Error(messageOf(error));
		}
		receiving = false;
		activeUploads.delete(target.sessionId);
		diag("sftp.upload-received", {
			sessionId: target.sessionId,
			receivedBytes,
			aborted
		});
		if (aborted) {
			await discardTemp();
			return;
		}
		if (failure === void 0 && sinkFailure !== void 0) failure = sinkFailure;
		if (failure !== void 0) {
			await discardTemp();
			diag("sftp.upload-failed", {
				sessionId: target.sessionId,
				path: target.path,
				error: messageOf(failure).slice(0, 160)
			});
			respond(500, { error: messageOf(failure) });
			return;
		}
		let finishTimer;
		const timeout = new Promise((_resolve, reject) => {
			finishTimer = setTimeout(() => reject(new SftpUploadTimeoutError(uploadTimeoutMs)), uploadTimeoutMs);
			finishTimer.unref();
		});
		try {
			sink.end();
			await Promise.race([finished, timeout]);
		} catch (error) {
			if (error instanceof SftpUploadTimeoutError) {
				if (sink instanceof Writable) sink.destroy();
				diag("sftp.upload-timeout", {
					sessionId: target.sessionId,
					path: target.path
				});
				await discardTemp();
				respond(500, { error: messageOf(error) });
				return;
			}
			await discardTemp();
			diag("sftp.upload-failed", {
				sessionId: target.sessionId,
				path: target.path,
				error: messageOf(error).slice(0, 160)
			});
			respond(500, { error: messageOf(error) });
			return;
		} finally {
			clearTimeout(finishTimer);
		}
		try {
			await channel.renameOverwrite(tempPath, target.path);
		} catch (error) {
			await discardTemp();
			diag("sftp.upload-failed", {
				sessionId: target.sessionId,
				path: target.path,
				error: messageOf(error).slice(0, 160)
			});
			respond(500, { error: "uniterminal: 上传完成但提交失败：" + messageOf(error) });
			return;
		}
		diag("sftp.upload", {
			sessionId: target.sessionId,
			path: target.path
		});
		respond(200, {
			ok: true,
			path: target.path
		});
	};
	/**
	* M3-2：隧道端点未注入时一律 503。失败按 reason 映射：
	* 未知会话 404；端口占用 / 远端拒绝 / 参数不合法 400；其余 500。
	*/
	const tunnelStatusOf = (error) => {
		if (!(error instanceof TunnelError)) return 500;
		if (error.reason === "unknown-session") return 404;
		if (error.reason === "open-failed") return 500;
		return 400;
	};
	/** 启动一条隧道：body { sessionId, mode, bindHost?, bindPort, destHost?, destPort? }。 */
	const startTunnel = async (req, res) => {
		if (tunnelManager === void 0) {
			sendJson(res, 503, { error: "uniterminal: tunnel manager unavailable" });
			return;
		}
		if (req.method !== "POST") {
			sendJson(res, 405, { error: "method not allowed" });
			return;
		}
		let spec;
		try {
			spec = normalizeTunnelSpec(requireRecord(await readJson(req), "body"));
		} catch (error) {
			diag("tunnel.bad-request", { error: messageOf(error).slice(0, 160) });
			sendJson(res, 400, { error: messageOf(error) });
			return;
		}
		try {
			const tunnel = await tunnelManager.start(spec);
			diag("tunnel.started", {
				id: tunnel.id,
				sessionId: tunnel.sessionId,
				mode: tunnel.mode,
				bindHost: tunnel.bindHost,
				bindPort: tunnel.bindPort,
				destHost: tunnel.destHost,
				destPort: tunnel.destPort
			});
			sendJson(res, 201, { tunnel });
		} catch (error) {
			const status = tunnelStatusOf(error);
			diag("tunnel.failed", {
				sessionId: spec.sessionId,
				mode: spec.mode,
				status,
				error: messageOf(error).slice(0, 160)
			});
			sendJson(res, status, { error: messageOf(error) });
		}
	};
	/** 停止一条隧道：body { id }；不存在的 id 同样 200（stopped:false），幂等。 */
	const stopTunnel = async (req, res) => {
		if (tunnelManager === void 0) {
			sendJson(res, 503, { error: "uniterminal: tunnel manager unavailable" });
			return;
		}
		if (req.method !== "POST") {
			sendJson(res, 405, { error: "method not allowed" });
			return;
		}
		let id;
		try {
			id = requireText(requireRecord(await readJson(req), "body").id, "id");
		} catch (error) {
			diag("tunnel.stop-bad-request", { error: messageOf(error).slice(0, 160) });
			sendJson(res, 400, { error: messageOf(error) });
			return;
		}
		const stopped = await tunnelManager.stop(id);
		diag("tunnel.stopped", {
			id,
			stopped
		});
		sendJson(res, 200, {
			ok: true,
			stopped
		});
	};
	const listTunnels = async (req, res) => {
		if (tunnelManager === void 0) {
			sendJson(res, 503, { error: "uniterminal: tunnel manager unavailable" });
			return;
		}
		if (req.method !== "GET") {
			sendJson(res, 405, { error: "method not allowed" });
			return;
		}
		sendJson(res, 200, { tunnels: tunnelManager.list() });
	};
	/**
	* M5-1：给**任意** AI 会话用的执行入口。两个模式都在 createSessionExec 里实现：
	* exec 走独立通道（不碰用户的终端），shell 写进用户正在用的那个 shell 并靠一对随机标记取回。
	* 命令、输出与诊断都必须先过 scrubSecrets——用户完全可能在命令行里写口令或贴私钥。
	* 审计不在这里记：createSessionExec 是两条路径共用的唯一实现，记录放在那一层。
	*/
	const sessionExec = async (req, res) => {
		if (req.method !== "POST") {
			sendJson(res, 405, { error: "method not allowed" });
			return;
		}
		if (!agentExecEnabled) {
			diag("session.exec-disabled", {});
			sendJson(res, 403, { error: "uniterminal: agent exec is disabled (agentExec: off)" });
			return;
		}
		let sessionId;
		let command;
		let mode;
		let timeoutMs;
		try {
			const body = requireRecord(await readJson(req), "body");
			sessionId = requireText(body.sessionId, "sessionId");
			command = requireText(body.command, "command");
			mode = parseExecMode(body.mode);
			timeoutMs = optionalTimeoutMs(body.timeoutMs);
		} catch (error) {
			diag("session.exec-bad-request", { error: messageOf(error).slice(0, 160) });
			sendJson(res, 400, { error: messageOf(error) });
			return;
		}
		if (execSource === void 0) {
			sendJson(res, 503, { error: "uniterminal: exec session source unavailable" });
			return;
		}
		try {
			const outcome = await execSource({
				sessionId,
				command,
				mode,
				timeoutMs
			});
			sendJson(res, 200, {
				ok: true,
				mode: outcome.mode,
				stdout: scrubSecrets(outcome.stdout),
				stderr: scrubSecrets(outcome.stderr),
				code: outcome.code,
				truncated: outcome.truncated,
				ms: outcome.ms
			});
		} catch (error) {
			const reason = error instanceof ExecChannelError ? error.reason : "failed";
			sendJson(res, reason === "unknown-session" ? 404 : reason === "unsupported" ? 400 : 500, { error: messageOf(error) });
		}
	};
	/**
	* M6-1 外观：GET 取当前值（文件不存在即默认值），POST 存 patch（只给想改的字段）。
	* store 的越界/格式错是 AppearanceError → 400 且文案带字段名；其它失败才是 500。
	*/
	const serveAppearance = async (req, res) => {
		if (!await guard(res, "appearance")) return;
		const store = appearance;
		if (store === void 0) return;
		if (req.method === "GET") {
			sendJson(res, 200, { appearance: store.current() });
			return;
		}
		if (req.method !== "POST") {
			sendJson(res, 405, { error: "method not allowed" });
			return;
		}
		let patch;
		try {
			patch = requireRecord(await readJson(req), "body").appearance;
		} catch (error) {
			diag("appearance.bad-request", { error: messageOf(error).slice(0, 160) });
			sendJson(res, 400, { error: messageOf(error) });
			return;
		}
		try {
			sendJson(res, 200, {
				ok: true,
				appearance: await store.save(patch)
			});
		} catch (error) {
			if (error instanceof AppearanceError) {
				sendJson(res, 400, { error: messageOf(error) });
				return;
			}
			diag("appearance.save-failed", { error: messageOf(error).slice(0, 160) });
			sendJson(res, 500, { error: "uniterminal: " + messageOf(error) });
		}
	};
	/**
	* M8-20 终端状态栏：GET ?sessionId=，返回 MonitorSample。
	* 取数一律走 manager.exec（独立通道）——绝不写进用户正在用的交互式 shell，
	* 否则一条 ps 之类的命令就会把用户的终端刷乱。
	* exec 失败或输出不可解析都回 200 + supported:false：状态栏渲染 null，不弹错误。
	*/
	const serveMonitor = async (req, res) => {
		if (req.method !== "GET") {
			sendJson(res, 405, { error: "method not allowed" });
			return;
		}
		let sessionId;
		try {
			sessionId = requireText(new URL(req.url ?? "", "http://127.0.0.1").searchParams.get("sessionId") ?? void 0, "sessionId");
		} catch (error) {
			sendJson(res, 400, { error: messageOf(error) });
			return;
		}
		let raw = "";
		try {
			raw = (await manager.exec(sessionId, MONITOR_COMMAND, { timeoutMs: MONITOR_TIMEOUT_MS })).stdout;
		} catch (error) {
			const reason = messageOf(error);
			diag("monitor.exec-failed", {
				sessionId,
				error: reason.slice(0, 160)
			});
			sendJson(res, 200, unsupportedSample("exec failed: " + reason));
			return;
		}
		const parsed = parseMonitor(raw, monitorPrev.get(sessionId));
		if (parsed.next !== void 0) monitorPrev.set(sessionId, parsed.next);
		sendJson(res, 200, parsed.sample);
	};
	/**
	* Agent 主动连接：按已保存档案（profileId）创建 user + agent 两个会话。
	* 与 /api/uniterminal/sessions 共用 resolveAuth / rememberPassword / 错误分类；
	* 不接收口令或私钥参数，凭据只从本机凭据库和已保存档案读取。
	*/
	const connectSavedProfileForAgent = async (profileId) => {
		if (profiles === void 0) return {
			ok: false,
			error: "uniterminal: profile store is unavailable"
		};
		try {
			await deps?.ready;
		} catch {
			return {
				ok: false,
				error: "uniterminal: profile store is not ready"
			};
		}
		const stored = profiles.get(profileId.trim());
		if (stored === void 0) return {
			ok: false,
			error: "uniterminal: unknown saved profile '" + profileId + "'",
			code: "profile-not-found"
		};
		let profile;
		try {
			profile = parseProfile({ profile: stored });
		} catch (error) {
			return {
				ok: false,
				error: error instanceof Error ? error.message : String(error),
				code: "invalid-profile"
			};
		}
		const auth = await resolveAuth(profile);
		if (!auth.ok) {
			diag("agent.connect-auth-failed", {
				id: stored.id,
				error: auth.error.slice(0, 160)
			});
			return {
				ok: false,
				error: auth.error,
				code: "auth"
			};
		}
		const resolved = {
			id: profile.id,
			kind: profile.kind,
			host: profile.host,
			port: profile.port,
			user: profile.user,
			shell: profile.shell,
			cwd: profile.cwd,
			keepaliveMs: profile.keepaliveMs,
			connectTimeoutMs: profile.connectTimeoutMs,
			credentialRef: profile.credentialRef,
			proxyChain: profile.proxyChain ?? stored.proxyJump
		};
		if (auth.password !== void 0) resolved.password = auth.password;
		if (auth.privateKey !== void 0) resolved.privateKey = auth.privateKey;
		if (auth.passphrase !== void 0) resolved.passphrase = auth.passphrase;
		const failed = (error) => {
			const scrubAll = (text) => scrub(scrub(text, auth.privateKey ?? ""), auth.passphrase ?? "");
			const classification = classifyTransportError(error);
			const combined = describeAuthFailure(scrubAll(String(error)), auth, {
				code: classification.code,
				message: scrubAll(classification.message)
			});
			diag("agent.connect-failed", {
				id: stored.id,
				host: stored.host ?? null,
				port: stored.port ?? null,
				code: classification.code,
				error: combined.slice(0, 160)
			});
			const details = classification.code === "hostkey" ? hostKeyDetails(error) : void 0;
			return {
				ok: false,
				error: combined,
				code: classification.code,
				...details === void 0 ? {} : details
			};
		};
		let user;
		try {
			user = await manager.open(resolved, "user");
		} catch (error) {
			return failed(error);
		}
		let agent;
		try {
			agent = await manager.open(resolved, "agent");
		} catch (error) {
			try {
				await manager.close(user.id);
			} catch {}
			return failed(error);
		}
		if (auth.password !== void 0) await rememberPassword(profile, auth.password);
		diag("session.created", {
			sessionId: user.id,
			kind: profile.kind,
			host: profile.host,
			port: profile.port,
			channel: "user",
			source: "agent-connect"
		});
		diag("session.created", {
			sessionId: agent.id,
			kind: profile.kind,
			host: profile.host,
			port: profile.port,
			channel: "agent",
			source: "agent-connect"
		});
		return {
			ok: true,
			userSessionId: user.id,
			agentSessionId: agent.id,
			host: profile.host ?? null,
			user: profile.user ?? null,
			port: profile.port ?? null
		};
	};
	deps?.onConnectReady?.(connectSavedProfileForAgent);
	return [
		{
			kind: "exact",
			path: UNITERMINAL_ROUTES.diag,
			handler: async (req, res) => {
				if (!allowLoopback(req, res)) return;
				try {
					diag("client", await readJson(req));
				} catch {}
				sendJson(res, 204, {});
			}
		},
		{
			kind: "exact",
			path: UNITERMINAL_ROUTES.health,
			handler: (req, res) => {
				if (!allowLoopback(req, res)) return;
				sendJson(res, 200, { ok: true });
			}
		},
		{
			kind: "exact",
			path: UNITERMINAL_ROUTES.sessions,
			handler: async (req, res) => {
				if (!allowLoopback(req, res)) return;
				if (req.method === "GET") {
					sendJson(res, 200, { sessions: manager.list().map((session) => ({
						...session,
						ws: wsEndpoint(req, session.id)
					})) });
					return;
				}
				if (req.method !== "POST") {
					sendJson(res, 405, { error: "method not allowed" });
					return;
				}
				let profile;
				let channel;
				try {
					const body = await readJson(req);
					profile = parseProfile(body);
					const rawChannel = typeof body === "object" && body !== null && !Array.isArray(body) ? body["channel"] : void 0;
					channel = rawChannel === "user" || rawChannel === "agent" ? rawChannel : void 0;
				} catch (error) {
					diag("session.bad-request", { error: String(error).slice(0, 160) });
					sendJson(res, 400, { error: error instanceof UnsupportedProtocolError ? error.message : String(error) });
					return;
				}
				const auth = await resolveAuth(profile);
				if (!auth.ok) {
					diag("session.password-required", {
						id: profile.id,
						kind: profile.kind,
						error: auth.error
					});
					sendJson(res, 400, { error: auth.error });
					return;
				}
				const resolved = {
					id: profile.id,
					kind: profile.kind,
					host: profile.host,
					port: profile.port,
					user: profile.user,
					shell: profile.shell,
					cwd: profile.cwd,
					keepaliveMs: profile.keepaliveMs,
					connectTimeoutMs: profile.connectTimeoutMs,
					credentialRef: profile.credentialRef,
					proxyChain: profile.proxyChain
				};
				if (auth.password !== void 0) resolved.password = auth.password;
				if (auth.privateKey !== void 0) resolved.privateKey = auth.privateKey;
				if (auth.passphrase !== void 0) resolved.passphrase = auth.passphrase;
				try {
					const session = await manager.open(resolved, channel);
					if (auth.password !== void 0) await rememberPassword(profile, auth.password);
					const localPort = req.socket.localPort;
					diag("session.created", {
						sessionId: session.id,
						kind: session.kind,
						host: profile.host,
						port: profile.port,
						localPort,
						channel: channel ?? null,
						requestHost: req.headers?.host ?? null
					});
					sendJson(res, 201, {
						session,
						ws: wsEndpoint(req, session.id)
					});
				} catch (error) {
					const scrubAll = (text) => scrub(scrub(text, auth.privateKey ?? ""), auth.passphrase ?? "");
					const classification = classifyTransportError(error);
					const combined = describeAuthFailure(scrubAll(String(error)), auth, {
						code: classification.code,
						message: scrubAll(classification.message)
					});
					diag("session.failed", {
						kind: profile.kind,
						host: profile.host,
						port: profile.port,
						code: classification.code,
						error: combined.slice(0, 160)
					});
					const details = classification.code === "hostkey" ? hostKeyDetails(error) : void 0;
					sendJson(res, 500, {
						error: combined,
						code: classification.code,
						...details === void 0 ? {} : {
							host: details.host,
							port: details.port,
							fingerprint: details.fingerprint
						}
					});
				}
			}
		},
		{
			kind: "exact",
			path: UNITERMINAL_ROUTES.sessionExec,
			handler: async (req, res) => {
				if (!allowLoopback(req, res)) return;
				try {
					await sessionExec(req, res);
				} catch (error) {
					diag("session.exec-handler-failed", { error: messageOf(error).slice(0, 160) });
					sendJson(res, 500, { error: "uniterminal: " + messageOf(error) });
				}
			}
		},
		{
			kind: "exact",
			path: UNITERMINAL_ROUTES.sessionClose,
			handler: async (req, res) => {
				if (!allowLoopback(req, res)) return;
				try {
					await closeSession(req, res);
				} catch (error) {
					diag("session.close-failed", { error: messageOf(error).slice(0, 160) });
					sendJson(res, 500, { error: "uniterminal: " + messageOf(error) });
				}
			}
		},
		{
			kind: "exact",
			path: UNITERMINAL_ROUTES.profiles,
			handler: async (req, res) => {
				if (!allowLoopback(req, res)) return;
				try {
					if (req.method === "GET") {
						await listProfiles(req, res);
						return;
					}
					await upsertProfile(req, res);
				} catch (error) {
					diag("profile.failed", { error: messageOf(error).slice(0, 160) });
					sendJson(res, 500, { error: "uniterminal: " + messageOf(error) });
				}
			}
		},
		{
			kind: "exact",
			path: UNITERMINAL_ROUTES.profilesImport,
			handler: async (req, res) => {
				if (!allowLoopback(req, res)) return;
				try {
					if (req.method !== "POST") {
						sendJson(res, 405, { error: "method not allowed" });
						return;
					}
					await importProfiles(req, res);
				} catch (error) {
					diag("profile.import-failed", { error: messageOf(error).slice(0, 160) });
					sendJson(res, 500, { error: "uniterminal: " + messageOf(error) });
				}
			}
		},
		{
			kind: "exact",
			path: UNITERMINAL_ROUTES.profilesTest,
			handler: async (req, res) => {
				if (!allowLoopback(req, res)) return;
				try {
					await testProfileConnection(req, res);
				} catch (error) {
					diag("profile.test-failed", { error: messageOf(error).slice(0, 160) });
					sendJson(res, 500, { error: "uniterminal: " + messageOf(error) });
				}
			}
		},
		{
			kind: "exact",
			path: UNITERMINAL_ROUTES.profilesInspect,
			handler: async (req, res) => {
				if (!allowLoopback(req, res)) return;
				try {
					await inspectProfileHost(req, res);
				} catch (error) {
					diag("profile.inspect-failed", { error: messageOf(error).slice(0, 160) });
					sendJson(res, 500, { error: "uniterminal: " + messageOf(error) });
				}
			}
		},
		{
			kind: "exact",
			path: UNITERMINAL_ROUTES.profilesKey,
			handler: async (req, res) => {
				if (!allowLoopback(req, res)) return;
				try {
					await saveProfileKey(req, res);
				} catch (error) {
					diag("profile.key-failed", { error: messageOf(error).slice(0, 160) });
					sendJson(res, 500, { error: "uniterminal: " + messageOf(error) });
				}
			}
		},
		{
			kind: "exact",
			path: UNITERMINAL_ROUTES.profilesForget,
			handler: async (req, res) => {
				if (!allowLoopback(req, res)) return;
				try {
					await forgetProfilePassword(req, res);
				} catch (error) {
					diag("profile.forget-failed", { error: messageOf(error).slice(0, 160) });
					sendJson(res, 500, { error: "uniterminal: " + messageOf(error) });
				}
			}
		},
		{
			kind: "exact",
			path: UNITERMINAL_ROUTES.profilesRemember,
			handler: async (req, res) => {
				if (!allowLoopback(req, res)) return;
				try {
					await rememberProfilePassword(req, res);
				} catch (error) {
					diag("profile.remember-failed", { error: messageOf(error).slice(0, 160) });
					sendJson(res, 500, { error: "uniterminal: " + messageOf(error) });
				}
			}
		},
		{
			kind: "exact",
			path: UNITERMINAL_ROUTES.profilesReveal,
			handler: async (req, res) => {
				if (!allowLoopback(req, res)) return;
				try {
					await revealProfilePassword(req, res);
				} catch (error) {
					diag("profile.reveal-failed", { error: messageOf(error).slice(0, 160) });
					sendJson(res, 500, { error: "uniterminal: " + messageOf(error) });
				}
			}
		},
		{
			kind: "exact",
			path: UNITERMINAL_ROUTES.profilesKeyDelete,
			handler: async (req, res) => {
				if (!allowLoopback(req, res)) return;
				try {
					await deleteProfileKey(req, res);
				} catch (error) {
					diag("profile.key-delete-failed", { error: messageOf(error).slice(0, 160) });
					sendJson(res, 500, { error: "uniterminal: " + messageOf(error) });
				}
			}
		},
		{
			kind: "exact",
			path: UNITERMINAL_ROUTES.folders,
			handler: async (req, res) => {
				if (!allowLoopback(req, res)) return;
				try {
					await addFolder(req, res);
				} catch (error) {
					diag("folder.add-failed", { error: messageOf(error).slice(0, 160) });
					sendJson(res, 500, { error: "uniterminal: " + messageOf(error) });
				}
			}
		},
		{
			kind: "exact",
			path: UNITERMINAL_ROUTES.foldersDelete,
			handler: async (req, res) => {
				if (!allowLoopback(req, res)) return;
				try {
					await deleteFolder(req, res);
				} catch (error) {
					diag("folder.delete-failed", { error: messageOf(error).slice(0, 160) });
					sendJson(res, 500, { error: "uniterminal: " + messageOf(error) });
				}
			}
		},
		{
			kind: "exact",
			path: UNITERMINAL_ROUTES.foldersRename,
			handler: async (req, res) => {
				if (!allowLoopback(req, res)) return;
				try {
					await renameFolder(req, res);
				} catch (error) {
					diag("folder.rename-failed", { error: messageOf(error).slice(0, 160) });
					sendJson(res, 500, { error: "uniterminal: " + messageOf(error) });
				}
			}
		},
		{
			kind: "exact",
			path: UNITERMINAL_ROUTES.groups,
			handler: async (req, res) => {
				if (!allowLoopback(req, res)) return;
				try {
					await listGroups(req, res);
				} catch (error) {
					diag("group.list-failed", { error: messageOf(error).slice(0, 160) });
					sendJson(res, 500, { error: "uniterminal: " + messageOf(error) });
				}
			}
		},
		{
			kind: "exact",
			path: UNITERMINAL_ROUTES.groupsColor,
			handler: async (req, res) => {
				if (!allowLoopback(req, res)) return;
				try {
					await saveGroupColor(req, res);
				} catch (error) {
					diag("group.color-failed", { error: messageOf(error).slice(0, 160) });
					sendJson(res, 500, { error: "uniterminal: " + messageOf(error) });
				}
			}
		},
		{
			kind: "prefix",
			path: UNITERMINAL_ROUTES.profilesPrefix,
			handler: async (req, res) => {
				if (!allowLoopback(req, res)) return;
				try {
					const pathname = requestPath(req);
					if (pathname === UNITERMINAL_ROUTES.profilesImport) {
						if (req.method !== "POST") {
							sendJson(res, 405, { error: "method not allowed" });
							return;
						}
						await importProfiles(req, res);
						return;
					}
					if (pathname === UNITERMINAL_ROUTES.profilesTest) {
						await testProfileConnection(req, res);
						return;
					}
					if (pathname === UNITERMINAL_ROUTES.profilesInspect) {
						await inspectProfileHost(req, res);
						return;
					}
					await removeProfile(req, res);
				} catch (error) {
					diag("profile.delete-failed", { error: messageOf(error).slice(0, 160) });
					sendJson(res, 500, { error: "uniterminal: " + messageOf(error) });
				}
			}
		},
		{
			kind: "exact",
			path: UNITERMINAL_ROUTES.hostTrust,
			handler: async (req, res) => {
				if (!allowLoopback(req, res)) return;
				try {
					await trustHost(req, res);
				} catch (error) {
					diag("host.trust-failed", { error: messageOf(error).slice(0, 160) });
					sendJson(res, 500, { error: "uniterminal: " + messageOf(error) });
				}
			}
		},
		{
			kind: "exact",
			path: UNITERMINAL_ROUTES.security,
			handler: async (req, res) => {
				if (!allowLoopback(req, res)) return;
				try {
					await readSecurity(req, res);
				} catch (error) {
					diag("security.state-failed", { error: messageOf(error).slice(0, 160) });
					sendJson(res, 500, { error: "uniterminal: " + messageOf(error) });
				}
			}
		},
		{
			kind: "exact",
			path: UNITERMINAL_ROUTES.securityClearLegacy,
			handler: async (req, res) => {
				if (!allowLoopback(req, res)) return;
				try {
					await clearSecurityLegacy(req, res);
				} catch (error) {
					diag("security.clear-legacy-failed", { error: messageOf(error).slice(0, 160) });
					sendJson(res, 500, { error: "uniterminal: " + messageOf(error) });
				}
			}
		},
		{
			kind: "exact",
			path: UNITERMINAL_ROUTES.securityRefs,
			handler: async (req, res) => {
				if (!allowLoopback(req, res)) return;
				try {
					await readSecurityRefs(req, res);
				} catch (error) {
					diag("security.refs-failed", { error: messageOf(error).slice(0, 160) });
					sendJson(res, 500, { error: "uniterminal: " + messageOf(error) });
				}
			}
		},
		{
			kind: "exact",
			path: UNITERMINAL_ROUTES.sftpOp,
			handler: async (req, res) => {
				if (!allowLoopback(req, res)) return;
				try {
					await sftpOp(req, res);
				} catch (error) {
					diag("sftp.op-handler-failed", { error: messageOf(error).slice(0, 160) });
					sendJson(res, 500, { error: "uniterminal: " + messageOf(error) });
				}
			}
		},
		{
			kind: "exact",
			path: UNITERMINAL_ROUTES.sftpDownload,
			handler: async (req, res) => {
				if (!allowLoopback(req, res)) return;
				try {
					await sftpDownload(req, res);
				} catch (error) {
					diag("sftp.download-handler-failed", { error: messageOf(error).slice(0, 160) });
					sendJson(res, 500, { error: "uniterminal: " + messageOf(error) });
				}
			}
		},
		{
			kind: "exact",
			path: UNITERMINAL_ROUTES.sftpUploadProgress,
			handler: async (req, res) => {
				if (!allowLoopback(req, res)) return;
				await sftpUploadProgress(req, res);
			}
		},
		{
			kind: "exact",
			path: UNITERMINAL_ROUTES.sftpUpload,
			handler: async (req, res) => {
				if (!allowLoopback(req, res)) return;
				try {
					await sftpUpload(req, res);
				} catch (error) {
					diag("sftp.upload-handler-failed", { error: messageOf(error).slice(0, 160) });
					sendJson(res, 500, { error: "uniterminal: " + messageOf(error) });
				}
			}
		},
		{
			kind: "exact",
			path: UNITERMINAL_ROUTES.tunnels,
			handler: async (req, res) => {
				if (!allowLoopback(req, res)) return;
				try {
					if (req.method === "GET") await listTunnels(req, res);
					else await startTunnel(req, res);
				} catch (error) {
					diag("tunnel.handler-failed", { error: messageOf(error).slice(0, 160) });
					sendJson(res, 500, { error: "uniterminal: " + messageOf(error) });
				}
			}
		},
		{
			kind: "exact",
			path: UNITERMINAL_ROUTES.tunnelsStop,
			handler: async (req, res) => {
				if (!allowLoopback(req, res)) return;
				try {
					await stopTunnel(req, res);
				} catch (error) {
					diag("tunnel.stop-failed", { error: messageOf(error).slice(0, 160) });
					sendJson(res, 500, { error: "uniterminal: " + messageOf(error) });
				}
			}
		},
		{
			kind: "exact",
			path: UNITERMINAL_ROUTES.appearance,
			handler: async (req, res) => {
				if (!allowLoopback(req, res)) return;
				try {
					await serveAppearance(req, res);
				} catch (error) {
					diag("appearance.handler-failed", { error: messageOf(error).slice(0, 160) });
					sendJson(res, 500, { error: "uniterminal: " + messageOf(error) });
				}
			}
		},
		{
			kind: "exact",
			path: UNITERMINAL_ROUTES.monitor,
			handler: async (req, res) => {
				if (!allowLoopback(req, res)) return;
				try {
					await serveMonitor(req, res);
				} catch (error) {
					diag("monitor.handler-failed", { error: messageOf(error).slice(0, 160) });
					sendJson(res, 500, { error: "uniterminal: " + messageOf(error) });
				}
			}
		}
	];
}
// src/store/security.ts
/** security.json 的格式版本。 */
const VERSION = 1;
const SECURITY_FILE = "security.json";
/**
* 旧版（已停用）加密凭据文件：只用于**识别**与**删除**，永远不读、不解析、不迁移。
* 那份数据已经没有能读它的代码了——删掉 protected 模式就是这个结论的直接后果。
*/
const LEGACY_VAULT_FILE = "vault.bin";
const asRecord = (value) => typeof value === "object" && value !== null && !Array.isArray(value) ? value : void 0;
const isMissingFile = (error) => asRecord(error)?.code === "ENOENT";
const invalid = (file, reason) => /* @__PURE__ */ new Error("uniterminal: " + file.split(/[\\/]/).pop() + " is invalid (" + file + "): " + reason);
const parseSecurity = (text, file) => {
	let raw;
	try {
		raw = JSON.parse(text);
	} catch {
		throw invalid(file, "content is not valid JSON");
	}
	const record = asRecord(raw);
	if (record === void 0) throw invalid(file, "root must be an object");
	if (record.version !== VERSION) throw invalid(file, "version must be 1");
	const mode = record.mode;
	if (mode !== "plain" && mode !== "protected") throw invalid(file, "'mode' must be 'plain' or 'protected'");
	const storage = record.storage;
	if (storage !== void 0 && storage !== null && storage !== "keychain" && storage !== "file") throw invalid(file, "'storage' must be 'keychain' or 'file'");
	return {
		mode,
		storage: storage === void 0 || storage === null ? "file" : storage
	};
};
/**
* 测试进程一律**不碰真机密码箱**。
*
* 测试不该在用户的凭据管理器里留下任何东西（写进去再删掉也可能留痕）。
* 因此默认探测在测试里直接返回"没有系统密码箱"，后端一律靠注入。
*/
const isTestProcess = () => process.env.VITEST !== void 0 || process.env.NODE_ENV === "test";
/**
* 凭据存储的门面：对外只有「记住 / 取回 / 忘了 / 有哪些」，对内把「存在哪」交给后端。
*
* 三条不可让步的底线在这里落地：
* ① 秘密只在宿主进程里：store 不把任何秘密交给浏览器（/security/refs 只回 ref 名字）；
* ② 后端不可用 → 降级到文件后端，**绝不让插件起不来或请求 500 崩掉**；
* ③ 降级这件事**如实告诉界面**（degraded + storageLabel），不让用户以为"密码没记住"。
*/
var SecurityStore = class {
	#dir;
	/** 文件后端：永远存在，永远是降级时的去处。 */
	#file;
	#options;
	/** 主后端（系统密码箱）：登记为 keychain 时才有。 */
	#keychain;
	/** 当前生效的后端：降级时从 keychain 换到 file。 */
	#active;
	/** 登记进 security.json 的后端（下次启动按它来；降级**不**改这个值）。 */
	#storage = "file";
	/** 曾经用密码箱、现在临时降级到本机文件。 */
	#degraded = false;
	/**
	* 本机存在旧版加密凭据文件：只报告状态，等用户点「清理旧版凭据」——
	* 启动时**绝不**自动删：升级不该静默毁掉用户的数据。
	*/
	#legacy = false;
	constructor(dir, options = {}) {
		this.#dir = dir;
		this.#file = new FileBackend(dir);
		this.#options = options;
		this.#active = options.backend ?? this.#file;
		if (options.backend !== void 0) {
			this.#storage = options.backend.kind;
			if (options.backend.kind === "keychain") this.#keychain = options.backend;
		}
	}
	/**
	* 读取磁盘状态。
	*
	* 旧档（security.json 登记为 protected，或 vault.bin 还在）**不抛错**：
	* 它只是「本机还留着旧版文件」这一个事实，交给界面提示用户去清理。
	* 旧档在场时**不读**任何凭据——旧格式里的密码已经没有能读它的代码了，
	* 界面上必须表现得像「没存过密码」，而不是给一个读不出来的假象。
	*/
	async load() {
		const securityPath = join(this.#dir, SECURITY_FILE);
		let registered;
		try {
			registered = parseSecurity(await readFile(securityPath, "utf8"), securityPath);
		} catch (error) {
			if (!isMissingFile(error)) throw error;
			registered = void 0;
		}
		this.#legacy = registered?.mode === "protected" || await this.#exists(join(this.#dir, LEGACY_VAULT_FILE));
		this.#storage = registered?.storage ?? "file";
		if (this.#options.backend !== void 0) {
			this.#storage = this.#options.backend.kind;
			await this.#activate(this.#options.backend);
			return;
		}
		if (this.#legacy) return;
		if (isTestProcess()) {
			await this.#activate(this.#file);
			return;
		}
		if (registered?.storage === "keychain") {
			const keychain = this.#createKeychain();
			if (keychain !== void 0) {
				this.#keychain = keychain;
				await this.#activate(keychain);
				return;
			}
			this.#degraded = true;
		}
		await this.#activate(this.#file);
	}
	/**
	* 选定凭据后端：**探测**系统密码箱 → 有就用它并把旧明文库搬进去；没有就用文件后端。
	*
	* - 探测是**只读**的（findCredentialsAsync 列举一次），不为了探测去写一条测试凭据；
	* - 迁移是**逐条**的，**全部写成功之后**才删 credentials.json；
	* - 任何一步失败都只是"用文件后端"，**绝不让插件起不来**。
	*/
	async ensureStorage() {
		if (this.#legacy) return;
		if (this.#options.backend !== void 0) {
			await this.#writeSecurityJson(this.#storage);
			return;
		}
		const probe = this.#options.probe ?? (isTestProcess() ? void 0 : probeKeychainBackend);
		let keychain;
		try {
			keychain = probe === void 0 ? void 0 : await probe();
		} catch {
			keychain = void 0;
		}
		if (keychain === void 0) {
			this.#keychain = void 0;
			this.#storage = "file";
			await this.#activate(this.#file);
			await this.#file.ensureFile();
			await this.#writeSecurityJson("file");
			return;
		}
		this.#keychain = keychain;
		this.#storage = "keychain";
		await this.#activate(keychain);
		if (!await this.#migratePlaintext(keychain)) {
			this.#keychain = void 0;
			this.#degraded = true;
			await this.#activate(this.#file);
		}
		await this.#writeSecurityJson(this.#storage);
	}
	/** 只有一档：mode 恒为 "plain"；storage / storageLabel / degraded 说明密码存在哪。 */
	state() {
		return {
			mode: "plain",
			legacy: this.#legacy,
			storage: this.#active.kind,
			storageLabel: this.#degraded ? STORAGE_LABEL_DEGRADED : this.#active.label,
			degraded: this.#degraded
		};
	}
	/** 曾经用密码箱、现在临时降级？（界面据此换一句文案） */
	degraded() {
		return this.#degraded;
	}
	/**
	* 清理旧版凭据：删掉已停用的旧档文件、把自己登记回明文档。
	*
	* **已经记住的密码一条都不动**：凭据库里装的是用户已经记住的密码，
	* 清理只该丢弃旧格式文件里那份读不出来的数据——**旧档里的密码**才是不解密、不迁移的那部分。
	* 已是明文时直接返回：重复点击不该动用户已经记住的密码。
	*/
	async clearLegacy() {
		if (!this.#legacy) return;
		if (this.#active === this.#file) {
			await this.#file.ensureFile();
			await this.#file.load();
		}
		await this.#writeSecurityJson(this.#storage);
		await rm(join(this.#dir, LEGACY_VAULT_FILE), { force: true });
		this.#legacy = false;
	}
	/** 取一条凭据：现读现用，**不在内存里缓存秘密**。 */
	async get(ref) {
		if (this.#legacy) return void 0;
		try {
			return await this.#active.get(ref);
		} catch (error) {
			if (!(error instanceof CredentialBackendUnavailableError)) throw error;
			await this.#degrade();
			return this.#file.get(ref);
		}
	}
	/**
	* 写一条凭据。
	*
	* 旧档在场时**拒绝写入**：旧格式已经没有任何能读它的代码了，这时候写进去的东西读不回来——
	* 收下再假装"记住了"，是在骗用户。唯一的出路是用户点「清理旧版凭据」。
	*/
	async put(ref, secret) {
		if (this.#legacy) throw new Error("uniterminal: legacy credentials are present; clear them first");
		try {
			await this.#active.put(ref, secret);
		} catch (error) {
			if (!(error instanceof CredentialBackendUnavailableError)) throw error;
			await this.#degrade();
			await this.#file.put(ref, secret);
		}
	}
	async remove(ref) {
		if (this.#legacy) return;
		try {
			await this.#active.remove(ref);
		} catch (error) {
			if (!(error instanceof CredentialBackendUnavailableError)) throw error;
			await this.#degrade();
			await this.#file.remove(ref);
		}
	}
	/** 列出已记住的 ref（**只有名字**）：浏览器与界面拿到的就是这些字符串。 */
	async listRefs() {
		if (this.#legacy) return [];
		try {
			return await this.#active.listRefs();
		} catch (error) {
			if (!(error instanceof CredentialBackendUnavailableError)) throw error;
			await this.#degrade();
			return this.#file.listRefs();
		}
	}
	/** 切到某个后端：文件后端要先读盘（懒加载：坏了就是坏了，每次报同一个错）。 */
	async #activate(backend) {
		if (backend === this.#file) await this.#file.load();
		this.#active = backend;
	}
	/**
	* 密码箱这一刻用不了（被锁 / 服务没起 / 原生模块装不上 / 条目歧义）：
	* 换到文件后端，并把"曾经用密码箱"这件事记下来，让界面如实说。
	*/
	async #degrade() {
		if (this.#active !== this.#keychain) return;
		this.#degraded = true;
		this.#active = this.#file;
		await this.#file.load();
	}
	/** 建一个系统密码箱后端；建不起来（原生模块装不上）时返回 undefined。 */
	#createKeychain() {
		try {
			return new KeychainBackend();
		} catch (error) {
			diag("credential.keychain-unavailable", { error: String(error).slice(0, 160) });
			return;
		}
	}
	/**
	* 把旧明文库逐条搬进系统密码箱。
	*
	* **全部写成功之后**才删 credentials.json；中途失败就保留原文件、继续用文件后端——
	* 绝不能出现"删了文件但密码没搬进去"。搬完**不留明文副本**。
	*/
	async #migratePlaintext(keychain) {
		let entries;
		try {
			entries = await this.#file.readAll();
		} catch (error) {
			diag("security.migration-read-failed", { error: String(error).slice(0, 160) });
			return false;
		}
		if (entries.size === 0) return true;
		for (const [ref, secret] of entries) try {
			await keychain.put(ref, secret);
		} catch {
			diag("security.migration-failed", { ref });
			return false;
		}
		await this.#file.removeFile();
		diag("security.migrated", { count: entries.size });
		return true;
	}
	/**
	* 登记 security.json：mode 恒为 plain，storage 记下"密码存在哪"。
	*
	* 登记没变就**一个字节都不动**（幂等）：用户的文件不该被无意义地改写。
	*/
	async #writeSecurityJson(storage) {
		const path = join(this.#dir, SECURITY_FILE);
		const value = {
			version: VERSION,
			mode: "plain",
			storage
		};
		let current;
		try {
			current = await readFile(path, "utf8");
		} catch (error) {
			if (!isMissingFile(error)) throw error;
		}
		if (current === JSON.stringify(value, null, 2) + "\n") return;
		await this.#writeJson(path, value);
	}
	/** 文件在不在：只关心存在性，读不动的内容不归它管。 */
	async #exists(path) {
		try {
			await stat(path);
			return true;
		} catch (error) {
			if (isMissingFile(error)) return false;
			throw error;
		}
	}
	/** 临时文件 + chmod 0600 + rename：任何时刻都不存在非本人可读的成品文件。 */
	async #writeJson(file, value) {
		await mkdir(this.#dir, { recursive: true });
		const temp = file + "." + randomBytes(6).toString("hex") + ".tmp";
		await writeFile(temp, JSON.stringify(value, null, 2) + "\n", "utf8");
		await chmod(temp, 384);
		await rename(temp, file);
	}
};
// src/ws-bridge.ts
const SESSION_PATH_PREFIX = UNITERMINAL_ROUTES.wsPrefix + "/";
/** 从 WebSocket 请求 URL 里取出 `/api/uniterminal/ws/:id` 的 id。 */
function parseSessionId(url) {
	let pathname;
	try {
		pathname = new URL(url, "http://localhost").pathname;
	} catch {
		return;
	}
	if (!pathname.startsWith(SESSION_PATH_PREFIX)) return void 0;
	const segment = pathname.slice(SESSION_PATH_PREFIX.length);
	if (segment.length === 0 || segment.includes("/")) return void 0;
	try {
		return decodeURIComponent(segment);
	} catch {
		return;
	}
}
/** 服务端 → 客户端：`{"type":"data","data":"<base64>"}`（与 TerminalView 对齐）。 */
/**
* 输出走**二进制帧**（直接发 Uint8Array）：
* 早先用 {"type":"data","data":base64} 的文本帧，带宽多 33%，
* 客户端还要 atob 之后逐字节跑一遍 JS 循环。控制消息（close）仍是 JSON 文本帧。
*/
function closeMessage(reason) {
	return JSON.stringify({
		type: "close",
		reason
	});
}
function toText(raw) {
	if (Buffer.isBuffer(raw)) return raw.toString("utf8");
	if (Array.isArray(raw)) return Buffer.concat(raw).toString("utf8");
	return Buffer.from(raw).toString("utf8");
}
function readFrame(raw) {
	let parsed;
	try {
		parsed = JSON.parse(toText(raw));
	} catch {
		return;
	}
	if (typeof parsed !== "object" || parsed === null) return void 0;
	return parsed;
}
function applyClientFrame(manager, sessionId, frame) {
	if (frame.type === "input") {
		if (typeof frame.data !== "string") return;
		manager.write(sessionId, Buffer.from(frame.data, "utf8"));
		return;
	}
	if (frame.type === "resize") {
		const { cols, rows } = frame;
		if (typeof cols !== "number" || typeof rows !== "number") return;
		manager.resize(sessionId, cols, rows);
	}
}
/** 一个 noServer 的 ws 服务器 + 会话绑定；升级协议本身由 ws 完成。 */
function createCore(manager) {
	const wss = new WebSocketServer({ noServer: true });
	const sockets = /* @__PURE__ */ new Set();
	const bind = (socket, sessionId) => {
		sockets.add(socket);
		socket.once("close", () => {
			sockets.delete(socket);
		});
		socket.once("error", () => {
			sockets.delete(socket);
		});
		let initial;
		try {
			initial = manager.read(sessionId, 0);
		} catch (error) {
			diag("ws.bind-failed", {
				sessionId,
				error: String(error).slice(0, 160)
			});
			try {
				socket.send(closeMessage(String(error)));
			} catch {}
			socket.close();
			return;
		}
		if (initial.data.length > 0) socket.send(initial.data);
		let unsubscribe = manager.subscribe(sessionId, (chunk) => {
			try {
				socket.send(chunk);
			} catch {}
		});
		const detach = () => {
			unsubscribe?.();
			unsubscribe = void 0;
		};
		socket.once("close", detach);
		socket.once("error", detach);
		const missed = manager.read(sessionId, initial.cursor);
		if (missed.data.length > 0) socket.send(missed.data);
		socket.on("close", (code, reason) => diag("ws.client-close", {
			sessionId,
			code,
			reason: String(reason).slice(0, 80)
		}));
		socket.on("message", (raw) => {
			const frame = readFrame(raw);
			if (frame === void 0) return;
			try {
				applyClientFrame(manager, sessionId, frame);
			} catch (error) {
				detach();
				try {
					socket.send(closeMessage(String(error)));
				} catch {}
				socket.close();
			}
		});
	};
	const handleUpgrade = (request, socket, head) => {
		const pathname = (() => {
			try {
				return new URL(request.url ?? "/", "http://x").pathname;
			} catch {
				return String(request.url);
			}
		})();
		diag("ws.upgrade", {
			pathname,
			remote: request.socket.remoteAddress,
			loopback: isLoopback(request.socket.remoteAddress),
			sessionId: parseSessionId(request.url ?? "/") ?? null
		});
		if (!isLoopback(request.socket.remoteAddress)) {
			diag("ws.reject", {
				reason: "not-loopback",
				pathname,
				remote: request.socket.remoteAddress
			});
			socket.write("HTTP/1.1 403 Forbidden\r\nConnection: close\r\n\r\n");
			socket.destroy();
			return;
		}
		const sessionId = parseSessionId(request.url ?? "/");
		if (sessionId === void 0) {
			diag("ws.reject", {
				reason: "no-session-id",
				pathname
			});
			socket.write("HTTP/1.1 400 Bad Request\r\nConnection: close\r\n\r\n");
			socket.destroy();
			return;
		}
		wss.handleUpgrade(request, socket, head, (client) => {
			bind(client, sessionId);
		});
	};
	return {
		handleUpgrade,
		async close() {
			for (const socket of sockets) try {
				socket.terminate();
			} catch {}
			sockets.clear();
			await new Promise((resolve) => {
				wss.close(() => resolve());
			});
		}
	};
}
/**
* 把 WebSocket 终端桥接到宿主的升级路由表。
*
* 键名精确匹配这一事实（dsh-host-webserver lib/index.js:445 用 pathname 直接查表）
* 决定了每个会话必须各占一个键：客户端连的是 `/ws/<sessionId>`，所以这里订阅
* `manager.onOpened` —— 新会话拿到 id 的那一刻注册它的精确路径；`onClosed` 则
* 释放同一条路径，让路由表与会话生命周期严格同步（重连保持同一 id，故无需换键）。
*/
function createWsBridge(options) {
	const { manager, registerUpgrade, logger } = options;
	const core = createCore(manager);
	const prefixDisposers = [];
	const seats = /* @__PURE__ */ new Map();
	const claimed = /* @__PURE__ */ new Set();
	const seat = (path) => {
		if (registerUpgrade === void 0) {
			diag("seat.skipped", {
				path,
				reason: "registerUpgrade-missing"
			});
			return;
		}
		try {
			const dispose = registerUpgrade({
				path,
				handler: core.handleUpgrade
			});
			diag("seat.registered", { path });
			return dispose;
		} catch (error) {
			diag("seat.failed", {
				path,
				error: String(error).slice(0, 160)
			});
			logger?.warn("uniterminal: upgrade route " + path + " not registered: " + String(error));
			return;
		}
	};
	const claimSession = (sessionId) => {
		if (claimed.has(sessionId)) return;
		claimed.add(sessionId);
		const dispose = seat(SESSION_PATH_PREFIX + sessionId);
		if (dispose !== void 0) seats.set(sessionId, dispose);
	};
	const releaseSession = (sessionId) => {
		if (!claimed.delete(sessionId)) return;
		const dispose = seats.get(sessionId);
		seats.delete(sessionId);
		if (dispose === void 0) return;
		try {
			dispose();
			diag("seat.released", { path: SESSION_PATH_PREFIX + sessionId });
		} catch {}
	};
	const prefixDispose = seat(UNITERMINAL_ROUTES.wsPrefix);
	if (prefixDispose !== void 0) prefixDisposers.push(prefixDispose);
	const unobserveOpened = manager.onOpened((info) => {
		claimSession(info.id);
	});
	const unobserveClosed = manager.onClosed((id) => {
		releaseSession(id);
	});
	return {
		handleUpgrade: core.handleUpgrade,
		claimSession,
		async dispose() {
			unobserveOpened();
			unobserveClosed();
			for (const sessionId of [...claimed]) releaseSession(sessionId);
			for (const dispose of prefixDisposers.splice(0)) try {
				dispose();
			} catch {}
			await core.close();
		}
	};
}
// src/config.ts
const Config = Schema.object({
	bufferBytes: Schema.number().default(1 << 20).description("每个会话保留的输出字节数"),
	term: Schema.string().default("xterm-256color").description("SSH 终端类型"),
	connectTimeoutMs: Schema.number().default(2e4).description("连接超时（毫秒）"),
	knownHostsPolicy: Schema.union([Schema.const("reject"), Schema.const("trust")]).default("reject").description("未知主机指纹策略：reject 拒绝并要求显式信任，trust 自动信任"),
	agentExec: Schema.union([Schema.const("on"), Schema.const("off")]).default("on").description("面向 AI 会话的 exec 入口：on 注册 uniterminal_exec 并开放 /sessions/exec，off 全部关闭"),
	appearance: Schema.object({
		fontFamily: Schema.string().description("默认字体（CSS font-family 列表）"),
		fontSize: Schema.number().description("默认字号（8..32 的整数）"),
		lineHeight: Schema.number().description("默认行高（1.0..2.0）"),
		letterSpacing: Schema.number().description("默认字距（0..5）"),
		themeMode: Schema.union([
			Schema.const("follow"),
			Schema.const("dark"),
			Schema.const("light"),
			Schema.const("custom")
		]).description("默认主题模式：follow 跟随 DSH 明暗，custom 用下面四个颜色"),
		background: Schema.string().description("自定义背景色（#rgb 或 #rrggbb）"),
		foreground: Schema.string().description("自定义前景色（#rgb 或 #rrggbb）"),
		cursor: Schema.string().description("光标颜色（#rgb 或 #rrggbb）"),
		selectionBackground: Schema.string().description("选中色（#rgb 或 #rrggbb）")
	}).description("终端外观默认值：只填想改的字段，其余取内置默认")
});
// src/index.ts
const name = "uniterminal";
/**
* 只声明真正直接读取的服务。`tools` **故意不在这里**：cordis 对未 inject 的服务读属性会抛错
* （cannot get property "tools" without inject），而没有该服务的部署仍必须能挂载插件，
* 所以它由 resolveToolsService 用 ctx.get 动态取。
*/
const inject = ["webServer"];
/**
* 同步构造 profiles / known_hosts / security 存储，异步加载：路由与传输层都拿同一份实例。
* 加载失败只记警告（路由随后按 503 上报），不静默清空文件，也不让 apply 抛出。
*/
function createStoreDeps(ctx, config) {
	try {
		const home = homedir();
		const configDir = join(home, ".dsh", "uniterminal");
		const profiles = new ProfileStore(join(configDir, "profiles.json"));
		const knownHosts = new KnownHosts(join(configDir, "known_hosts.json"));
		const security = new SecurityStore(join(configDir));
		const appearance = new AppearanceStore(configDir, config.appearance);
		const ready = Promise.all([
			profiles.load(),
			knownHosts.load(),
			security.load(),
			appearance.load()
		]).then(async () => {
			await ensureCredentialStore(ctx, security);
		});
		ready.catch((error) => {
			ctx.logger?.warn?.("uniterminal: store load failed: %s", String(error));
		});
		return {
			profiles,
			knownHosts,
			security,
			appearance,
			ready,
			sshConfigPath: join(home, ".ssh", "config")
		};
	} catch (error) {
		ctx.logger?.warn?.("uniterminal: store setup failed: %s", String(error));
		return;
	}
}
/**
* 确保凭据存储就绪：**探测**系统密码箱 → 有就用它（并把旧明文库逐条搬进去），
* 没有就回落明文文件（security.json + credentials.json）。
*
* - 探测是只读的，绝不为了探测去写一条测试凭据；
* - 迁移是逐条的：**全部写成功之后**才删 credentials.json，绝不出现"删了文件但密码没搬进去"；
* - 任何一步失败都只是"用文件后端"，**绝不让插件起不来**；
* - 旧版凭据文件不在这里动：删它是破坏性动作，只能由用户经 /security/clear-legacy 确认。
* 测试进程不落盘：index.test.ts 直接调 apply，没有注入临时目录，绝不能写真实 ~/.dsh/uniterminal。
*/
async function ensureCredentialStore(ctx, security) {
	if (process.env.NODE_ENV === "test" || process.env.VITEST !== void 0) return;
	try {
		await security.ensureStorage();
		const state = security.state();
		diag("security.storage", {
			storage: state.storage,
			degraded: state.degraded
		});
	} catch (error) {
		ctx.logger?.warn?.("uniterminal: credential storage setup failed: %s", String(error));
	}
}
function apply(ctx, config) {
	const registry = new TransportRegistry();
	const manager = new SessionManager(registry, { bufferBytes: config.bufferBytes });
	const tunnels = new TunnelManager({
		sessions: (id) => manager.openTunnels(id),
		onSessionClosed: (listener) => manager.onClosed(listener)
	});
	const agentExec = config.agentExec ?? "on";
	const exec = createSessionExec(manager);
	const storeDeps = createStoreDeps(ctx, config);
	let connectSavedProfileForAgent;
	diag("apply", {
		hasRegisterUpgrade: typeof ctx.webServer.registerUpgrade === "function",
		hasRegister: typeof ctx.webServer.register === "function"
	});
	if (storeDeps?.security !== void 0 && storeDeps !== void 0) {
		const ready = storeDeps.ready;
		(async () => {
			try {
				await ready;
			} catch (error) {
				ctx.logger?.warn?.("uniterminal: credential store setup failed: %s", String(error));
			}
		})();
	}
	const hostRegisterUpgrade = ctx.webServer.registerUpgrade;
	const registerUpgrade = typeof hostRegisterUpgrade === "function" ? hostRegisterUpgrade.bind(ctx.webServer) : void 0;
	ctx.effect(() => {
		let disposed = false;
		const disposers = [];
		for (const route of createRoutes(manager, {
			...storeDeps,
			registry,
			sftp: (id) => manager.openSftp(id),
			tunnels,
			exec,
			agentExec,
			onConnectReady: (connect) => {
				connectSavedProfileForAgent = connect;
			}
		})) try {
			disposers.push(ctx.webServer.register(route));
		} catch (error) {
			ctx.logger?.warn?.("uniterminal: route %s not registered: %s", route.path, String(error));
		}
		try {
			if (agentExec === "off") diag("agent-tools.disabled", {});
			else registerAgentTools(ctx, {
				sessions: () => manager.list(),
				exec,
				listSavedProfiles: () => (storeDeps?.profiles?.list() ?? []).map((profile) => ({
					id: profile.id,
					name: profile.name,
					host: profile.host ?? null,
					user: profile.user ?? null,
					port: profile.port ?? null
				})),
				connectSavedProfile: (profileId) => connectSavedProfileForAgent === void 0 ? Promise.resolve({
					ok: false,
					error: "uniterminal: profile connect service is unavailable",
					code: "unavailable"
				}) : connectSavedProfileForAgent(profileId)
			});
		} catch (error) {
			diag("agent-tools.failed", { error: String(error).slice(0, 160) });
		}
		let bridge;
		try {
			bridge = createWsBridge({
				manager,
				registerUpgrade,
				logger: ctx.logger
			});
		} catch (error) {
			ctx.logger?.warn?.("uniterminal: websocket bridge unavailable: " + String(error));
		}
		(async () => {
			try {
				const factory = await loadSshClientFactory();
				if (disposed) return;
				await storeDeps?.ready?.catch(() => void 0);
				if (disposed) return;
				registry.register(createSshTransport(factory, {
					term: config.term,
					connectTimeoutMs: config.connectTimeoutMs,
					knownHosts: storeDeps?.knownHosts,
					onUnknownHostKey: config.knownHostsPolicy ?? "reject"
				}));
			} catch (error) {
				ctx.logger?.warn?.("uniterminal: ssh transport unavailable: %s", String(error));
			}
		})();
		return () => {
			disposed = true;
			tunnels.dispose();
			tunnels.stopAll();
			for (const dispose of disposers.splice(0)) dispose();
			bridge?.dispose();
		};
	});
}
export { Config, apply, inject, name };
