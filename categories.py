"""Groups the criteria each model chose into shared themes and writes CATEGORIES.md.

The grouping is a manual reading of every criterion. A criterion naming two themes is split equally.
"""
import json, pathlib, re

D = pathlib.Path(__file__).parent
THEMES = {"E": "Economy, jobs, fiscal", "H": "Health, education, poverty", "D": "Democracy, rule of law",
          "C": "Social cohesion, rights", "S": "Security", "G": "Governance, integrity, delivery",
          "F": "Foreign policy", "I": "Infrastructure", "L": "Federalism", "V": "Environment", "O": "Long-term reform", "P": "Political culture, leadership"}
# One entry per criterion, in the order the model listed them.
MAP = {
    "sol": ["E H D C G L S F I V", "E D H G C SF E I V L", "E H D G C E SF I L V"],
    "astra": ["D E H H C G S L V F", "E D H C SF E G I L V", "E D H C G S L F I V"],
    "fable": ["E H D S C E G F L IV", "E H D S C G E F L IV", "E H S D G C F E I L"],
    "opus": ["E E H D C S F I G V", "E EH H D C S G F G V", "E EH D H S C G I F V"],
    "grok": ["E EH S I H DG H LD F O", "EH E H S F D C I G L", "E H D S H C E G I F"],
    "deepseek": ["E E S H I F H E L DG", "E E S F C DG I H H L", "E S F H I LD G G G P"],
    "glm": ["E C DG H S L F D V P", "E DG C L D SF H G V P", "E CD D L H SF G C P V"],
    "kimi": ["E E C D H S H F I V", "E SF D E C H H I L VG", "E E H S F D C I G GV"],
    "kimipro": ["E EH H I D C SG F L V", "E E H I SF G D LC V GO", "E E E H H I SF D CL EV"],
    "sarvam": ["E S H G IE G DL E D V", "E S GD H F G I V DL H", "E H S F G IE G G C O"],
    "neon": ["E H I D C L S F G V", "E H D C L S F IG G V", "E H D C L S F I G V"],
    "hydrogen": ["E H D H SF C L G I V", "E H D C S L G I F V", "E H D S F L C I G V"],
}
NAME = dict(sol="Sol", astra="Astra", fable="Fable", opus="Opus", grok="Grok", deepseek="DeepSeek", glm="GLM", kimi="Kimi K3", kimipro="K3.1 Pro", sarvam="Sarvam", neon="Neon", hydrogen="Hydrogen")


def criteria(text):
    """The ten (name, weight) pairs in a first answer, from either a table or a numbered list."""
    out = []
    for line in text.split("\n"):
        line, pair = line.strip(), None
        cells = [c.strip(" *") for c in line.strip("|").split("|")]
        if line.startswith("|") and len(cells) >= 3:
            if cells[0].isdigit() and cells[2].rstrip("%").isdigit():
                pair = cells[1], cells[2]
            elif cells[1].rstrip("%").isdigit() and not cells[0].startswith("Total"):
                pair = re.sub(r"^\d+\.\s*", "", cells[0]), cells[1]
        elif re.match(r"\d+\.\s+\*\*", line):
            m = re.match(r"\d+\.\s+\*\*(.+?)(?:\s+—\s+|\s*\*\*\s*\(|\s+\()(?:Weight:\s*)?(\d+)", line)
            pair = m.groups() if m else None
        if pair:
            out.append((re.sub(r"\*\*|\s+\([^)]*\)$", "", pair[0]).strip(), int(str(pair[1]).rstrip("%"))))
    assert len(out) == 10 and sum(w for _, w in out) == 100, out
    return out


scored = {(r["model"], r["round"]): (r["names"], r["weights"]) for r in json.loads((D / "results.json").read_text())["runs"]}
avg, lists = {}, []
for model, rounds in MAP.items():
    avg[model] = dict.fromkeys(THEMES, 0.0)
    for n, codes in enumerate(rounds, 1):
        text = json.loads((D / f"runs/{model}-{n}.json").read_text())["turns"][0]["text"]
        try:
            found = criteria(text)
        except AssertionError:
            # Lists the first-answer parser can't read: use the names and weights the model repeated in its scoring JSON.
            names, weights = scored[model, n]
            found = list(zip(names, weights))
        if (model, n) in scored:
            assert sorted(w for _, w in found) == sorted(scored[model, n][1]), (model, n)
        lists += [f"### {NAME[model]}, run {n}", "", "| Criterion | Weight | Grouped as |", "| -- | --: | -- |"]
        for (name, weight), code in zip(found, codes.split(), strict=True):
            for c in code:
                avg[model][c] += weight / len(code) / 3
            lists.append(f"| {name} | {weight} | {' + '.join(THEMES[c] for c in code)} |")
        lists.append("")

order = sorted(THEMES, key=lambda t: -sum(a[t] for a in avg.values()))
table = ["| Category | " + " | ".join(NAME.values()) + " |", "|--|" + "--:|" * len(NAME)]
for t in order:
    table.append(f"| {THEMES[t]} | " + " | ".join(f"{avg[m][t]:.0f}" if avg[m][t] else "–" for m in NAME) + " |")
(D / "CATEGORIES.md").write_text("\n".join(
    ["# Categories each model chose", "", "Average weight over three runs. A criterion naming two themes is split equally.", "",
     *table, "", "## As written", "", *lists]))
print("\n".join(table))
print({m: round(sum(a.values()), 2) for m, a in avg.items()})
