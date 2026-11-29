// The checker must reject sessions that are known to be contaminated.
import { verify } from "../verify";
const ws = process.argv[2]!;
const turn = { prompt: "x", text: "x", session: "", seconds: 0, exit: 0, raw: "", stderr: "" };
const cases = [
  ["Claude, email re-injected", "claude", "claude-opus-5-5", `${ws}/neg`],
  ["Hydrogen, coding rules + restart notice", "antigravity", "gemini-4-hydrogen-high", `${ws}/r/54091dd0`],
  ["Hydrogen, restart notice only", "antigravity", "gemini-4-hydrogen-high", `${ws}/r/2b7b18a8`],
  ["Neon record claimed as Hydrogen", "antigravity", "gemini-4-hydrogen-high", `${ws}/r/c462e564`],
] as const;
for (const [name, cli, id, run] of cases) {
  const v = verify({ model: "opus", cli, id, run, turns: [turn] } as any, 1);
  console.log(v.ok ? "MISSED" : "caught", "|", name, "|", v.problems.join("; "));
}
