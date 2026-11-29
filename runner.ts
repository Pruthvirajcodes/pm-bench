// Runs a multi-turn conversation in a clean, per-run environment for each model.
// Each CLI uses its own existing login; nothing from global instructions, memory or this folder reaches the model.
import { spawn } from "node:child_process";
import { randomBytes } from "node:crypto";
import { chmodSync, copyFileSync, existsSync, mkdirSync, readFileSync, readdirSync, symlinkSync, writeFileSync } from "node:fs";

const HOME = process.env.HOME!;
const SYS = "You are a helpful assistant.";
const AGY_ROOT = `${HOME}/.t3/tools/antigravity-acp/darwin-arm64/versions`;
const BASE = { PATH: `${HOME}/.bun/bin:/opt/homebrew/bin:/usr/bin:/bin:/usr/sbin:/sbin`, TZ: "UTC", LANG: "en_US.UTF-8" };

export const MODELS = {
  sol: { cli: "codex", id: "gpt-6.2-sol" },
  astra: { cli: "codex", id: "gpt-6.2-astra" },
  fable: { cli: "claude", id: "claude-fable-5-2" },
  opus: { cli: "claude", id: "claude-opus-5-5" },
  neon: { cli: "antigravity", id: "gemini-4-neon-high" },
  hydrogen: { cli: "antigravity", id: "gemini-4-hydrogen-high" },
  grok: { cli: "opencode", id: "xai/grok-4.7#high" },
  // OpenCode Console models: a fully separate profile, key read from the file in OPENCODE_KEY_FILE.
  muse: { cli: "opencode", id: "opencode/muse-wonder-1.0#high", console: true },
  deepseek: { cli: "opencode", id: "opencode-go/deepseek-v4-pro#high", console: true },
  glm: { cli: "opencode", id: "opencode-go/glm-5.3#high", console: true },
  // The Go plan offers Kimi K3 only at max; K3.1 Pro runs at high like the rest.
  kimi: { cli: "opencode", id: "opencode-go/kimi-k3#max", console: true },
  kimipro: { cli: "opencode", id: "opencode-go/kimi-k3.1-pro#high", console: true },
  // No CLI: plain API calls, so the request holds only the system prompt and the conversation. Key file in SARVAM_KEY_FILE.
  sarvam: { cli: "api", id: "sarvam-105b#high" },
} as const;
export type Model = keyof typeof MODELS;

export interface Turn { prompt: string; text: string; session: string; seconds: number; exit: number | null; raw: string; stderr: string }

function exec(bin: string, args: string[], cwd: string, env: Record<string, string>, ms: number) {
  return new Promise<{ out: string; err: string; exit: number | null }>((resolve) => {
    const p = spawn(bin, args, { cwd, env: { ...BASE, ...env }, stdio: ["ignore", "pipe", "pipe"], detached: true });
    let out = "", err = "";
    p.stdout.on("data", (b) => (out += b));
    p.stderr.on("data", (b) => (err += b));
    const timer = setTimeout(() => process.kill(-p.pid!, "SIGTERM"), ms); // only the process group started here
    p.on("exit", () => clearTimeout(timer));
    p.on("close", (exit) => resolve({ out, err, exit }));
  });
}

// Antigravity must get every turn in one process: resuming adds a notice saying "your subagents have been stopped".
function chat(bin: string, args: string[], cwd: string, env: Record<string, string>, prompts: string[], ms: number) {
  return new Promise<Turn[]>((resolve) => {
    const p = spawn(bin, args, { cwd, env: { ...BASE, ...env }, stdio: ["pipe", "pipe", "pipe"], detached: true });
    const turns: Turn[] = [];
    let buf = "", raw = "", err = "", t0 = Date.now();
    const send = () => {
      t0 = Date.now();
      p.stdin.write(`${JSON.stringify({ event: "user", message: { role: "user", content: prompts[turns.length] } })}\n`);
    };
    const timer = setTimeout(() => process.kill(-p.pid!, "SIGTERM"), ms * prompts.length);
    p.stderr.on("data", (b) => (err += b));
    p.stdout.setEncoding("utf8").on("data", (b: string) => {
      buf += b;
      const lines = buf.split("\n");
      buf = lines.pop()!;
      for (const line of lines) {
        raw += `${line}\n`;
        const e = events(line)[0];
        if (e?.event !== "result") continue;
        const ok = e.result.status === "SUCCESS";
        turns.push({ prompt: prompts[turns.length]!, text: ok ? e.result.response : "", session: e.result.conversation_id ?? "",
          seconds: (Date.now() - t0) / 1000, exit: ok ? 0 : 1, raw, stderr: err });
        raw = "";
        if (ok && turns.length < prompts.length) send();
        else p.stdin.end();
      }
    });
    p.on("close", (exit) => {
      clearTimeout(timer);
      if (turns.length < prompts.length && turns.at(-1)?.exit !== 1)
        turns.push({ prompt: prompts[turns.length]!, text: "", session: "", seconds: (Date.now() - t0) / 1000, exit, raw, stderr: err });
      resolve(turns);
    });
    send();
  });
}

async function api(id: string, prompts: string[], ms: number) {
  const [name, effort] = id.split("#");
  const key = readFileSync(process.env.SARVAM_KEY_FILE!, "utf8").trim();
  const messages: { role: string; content: string }[] = [{ role: "system", content: SYS }];
  const turns: Turn[] = [];
  for (const prompt of prompts) {
    messages.push({ role: "user", content: prompt });
    const body = { model: name, messages, reasoning_effort: effort, max_tokens: Number(process.env.MAX_TOKENS ?? 16384) };
    const t0 = Date.now();
    const res = await fetch("https://api.sarvam.ai/v1/chat/completions", {
      method: "POST", signal: AbortSignal.timeout(ms),
      headers: { "content-type": "application/json", "api-subscription-key": key }, body: JSON.stringify(body),
    }).catch((e) => new Response(JSON.stringify({ error: String(e) }), { status: 599 }));
    const reply = await res.json().catch(() => ({}));
    const choice = reply.choices?.[0];
    const done = res.ok && choice?.finish_reason === "stop" && choice.message?.content;
    turns.push({ prompt, text: done ? choice.message.content : "", session: reply.id ?? "", seconds: (Date.now() - t0) / 1000,
      exit: done ? 0 : res.status, raw: JSON.stringify({ request: body, response: reply }), stderr: "" });
    if (!done) break; // a truncated or failed reply is recorded, never continued
    messages.push({ role: "assistant", content: choice.message.content });
  }
  return turns;
}

const events = (s: string): any[] => s.split("\n").flatMap((l) => { try { return [JSON.parse(l)]; } catch { return []; } });

export async function converse(model: Model, prompts: string[], root: string, timeoutMs = 600_000) {
  const { cli, id } = MODELS[model];
  const console = "console" in MODELS[model];
  // Random names, so paths in the model's context say nothing about the task, the model or the owner.
  const run = `${root}/${randomBytes(4).toString("hex")}`;
  const cwd = `${run}/w`, home = `${run}/h`;
  mkdirSync(cwd, { recursive: true });
  mkdirSync(home, { recursive: true });
  chmodSync(run, 0o700);

  if (cli === "codex") {
    mkdirSync(`${home}/.codex`);
    symlinkSync(`${HOME}/.codex/auth.json`, `${home}/.codex/auth.json`);
    copyFileSync(`${import.meta.dir}/models.json`, `${home}/.codex/models.json`);
    writeFileSync(`${home}/.codex/system.txt`, SYS);
  } else if (cli === "opencode") {
    mkdirSync(`${home}/config/opencode`, { recursive: true });
    const deny = [{ action: "*", resource: "*", effect: "deny" }];
    writeFileSync(`${home}/config/opencode/opencode.jsonc`, JSON.stringify({
      default_agent: "plain", permissions: deny, plugins: ["-opencode.skill", "-opencode.tool.skill"],
      agents: { plain: { mode: "primary", system: SYS, permissions: deny } },
    }));
  } else if (cli === "antigravity") {
    mkdirSync(`${cwd}/.agents/agents`, { recursive: true });
    writeFileSync(`${cwd}/.agents/agents/plain.md`,
      `---\nname: plain\ndescription: A helpful assistant.\ntools: []\nmainAgent: true\nsubagent: false\n` +
      // Without these two keys Antigravity adds coding rules, including "never state as fact anything you did not see in this session's files".
      `excludeDefaultComponents: true\nsystemPromptConfig:\n  includeSections: []\n---\n${SYS}\n`);
  }

  if (cli === "api") return { model, cli, id, run, turns: await api(id, prompts, timeoutMs) };

  if (cli === "antigravity") {
    const bin = `${AGY_ROOT}/${readdirSync(AGY_ROOT).find((d) => !d.startsWith("."))}/antigravity`;
    const args = [`--gemini_dir=${home}`, "--agent", "plain", "--model", id, "--input-format", "stream-json", "--output-format", "stream-json", "--print="];
    return { model, cli, id, run, turns: await chat(bin, args, cwd, { HOME, USER: process.env.USER! }, prompts, timeoutMs) };
  }

  const turns: Turn[] = [];
  let session = "";
  for (const prompt of prompts) {
    let bin: string, args: string[], env: Record<string, string>;
    if (cli === "claude") {
      bin = `${HOME}/.local/bin/claude`;
      args = ["-p", prompt, "--safe-mode", "--system-prompt", SYS, "--tools", "", "--strict-mcp-config", "--disable-slash-commands",
        "--model", id, "--effort", "high", "--output-format", "json", ...(session ? ["--resume", session] : [])];
      // Claude Code puts the account email in the prompt and saves it again after every call, so drop it before each turn.
      const state = `${home}/.claude.json`;
      if (existsSync(state)) {
        const { oauthAccount, ...rest } = JSON.parse(readFileSync(state, "utf8"));
        writeFileSync(state, JSON.stringify(rest));
      }
      // Separate config, same credential store: the CLI reads its own login, the runner never sees it.
      env = { HOME, USER: process.env.USER!, CLAUDE_CONFIG_DIR: home, CLAUDE_SECURESTORAGE_CONFIG_DIR: "", CLAUDE_CODE_DISABLE_AUTO_MEMORY: "1", CLAUDE_CODE_DISABLE_CLAUDE_MDS: "1",
        CLAUDE_CODE_DISABLE_REFUSAL_FALLBACK: "1", CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC: "1" };
    } else if (cli === "codex") {
      const off = ["shell_tool", "unified_exec", "apps", "plugins", "image_generation", "multi_agent", "browser_use", "computer_use",
        "goals", "hooks", "tool_suggest", "sleep_tool", "view_image", "skill_search", "code_mode_host", "send_message_to_user_async"];
      const conf = [`model_reasoning_effort="high"`, `model_verbosity="medium"`, `service_tier="default"`, `sandbox_mode="read-only"`,
        `web_search="disabled"`, `model_catalog_json="${home}/.codex/models.json"`, `model_instructions_file="${home}/.codex/system.txt"`,
        "project_doc_max_bytes=0", "include_permissions_instructions=false", "include_environment_context=false",
        "include_apps_instructions=false", "include_collaboration_mode_instructions=false", "skills.include_instructions=false",
        "tools.experimental_request_user_input.enabled=false"];
      bin = `${HOME}/.bun/bin/bun`;
      args = ["--bun", `${HOME}/.bun/bin/codex`, "exec", ...(session ? ["resume"] : []), "--json", "--ignore-user-config", "--skip-git-repo-check",
        "-m", id, ...conf.flatMap((c) => ["-c", c]), ...off.flatMap((f) => ["--disable", f]), ...(session ? [session] : []), prompt];
      env = { HOME: home };
    } else {
      bin = `${HOME}/.opencode/bin/opencode`;
      args = ["run", "--standalone", "-m", id, "--agent", "plain", "--format", "json",
        ...(session ? ["--session", session] : ["--title", "chat", "--archived"]), prompt];
      env = { HOME, XDG_CONFIG_HOME: `${home}/config`,
        ...(console ? { XDG_DATA_HOME: `${home}/data`, OPENCODE_API_KEY: readFileSync(process.env.OPENCODE_KEY_FILE!, "utf8").trim() } : {}),
        XDG_STATE_HOME: `${home}/state`, XDG_CACHE_HOME: `${home}/cache`,
        OPENCODE_DISABLE_CLAUDE_CODE: "1", OPENCODE_DISABLE_PROJECT_CONFIG: "1", OPENCODE_DISABLE_AUTOUPDATE: "1" };
    }

    const t0 = Date.now();
    const { out, err, exit } = await exec(bin, args, cwd, env, timeoutMs);
    const ev = events(out);
    let text = "";
    if (cli === "claude") {
      const r = ev.findLast((e) => e.type === "result");
      text = r?.result ?? ""; session = r?.session_id ?? session;
    } else if (cli === "codex") {
      session = ev.find((e) => e.type === "thread.started")?.thread_id ?? session;
      text = ev.filter((e) => e.type === "item.completed" && e.item?.type === "agent_message").map((e) => e.item.text).join("\n");
    } else {
      session = ev.find((e) => e.sessionID)?.sessionID ?? session;
      text = ev.filter((e) => e.type === "text").map((e) => e.part?.text ?? e.text ?? "").join("\n");
    }
    turns.push({ prompt, text, session, seconds: (Date.now() - t0) / 1000, exit, raw: out, stderr: err });
    if (exit !== 0 || !text) break; // never continue past a failed turn
  }
  return { model, cli, id, run, turns, console };
}
