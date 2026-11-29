// Records what each CLI would send to its provider. Uses dummy keys and empty homes, so no real login or inference is involved.
import { spawn } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";

const [ws, out] = process.argv.slice(2) as [string, string];
const SYS = "You are a helpful assistant.";
const PROBE = "Reply with exactly: READY";
let label = "", n = 0;

const server = Bun.serve({
  hostname: "127.0.0.1", port: 0,
  async fetch(req) {
    const body = await req.text();
    const path = new URL(req.url).pathname;
    if (body) writeFileSync(`${out}/${label}-${n++}.json`, body); // bodies only, never headers
    console.log("  ", label, req.method, path, body.length);
    return Response.json({ type: "error", error: { type: "invalid_request_error", message: "capture stub" } }, { status: 400 });
  },
});
const url = `http://127.0.0.1:${server.port}`;
mkdirSync(out, { recursive: true });
for (const d of ["cwd", "cap/claude", "cap/codex", "cap/oc/config/opencode", "cap/oc/data", "cap/oc/state", "cap/oc/cache"])
  mkdirSync(`${ws}/${d}`, { recursive: true });
writeFileSync(`${ws}/system.txt`, SYS);
writeFileSync(`${ws}/cap/oc/config/opencode/opencode.jsonc`, JSON.stringify({
  default_agent: "plain",
  agents: { plain: { mode: "primary", system: SYS, permissions: [{ action: "*", resource: "*", effect: "deny" }, { action: "skill", resource: "*", effect: "deny" }] } },
  permissions: [{ action: "*", resource: "*", effect: "deny" }],
  plugins: ["-opencode.skill", "-opencode.tool.skill"],
  providers: { xai: { settings: { baseURL: `${url}/v1`, apiKey: "dummy" } } },
}));

const base = { PATH: `${process.env.HOME}/.bun/bin:/opt/homebrew/bin:/usr/bin:/bin:/usr/sbin:/sbin`, TZ: "UTC", LANG: "en_US.UTF-8" };
const off = ["shell_tool", "unified_exec", "apps", "plugins", "image_generation", "multi_agent", "browser_use", "computer_use",
  "goals", "hooks", "tool_suggest", "sleep_tool", "view_image", "skill_search", "code_mode_host", "send_message_to_user_async"];
const cases: Record<string, [string, string[], Record<string, string>]> = {};
for (const m of ["claude-fable-5-2", "claude-opus-5-5"])
  cases[m] = [`${process.env.HOME}/.local/bin/claude`, ["-p", PROBE, "--safe-mode", "--system-prompt", SYS, "--tools", "", "--strict-mcp-config",
    "--disable-slash-commands", "--model", m, "--effort", "high", "--output-format", "json"],
    { HOME: process.env.HOME!, USER: process.env.USER!, ANTHROPIC_API_KEY: "dummy", ANTHROPIC_BASE_URL: url, CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC: "1", CLAUDE_CODE_DISABLE_REFUSAL_FALLBACK: "1" }];
for (const m of ["gpt-6.2-sol", "gpt-6.2-astra"])
  cases[m] = [`${process.env.HOME}/.bun/bin/bun`, ["--bun", `${process.env.HOME}/.bun/bin/codex`, "exec", "--ignore-user-config", "--skip-git-repo-check",
    "-C", `${ws}/cwd`, "-s", "read-only", "--ephemeral", "-m", m,
    ...[`model_reasoning_effort="high"`, `model_verbosity="medium"`, `model_catalog_json="${import.meta.dir}/../models.json"`, `web_search="disabled"`, `model_instructions_file="${ws}/system.txt"`, "project_doc_max_bytes=0",
      "include_permissions_instructions=false", "include_environment_context=false", "include_apps_instructions=false",
      "include_collaboration_mode_instructions=false", "skills.include_instructions=false", "tools.experimental_request_user_input.enabled=false", `model_provider="stub"`,
      `model_providers.stub={name="stub",base_url="${url}/v1",wire_api="responses",requires_openai_auth=false,request_max_retries=0,stream_max_retries=0}`,
    ].flatMap((c) => ["-c", c]), ...off.flatMap((f) => ["--disable", f]), PROBE],
    { HOME: `${ws}/cap/codex` }];
cases["grok-4.7"] = [`${process.env.HOME}/.opencode/bin/opencode`, ["run", "--standalone", "-m", "xai/grok-4.7#high", "--agent", "plain", "--title", "chat", PROBE],
  { HOME: process.env.HOME!, XDG_CONFIG_HOME: `${ws}/cap/oc/config`, XDG_DATA_HOME: `${ws}/cap/oc/data`, XDG_STATE_HOME: `${ws}/cap/oc/state`, XDG_CACHE_HOME: `${ws}/cap/oc/cache`,
    OPENCODE_DISABLE_CLAUDE_CODE: "1", OPENCODE_DISABLE_PROJECT_CONFIG: "1", OPENCODE_DISABLE_AUTOUPDATE: "1", XAI_API_KEY: "dummy" }];

for (const [name, [bin, args, env]] of Object.entries(cases)) {
  label = name;
  const p = spawn(bin, args, { cwd: `${ws}/cwd`, env: { ...base, ...env }, stdio: ["ignore", "pipe", "pipe"], detached: true });
  let log = "";
  p.stdout.on("data", (b) => (log += b)); p.stderr.on("data", (b) => (log += b));
  const timer = setTimeout(() => process.kill(-p.pid!, "SIGTERM"), 40_000); // only the group started here
  const code = await new Promise((r) => p.on("exit", r));
  clearTimeout(timer);
  console.log("##", name, "exit", code, log.slice(-700));
}
await server.stop(true);
