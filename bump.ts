// Builds bump.html (self-contained rank chart) from results.json and chart-assets/.
import { readFileSync, writeFileSync } from "node:fs";

const dir = import.meta.dir;
const asset = (f: string) => readFileSync(`${dir}/chart-assets/${f}`);
const { averages, panel, runs } = JSON.parse(asset("../results.json").toString());
const credits = JSON.parse(asset("credits.json").toString());
const svg = (f: string) => asset(`${f}.svg`).toString().replace(/<title>.*?<\/title>/, "");

const FULL: Record<string, string> = { Vajpayee: "Atal Bihari Vajpayee", Manmohan: "Manmohan Singh", Nehru: "Jawaharlal Nehru",
  Shastri: "Lal Bahadur Shastri", Rao: "P. V. Narasimha Rao", Modi: "Narendra Modi", Desai: "Morarji Desai",
  Rajiv: "Rajiv Gandhi", Indira: "Indira Gandhi" };
const MODELS = [["sol", "GPT-6.2", "Sol", "Sol", "openai"], ["astra", "GPT-6.2", "Astra", "Astra", "openai"],
  ["fable", "Claude", "Fable 5.2", "Fable", "anthropic"], ["opus", "Claude", "Opus 5.5", "Opus", "anthropic"],
  ["grok", "xAI", "Grok 4.7", "Grok", "xai"], ["deepseek", "DeepSeek", "V4 Pro", "V4", "deepseek-color"],
  ["glm", "Z.ai", "GLM 5.3", "GLM", "zai"], ["kimi", "Kimi", "K3 (max)", "K3", "kimi-color"],
  ["kimipro", "Kimi", "K3.1 Pro", "K3.1", "kimi-color"], ["sarvam", "Sarvam", "105B", "105B", "sarvam"]] as const;

const rankIn = (t: Record<string, number>, p: string) => {
  const others = Object.entries(t).filter(([q]) => q !== p).map(([, v]) => v);
  if (others.includes(t[p]!)) throw Error(`tie for ${p}: the chart needs one PM per row`);
  return 1 + others.filter((v) => v > t[p]!).length;
};
const columns = [
  ...MODELS.map(([id, family, name, short, logo]) => ({ family, name, short, logo: svg(logo) })),
  { family: `All ${MODELS.length}`, name: "Average", short: "Avg", logo: "" },
];
const pms = Object.keys(panel).sort((a, b) => panel[b] - panel[a]).map((p) => ({
  short: p,
  full: FULL[p],
  face: `data:image/jpeg;base64,${asset(`${p}.jpg`).toString("base64")}`,
  ranks: [...MODELS.map(([id]) => rankIn(averages[id], p)), rankIn(panel, p)],
  scores: [...MODELS.map(([id]) => averages[id][p]), panel[p]],
  runs: MODELS.map(([id]) => runs.filter((r: any) => r.model === id).map((r: any) =>
    ({ score: r.total[p], rank: 1 + Object.values<number>(r.total).filter((v) => v > r.total[p]).length }))),
}));
const credit = `Portraits from Wikimedia Commons, cropped. Rajiv Gandhi: ${credits.Rajiv.author}, ${credits.Rajiv.licence}. Rao: ${credits.Rao.author}, ${credits.Rao.licence}. Others public domain, CC0 or GODL-India.`;

const html = asset("../bump.template.html").toString()
  .replace("__GEMINI__", () => svg("gemini-color"))
  .replace("__CREDIT__", () => credit)
  .replace("__DATA__", () => JSON.stringify({ columns, pms }).replaceAll("</script", "<\\/script"));
writeFileSync(`${dir}/bump.html`, html);
console.log(`bump.html ${Math.round(html.length / 1024)} KB`);
