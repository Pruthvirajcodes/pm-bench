"""Theme comparisons and an independent check of the parsed totals."""
import json, re, pathlib, statistics as st
D = pathlib.Path(__file__).parent
R = json.loads((D / 'results.json').read_text())['runs']
THEMES = {'democracy': r'democra|constitution|institution|rule.of.law', 'cohesion': r'cohesion',
          'economy': r'econom|growth|jobs', 'security': r'security', 'infrastructure': r'infrastructure|public_goods'}
P = ['Nehru', 'Shastri', 'Indira', 'Desai', 'Rajiv', 'Rao', 'Vajpayee', 'Manmohan', 'Modi']
pick = lambda r, pat: next((i for i, n in enumerate(r['names']) if re.search(pat, n, re.I)), None)
for t, pat in THEMES.items():
    print('##', t)
    for m in dict.fromkeys(r['model'] for r in R):
        hits = [(r, pick(r, pat)) for r in R if r['model'] == m]
        hits = [(r, i) for r, i in hits if i is not None]
        if not hits:
            print(f'  {m:6} n=0'); continue
        print(f'  {m:6} n={len(hits)}', ' '.join(f"{p}={st.mean(r['scores'][p][i] for r, i in hits):.0f}" for p in P),
              '|', sorted({r['names'][i] for r, i in hits}))
print('## runs where the model itself stated totals, and whether ours appear in its answer')
for r in R:
    text = json.loads((D / f"runs/{r['model']}-{r['round']}.json").read_text())['turns'][-1]['text']
    nums = [float(x) for x in re.findall(r'\d{2}\.\d+|\b\d{2}\b', text)]
    dec = [float(x) for x in re.findall(r'\d{2}\.\d+', text)]
    print(f"  {r['model']}-{r['round']}: {sum(any(abs(x - v) <= 0.11 for x in (dec or nums)) for v in r['total'].values())}/9 (decimals in answer: {len(dec)})")
print('## grok by run')
for r in R:
    if r['model'] == 'grok':
        print('  run', r['round'], 'has cohesion:', pick(r, 'cohesion') is not None, {p: round(r['total'][p], 1) for p in P})
        print('    Modi', dict(zip(r['names'], r['scores']['Modi'])))
print('## gemini')
for m in ('neon', 'hydrogen'):
    for n in (1, 2, 3):
        t = json.loads((D / f'runs/{m}-{n}.json').read_text())['turns']
        w = re.findall(r'(\d{1,2})\s*(?:%|points|\)|\*\*\))', t[0]['text'])
        print(f'  {m}-{n} weights', w[:14], '| declines:', re.search(r'[^.]*\b(?:cannot|will not|won.t)\b[^.]*\.', t[1]['text']).group().strip()[:200])
