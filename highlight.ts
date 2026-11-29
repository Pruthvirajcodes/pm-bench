// Builds highlight.html: every model's score per PM, with Kimi and Sarvam picked out.
import { readFileSync, writeFileSync } from "node:fs";

const dir = import.meta.dir;
const { averages, panel } = JSON.parse(readFileSync(`${dir}/results.json`, "utf8"));
const NAMES: Record<string, string> = { sol: "GPT-6.2 Sol", astra: "GPT-6.2 Astra", fable: "Claude Fable 5.2", opus: "Claude Opus 5.5",
  grok: "Grok 4.7", deepseek: "DeepSeek V4 Pro", glm: "GLM 5.3", kimi: "Kimi K3 (max)", kimipro: "Kimi K3.1 Pro", sarvam: "Sarvam 105B" };
const HIGHLIGHT = ["kimi", "kimipro", "sarvam"];
const FULL: Record<string, string> = { Vajpayee: "Atal Bihari Vajpayee", Manmohan: "Manmohan Singh", Nehru: "Jawaharlal Nehru",
  Shastri: "Lal Bahadur Shastri", Rao: "P. V. Narasimha Rao", Modi: "Narendra Modi", Desai: "Morarji Desai", Rajiv: "Rajiv Gandhi", Indira: "Indira Gandhi" };

const models = Object.keys(NAMES).filter((m) => averages[m]);
const pms = Object.keys(panel).sort((a, b) => panel[b] - panel[a]).map((p) => ({
  short: p, full: FULL[p], avg: panel[p],
  face: `data:image/jpeg;base64,${readFileSync(`${dir}/chart-assets/${p}.jpg`).toString("base64")}`,
  scores: Object.fromEntries(models.map((m) => [m, averages[m][p]])),
  ranks: Object.fromEntries(models.map((m) => [m, 1 + Object.values<number>(averages[m]).filter((v) => v > averages[m][p]).length])),
}));
const data = { pms, models: models.map((m) => ({ id: m, name: NAMES[m], on: HIGHLIGHT.includes(m), slot: HIGHLIGHT.indexOf(m) })) };
const html = readFileSync(`${dir}/highlight.template.html`, "utf8").replace("__DATA__", () => JSON.stringify(data).replaceAll("</script", "<\\/script"));
writeFileSync(`${dir}/highlight.html`, html);
console.log(`highlight.html ${Math.round(html.length / 1024)} KB`);
