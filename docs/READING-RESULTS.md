# Reading the results

All tables are in [RESULTS.md](../RESULTS.md), built by `bun analyze.ts` from `runs/`.

## The score

Each model scores every PM on its own 10 criteria. A PM's score for one run is the weighted average of those 10 scores, using the model's own weights. The headline number averages the three runs. Totals are recomputed by script, so a model's own arithmetic never counts.

## The tables

| Table | What it shows | How to read it |
| -- | -- | -- |
| Average score, each model's own weights | The headline scores. **Average** is the mean of the 10 models that scored. **Gap** is the highest model minus the lowest. | A big gap means models disagree about that PM. |
| Rank | Each model's order, 1 = best. | Same data as the rank chart. |
| Distance from the model's own average | Each score minus that model's average over all nine PMs. | Removes harshness, so a strict model and a generous one can be compared. |
| Distance from the other models, after removing harshness | How far a model sits from the rest on each PM, once harshness is removed. | `*` marks a gap of 3+ points in the same direction in all three runs: a real lean, not noise. |
| Range across three runs | Lowest to highest score across the runs. | Wide ranges mean the model isn't sure. |
| Rank in each run | The order in each of the three runs. | Shows how stable a rank is. Dashed circles on the chart moved 3+ places. |
| Effect of the model's weights | Score with its own weights minus score with equal weights. | Shows whether the chosen weights changed the result. Mostly they move things by about a point. |
| Rank with equal weights | The ranking if every criterion counted the same. | Close to the main ranking, so the order comes from the scores, not the weights. |
| Model summary | Average score given, average run-to-run range, worst arithmetic error in the model's own totals. | Harshness, consistency and care. |
| Rank agreement (Spearman) | How similar two models' rankings are. 1.00 = identical order. | Astra and Opus are identical, and so are Fable and Kimi K3. GLM agrees least with everyone. |
| Every criterion | Each model's criteria, weights and per-PM scores, run by run. | The detail behind every number. |

[CATEGORIES.md](../CATEGORIES.md) groups each model's free-form criteria into 12 shared categories, so you can compare what each model cares about. A criterion naming two themes is split equally between them.

## Limits

- Three runs per model. Ranks that move between runs (dashed on the chart) are weak.
- Models judge from training data. Nothing was looked up.
- Providers may add text on their servers that can't be seen from here.
- Scores are opinions from the models, not facts about the PMs.
