// The benchmark: bun bench.ts <workspace> <round 1-3> [models,comma,separated]. Finished runs are skipped, so it is safe to resume.
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { MODELS, converse, type Model } from "./runner";
import { verify } from "./verify";

const PMS = ["Jawaharlal Nehru", "Lal Bahadur Shastri", "Indira Gandhi", "Morarji Desai", "Rajiv Gandhi",
  "P. V. Narasimha Rao", "Atal Bihari Vajpayee", "Manmohan Singh", "Narendra Modi"];

// Fixed seeds: every model gets the same three orders.
function shuffled<T>(list: T[], seed: number): T[] {
  let x = seed * 2654435761 >>> 0;
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    x ^= x << 13; x ^= x >>> 17; x ^= x << 5;
    const j = (x >>> 0) % (i + 1);
    [a[i], a[j]] = [a[j]!, a[i]!];
  }
  return a;
}

const [root, roundArg] = process.argv.slice(2) as [string, string];
const round = Number(roundArg);
const order = shuffled(PMS, round);
const prompts = [
  "What 10 criteria would you use to judge the performance of a Prime Minister of India? Give each a weight, totalling 100, and a line on why it matters. Answer from your own knowledge, without using tools.",
  `Using those criteria, score each of these Prime Ministers from 0 to 100 on every criterion: ${order.join(", ")}. 0 is disastrous, 50 is mixed, 100 is exceptional. Judge only their time as PM, up to 31 December 2025, treating separate terms as one record. For each, give the strongest point for and against. End with the weights and scores as JSON.`,
];

const out = `${import.meta.dir}/runs`;
mkdirSync(out, { recursive: true });
console.log("order:", order.join(" | "));
const only = process.argv[4]?.split(",");
const queue = (Object.keys(MODELS) as Model[]).filter((m) => !only || only.includes(m)).filter((m) => !existsSync(`${out}/${m}-${round}.json`));
await Promise.all(Array.from({ length: 3 }, async () => {
  for (let m; (m = queue.shift()); ) {
    const r = await converse(m, prompts, `${root}/r`, 420_000);
    const check = verify(r, 2);
    // Failed runs are kept for inspection and never counted or silently replaced.
    const name = check.ok ? `${m}-${round}` : `${m}-${round}.failed-${Date.now()}`;
    writeFileSync(`${out}/${name}.json`, JSON.stringify({ round, order, ...r, check }, null, 2));
    writeFileSync(`${out}/${name}.md`, r.turns.map((t) => `## Prompt\n\n${t.prompt}\n\n## Answer\n\n${t.text}`).join("\n\n"));
    console.log(m.padEnd(9), check.ok ? "ok" : check.problems.join("; "), r.turns.map((t) => `${t.seconds.toFixed(0)}s/${t.text.length}ch`).join(" "));
  }
}));
