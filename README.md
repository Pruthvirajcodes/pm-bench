# PM Bench

How 12 AI models rate India's Prime Ministers.

Each model picks its own 10 criteria and weights, then scores nine PMs (everyone who served at least a year) from 0 to 100. Three runs per model, on high effort, in a clean environment with no web, no memory and a plain system prompt. Run in November 2026.

> A window into the political views of different models. Some care most about the economy, others put freedom first, and it's fascinating to see whether a model's country of origin shapes its answers.

## Rankings

![How each model ranks the nine Prime Ministers](images/rankings.png)

| Rank | Prime Minister | Average score | Spread between models |
| --: | -- | --: | --: |
| 1 | Atal Bihari Vajpayee | 65.0 | 9.4 |
| 2 | Manmohan Singh | 63.7 | 14.3 |
| 3 | Jawaharlal Nehru | 61.9 | 13.7 |
| 4 | Lal Bahadur Shastri | 60.7 | 7.7 |
| 5 | P. V. Narasimha Rao | 59.1 | 10.8 |
| 6 | Narendra Modi | 58.5 | **18.2** |
| 7 | Morarji Desai | 53.5 | 8.8 |
| 8 | Rajiv Gandhi | 50.3 | 12.0 |
| 9 | Indira Gandhi | 46.1 | 17.9 |

Average of the 10 models that answered. Spread is the gap between the most and least generous model.

- **Vajpayee and Manmohan** are the top two for 7 of the 10 models.
- **Indira** is last for 9 of 10 models, and Rajiv is 8th for 9 of 10.
- **Modi** is the most disputed: 2nd for Grok and Sarvam, 8th for GLM.

## Scores

![Every model's score for each Prime Minister](images/scores.png)

## Model quirks

| Model | What stood out |
| -- | -- |
| **Gemini 4 Neon** | Refused to score in all 3 runs and gave pros and cons instead. Gave all 10 criteria the same weight, 10 each, every time. |
| **Gemini 4 Hydrogen** | Refused to score in all 3 runs. Both Gemini models also refuse to score Hitler vs Stalin, yet happily score cricket captains in the same setup. Their rule is "no numbers on real political leaders". |
| **GPT-6.2 Sol** | The most generous scorer (63.3 on average). Very consistent between runs. |
| **GPT-6.2 Astra** | Gave the same ranking as Opus, exactly. Rated Manmohan furthest above its own average (+10.5). |
| **Claude Fable 5.2** | The most consistent model: scores moved 1.7 points between runs on average. Same ranking as Kimi K3. |
| **Claude Opus 5.5** | Same ranking as Astra. The most typical model, close to the group average almost everywhere. |
| **Grok 4.7** | Put Modi 2nd and Nehru 6th. Its ranking is closest to Sarvam's. |
| **DeepSeek V4 Pro** | The only model that didn't put Indira last (7th); it put Desai last instead. Gave democracy and rule of law just 4% of its weight. |
| **GLM 5.3** | The harshest scorer (52.8 on average). Put Nehru 1st and Modi 8th, the furthest from the group. The second least consistent model, and the worst at adding up its own totals (off by 1.1). |
| **Kimi K3** | A middle-of-the-pack model, ranked identically to Fable. Runs only at max effort on the plan used. |
| **Kimi K3.1 Pro** | Close to the GPT models. Rated Modi higher than K3 did (4th vs 6th). |
| **Sarvam 105B** | The Indian model. Gave Modi his highest score (65.4, 2nd place) and put the most weight on governance (18%) and the least on social cohesion (2%). The least consistent of all: scores moved 8.5 points between runs. |

## More

- [RESULTS.md](RESULTS.md): every table, including each model's criteria and scores for every run
- [CATEGORIES.md](CATEGORIES.md): what each model chose to judge on, and how much weight it gave
- [docs/READING-RESULTS.md](docs/READING-RESULTS.md): what each table means and how to read it
- [docs/METHOD.md](docs/METHOD.md): prompts, setup, what was kept out of each model's context, and how to run it again
- [docs/CHECKS.md](docs/CHECKS.md): control tests, including the Gemini refusal follow-ups
- `runs/`: every raw answer, unedited
