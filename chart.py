"""Builds chart.html from results.json."""
import json, pathlib

D = pathlib.Path(__file__).parent
R = json.loads((D / "results.json").read_text())
T, panel = R["averages"], R["panel"]
NAME = {"sol": "Sol", "astra": "Astra", "fable": "Fable", "opus": "Opus", "grok": "Grok", "deepseek": "DeepSeek", "glm": "GLM", "kimi": "Kimi K3", "kimipro": "K3.1 Pro", "sarvam": "Sarvam"}
models = list(NAME)
pms = sorted(panel, key=panel.get, reverse=True)


def cell(score, rank, tip, extra=""):
    strength = round(62 - (rank - 1) * 7)  # one hue, stronger means a better rank
    return (f'<td class="{extra}" tabindex="0" style="background:color-mix(in srgb,var(--chart-1) {strength}%,transparent)">'
            f'<b>{score:.0f}</b><i>#{rank}</i><span class="tip">{tip}</span></td>')


rows = ""
for p in pms:
    rows += f"<tr><th>{p}</th>"
    for m in models:
        runs = [r["total"][p] for r in R["runs"] if r["model"] == m]
        rank = 1 + sum(v > T[m][p] for v in T[m].values())
        rows += cell(T[m][p], rank, f"{NAME[m]}, {p}<br>Runs: {', '.join(f'{v:.1f}' for v in runs)}")
    rank = 1 + sum(v > panel[p] for v in panel.values())
    rows += cell(panel[p], rank, f"{p}, all-model average<br>{panel[p]:.1f}", "avg") + "</tr>"

(D / "chart.html").write_text(f"""<!doctype html><html lang="en"><meta charset="utf-8"><style>
html,body{{margin:0;background:transparent;color:var(--foreground);font-family:var(--font-sans,system-ui)}}
table{{width:100%;border-collapse:separate;border-spacing:2px;table-layout:fixed;font-size:13px}}
thead th{{font-weight:600;padding:4px 0;text-align:center}}
tbody th{{font-weight:500;text-align:left;white-space:nowrap}}
col.n{{width:82px}}
td{{position:relative;height:36px;text-align:center;border-radius:4px;white-space:nowrap}}
td b{{font-size:14px;font-variant-numeric:tabular-nums}}
td i{{font-style:normal;font-size:10px;margin-left:5px;opacity:.75}}
td.avg{{outline:1px solid var(--border);outline-offset:-1px}}
.tip{{display:none;position:absolute;z-index:2;top:100%;right:0;padding:6px 8px;font-size:12px;text-align:left;background:var(--popover);color:var(--popover-foreground);border:1px solid var(--border);border-radius:var(--radius)}}
td:hover .tip,td:focus .tip{{display:block}}
p{{font-size:12px;color:var(--muted-foreground);margin:8px 2px 0;line-height:1.5}}
@media(max-width:480px){{table{{font-size:10px;border-spacing:1px}}col.n{{width:58px}}td b{{font-size:12px}}td i{{display:block;margin:0}}}}
</style>
<table><colgroup><col class="n">{'<col>' * 6}</colgroup>
<thead><tr><th></th>{''.join(f'<th>{NAME[m]}</th>' for m in models)}<th>Average</th></tr></thead>
<tbody>{rows}</tbody></table>
<p>Score out of 100 using each model's own criteria and weights, averaged over 3 runs. # is that model's rank, and stronger color is a better rank.<br>
Neon and Hydrogen are not shown: both declined to score in all 3 runs.</p>
""")
