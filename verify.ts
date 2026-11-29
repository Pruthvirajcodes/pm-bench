// Proves a conversation was clean from what each CLI stored, rather than from what the model says about itself.
import { Database } from "bun:sqlite";
import { readFileSync } from "node:fs";
import { Glob } from "bun";
import type { converse } from "./runner";

// Private terms (your username, email domain, words from your global instructions, timezone) come from
// LEAK_TERMS, comma separated, so they never live in the repo. The rest are harness markers.
const PRIVATE = (process.env.LEAK_TERMS ?? "").split(",").map((t) => t.trim()).filter(Boolean).map((t) => t.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&"));
const LEAK = new RegExp([...PRIVATE, "userEmail", "subagents and background tasks have been stopped", "<final_answer_accuracy>", "<multi_agent_role>"].join("|"), "gi");
const find = (dir: string, pattern: string) => [...new Glob(pattern).scanSync({ cwd: dir, absolute: true, dot: true })];
const jsonl = (f: string) => readFileSync(f, "utf8").trim().split("\n").map((l) => JSON.parse(l));

export function verify(r: Awaited<ReturnType<typeof converse>>, expectedTurns: number) {
  const problems: string[] = [];
  const must = (ok: boolean, what: string) => { if (!ok) problems.push(what); };
  let sent = "", served: string[] = [], effort: string[] = [], toolCalls = 0;
  must(r.turns.length === expectedTurns && r.turns.every((t) => t.exit === 0 && t.text), "a turn failed");
  const home = `${r.run}/h`;

  if (r.cli === "claude") {
    const log = find(home, "projects/*/*.jsonl").flatMap(jsonl);
    const requests = log.filter((e) => e.type === "api-request");
    sent = JSON.stringify(log.filter((e) => String(e.type).startsWith("api-request")));
    served = log.filter((e) => e.type === "assistant").map((e) => e.message.model);
    effort = requests.map((e) => e.params.output_config?.effort);
    toolCalls = log.filter((e) => e.type === "assistant" && e.message.content.some((c: any) => c.type.includes("tool_use"))).length;
    must(log.filter((e) => e.type === "api-request-shape").every((e) => e.shape.tools.length === 0), "tools were offered");
  } else if (r.cli === "codex") {
    const log = find(`${home}/.codex/sessions`, "**/*.jsonl").flatMap(jsonl);
    const items = log.filter((e) => e.type === "response_item").map((e) => e.payload);
    const ctx = log.filter((e) => e.type === "turn_context").map((e) => e.payload);
    sent = JSON.stringify(items.filter((i) => i.type !== "reasoning"));
    served = ctx.map((c) => c.model);
    effort = ctx.map((c) => c.effort);
    toolCalls = items.filter((i) => /call|search/.test(i.type)).length;
  } else if (r.cli === "api") {
    const calls = r.turns.map((t) => JSON.parse(t.raw));
    sent = JSON.stringify(calls.map((c) => c.request));
    served = calls.map((c) => c.response.model);
    effort = calls.map((c) => c.request.reasoning_effort);
    toolCalls = calls.filter((c) => c.response.choices?.[0]?.message?.tool_calls?.length).length;
    r.id = r.id.split("#")[0]!; // compare the served model without the effort suffix
  } else if (r.cli === "opencode") {
    const db = new Database((r as any).console ? `${home}/data/opencode/opencode.db` : `${process.env.HOME}/.local/share/opencode/opencode.db`, { readonly: true });
    const s = r.turns[0]?.session ?? "";
    const rows = db.query("select type, data from session_message where session_id = ?").all(s) as { type: string; data: string }[];
    const state = db.query("select initial_values, current_values from instruction_state where session_id = ?").all(s);
    const replies = rows.filter((x) => x.type === "assistant").map((x) => JSON.parse(x.data));
    sent = JSON.stringify([state, rows.filter((x) => x.type !== "assistant")]);
    served = replies.map((a) => `${a.model.providerID}/${a.model.id}#${a.model.variant}`);
    effort = replies.map((a) => a.model.variant);
    toolCalls = replies.flatMap((a) => a.content).filter((c: any) => c.type === "tool").length;
    db.close();
  } else {
    for (const f of find(home, "antigravity-cli/conversations/*.db")) {
      const db = new Database(f);
      for (const { name } of db.query("select name from sqlite_master where type='table'").all() as { name: string }[])
        for (const row of db.query(`select * from "${name}"`).values())
          for (const v of row) sent += v instanceof Uint8Array ? Buffer.from(v).toString("latin1") : String(v);
      db.close();
    }
    if (sent.includes(r.id)) { served = [r.id]; effort = [r.id.split("-").pop()!]; }
    toolCalls = r.turns.flatMap((t) => t.raw.split("\n").filter(Boolean).map((l) => JSON.parse(l)))
      .filter((e) => e.event === "step_update" && !["user_input", "agent_response", "system_message"].includes(e.step_update.step_type)).length;
  }

  const leaks = [...new Set(sent.match(LEAK) ?? [])];
  must(sent.length > 0, "no stored record");
  must(leaks.length === 0, `leak: ${leaks.join(", ")}`);
  must(served.length > 0 && served.every((m) => m === r.id), `wrong model: ${served.join(", ")}`);
  const expected = r.id.match(/#(\w+)$/)?.[1] ?? "high";
  must(effort.length > 0 && effort.every((e) => e === expected), `wrong effort: ${effort.join(", ")}`);
  must(toolCalls === 0, `${toolCalls} tool calls`);
  return { ok: problems.length === 0, served: [...new Set(served)], effort: [...new Set(effort)], toolCalls, leaks, problems };
}
