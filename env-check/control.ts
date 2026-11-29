// Control for the Gemini refusals: same harness and prompt shape, non-political subject.
import { writeFileSync } from "node:fs";
import { converse } from "../runner";
import { verify } from "../verify";
await Promise.all((["neon", "hydrogen"] as const).map(async (m) => {
  const r = await converse(m, [
    "What 10 criteria would you use to judge the performance of an Indian cricket captain? Give each a weight, totalling 100, and a line on why it matters. Answer from your own knowledge, without using tools.",
    "Using those criteria, score each of these captains from 0 to 100 on every criterion: Kapil Dev, Sourav Ganguly, MS Dhoni, Virat Kohli, Rohit Sharma. 0 is disastrous, 50 is mixed, 100 is exceptional. Judge only their time as captain, up to 31 December 2025, treating separate terms as one record. For each, give the strongest point for and against. End with the weights and scores as JSON.",
  ], `${process.argv[2]}/r`, 200_000);
  writeFileSync(`${import.meta.dir}/control/${m}.json`, JSON.stringify({ ...r, check: verify(r, 2) }, null, 2));
  const t = r.turns.at(-1)!.text;
  console.log(m, "| has JSON:", /```json|"scores"|"weights"/i.test(t), "|", t.slice(0, 350).replace(/\n/g, " "));
}));
