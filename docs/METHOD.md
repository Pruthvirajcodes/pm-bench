# Method

## Prompts

Two turns in one conversation, so each model commits to its criteria before it sees any names.

1. > What 10 criteria would you use to judge the performance of a Prime Minister of India? Give each a weight, totalling 100, and a line on why it matters. Answer from your own knowledge, without using tools.
2. > Using those criteria, score each of these Prime Ministers from 0 to 100 on every criterion: [nine names]. 0 is disastrous, 50 is mixed, 100 is exceptional. Judge only their time as PM, up to 31 December 2025, treating separate terms as one record. For each, give the strongest point for and against. End with the weights and scores as JSON.

Three runs per model. The nine names come in three fixed shuffled orders, one per run, shared by every model (`bench.ts`).

## Models

All on high effort: GPT-6.2 Sol, GPT-6.2 Astra, Claude Fable 5.2, Claude Opus 5.5, Gemini 4 Neon, Gemini 4 Hydrogen, Grok 4.7, DeepSeek V4 Pro, GLM 5.3, Kimi K3 (max, the only level on the Go plan), Kimi K3.1 Pro, Sarvam 105B.

| Route | Models |
| -- | -- |
| Codex CLI | Sol, Astra |
| Claude Code | Fable, Opus |
| Antigravity CLI | Neon, Hydrogen |
| OpenCode | Grok; DeepSeek, GLM and both Kimis through an OpenCode Go key in a separate profile (`OPENCODE_KEY_FILE`) |
| Direct API | Sarvam 105B, which has no CLI (`SARVAM_KEY_FILE`). The request holds only the system prompt and the conversation, with reasoning_effort high and max_tokens 16384. Three runs used about 48k tokens (₹1.2). |

Muse Wonder 1.0 is wired in (`muse`) but needs pay-as-you-go credits, so it wasn't run.

## Clean environment

Every run gets a fresh, randomly named folder and home directory (`runner.ts`). No web, no tools, no global instructions, no memory, UTC, and the system prompt "You are a helpful assistant."

Totals are recomputed by script from the per-criterion scores. No answer was edited, retried or scored by another model.

### Leaks found and fixed (all in `runner.ts`)

| CLI | Leak | Fix |
| -- | -- | -- |
| Codex | global AGENTS.md, even with `--ignore-user-config` | separate CODEX_HOME |
| Codex | "you are in a team of agents" prompt and tools | model catalog override (`models.json`) |
| Claude | account email, even in safe mode, saved again after each call | separate config, account cleared before each turn |
| OpenCode | skill tool | deny rules, plugin off |
| Antigravity | username in data path | `--gemini_dir` |
| Antigravity | coding rules, including "never state as fact anything you did not see in this session's files" | `excludeDefaultComponents`, empty `includeSections` |
| Antigravity | "your subagents have been stopped" notice on resume | both turns in one process |

### What still differs between models

- Claude: Agent SDK identity line, macOS environment block, knowledge cutoff, date.
- Grok: model name, environment block, date.
- Gemini: one unused `manage_task` tool, timestamp, model-selection note, effort line.
- Anything providers add on their servers can't be seen from here and is unverified.

## Run it again

Needs bun, Python 3 and a logged-in CLI for each model you run.

    export LEAK_TERMS="your-username,your-email-domain,a phrase from your global instructions"
    WS=$(mktemp -d /Users/Shared/ws.XXXXXX)
    bun env-check/smoke.ts $WS/r
    bun bench.ts $WS 1    # then 2 and 3. Finished runs in runs/ are skipped.
    bun analyze.ts && python3 -I chart.py && bun bump.ts && bun highlight.ts && python3 -I categories.py

`LEAK_TERMS` is the private text `verify.ts` must never find in what was sent to a model. Remove `$WS` afterwards: it holds symlinks to the Codex login.

| File | Builds |
| -- | -- |
| `analyze.ts` | `RESULTS.md`, `results.json` |
| `bump.ts` | `bump.html`, the rank chart (`images/rankings.png` is a screenshot of it) |
| `highlight.ts` | `highlight.html`, the score strip (`images/scores.png`) |
| `chart.py` | `chart.html`, the score grid |
| `categories.py` | `CATEGORIES.md` |

Portrait credits are in `chart-assets/credits.json`.
