# ARA 1109 · Mindful Eating Plan

**English** · [Português](README.pt-BR.md) · [Español](README.es.md)

![ARA 1109 Mindful Eating Plan demo](assets/demo.gif)

<img src="assets/logo.svg" alt="ARA 1109 logo" width="96" align="left">

**One small step a week toward calmer, more attentive meals — a
gradual habit plan with a meal calendar, built locally from the
habits you report today.**

ARA 1109 · Plano de Alimentação Consciente builds gradual plans for
mindful eating (family ARA 11xx). Tell it how your meals look today —
screen-free meals, meals with a vegetable, slow meals, home cooking,
regular meal times — plus a gentle goal and 1–12 weeks, and it
returns weekly steps (one new small habit per week, cumulative, such
as adding a vegetable, eating without a screen, or chewing slowly),
gentle practice targets, a 7-day meal calendar for each week and a
reflection prompt. It is about habits and attention at the table:
never a prescribed diet, calorie counting or weight targets.
Everything runs on your machine: no account, no telemetry, no
external network, zero dependencies (Node 22+ standard library only).

<br clear="left">

![Meal-calendar page with the weekly staircase](assets/print.png)

## What it does

- **Weekly steps, one at a time** — 16 habit steps across variety,
  attention, rhythm, kitchen and hydration, ranked by your biggest
  habit gap, your goal and focus areas; each week adds one step and
  keeps the previous ones.
- **Gentle practice targets** — each step starts at 2×/week and ramps
  up slowly (capped at 5×/week, or 3× if you have little time).
- **Meal calendar** — every week's practices are spread across the
  7 days and your meals per day (1–5), so no day carries everything.
- **Baseline habit coverage (0–100)** — a routine index from the
  habits you report, with a modest projected coverage at the end.
  Explicitly not a health score.
- **Reflection prompts and gentle notes** — one question per week,
  plus notes such as starting with a single screen-free meal.
- **Trilingual page** — sage-green/dark-cream meal calendar with a
  clickable weekly staircase; interface in English (default),
  Portuguese and Spanish, with the preference saved in your browser.

## Real example (deterministic demo)

```console
$ ./bin/ara1109 demo
ARA 1109 Mindful Eating Plan — demo (fictional person) (2026-12-17)
For: Alex (fictional) · goal: calmer-meals · 6 weeks · 3 meals/day
Baseline habit coverage: 37/100 → projected 64/100 (planning estimate, not a health score)

Weekly steps (one new habit per week, cumulative):
  week 1: + One screen-free meal [attention] · 2 practices · ~0 min/week · reflect: which-meal-felt-calmest
  week 2: + Fork down between bites [attention] · 4 practices · ~10 min/week · reflect: what-made-it-easy
  week 3: + Add one vegetable to a meal [variety] · 7 practices · ~20 min/week · reflect: what-got-in-the-way
  week 4: + Add a colour to the plate [variety] · 10 practices · ~33 min/week · reflect: one-flavour-you-noticed
  week 5: + Notice the first three bites [attention] · 14 practices · ~40 min/week · reflect: keep-or-adjust
  week 6: + Sit down to eat, plate on the table [attention] · 18 practices · ~53 min/week · reflect: who-could-join

Total practices: 55 · final active steps: 6 · categories: attention, variety
Notes: screens-at-table, one-step-at-a-time
```

![Practices per week in the demo plan](assets/grafico.svg)

## How to run

Requires Node 22+ (native TypeScript type stripping). No install,
no dependencies.

```console
./bin/ara1109 demo                        # offline demo (fictional person)
./bin/ara1109 demo --json                 # the same demo as JSON
./bin/ara1109 plan exemplo/plano.json     # build a plan from a JSON file
./bin/ara1109 plan exemplo/plano.json --json
./bin/ara1109 grafico                     # print assets/grafico.svg
./bin/ara1109 serve                       # http://127.0.0.1:11090/
./bin/ara1109 --version
make check                                # tests + deterministic chart diff
```

Input JSON (`exemplo/plano.json`):

```json
{"name": "Alex (fictional)", "weeks": 6, "goal": "calmer-meals", "mealsPerDay": 3, "minutesAvailablePerDay": 20, "focusAreas": ["attention", "variety"], "currentHabits": {"screenFreeMealsPerWeek": 1, "vegetableMealsPerWeek": 3, "slowMealsPerWeek": 2, "homeCookedMealsPerWeek": 4, "regularMealTimesPerWeek": 3}}
```

`goal` is one of `calmer-meals`, `more-variety`, `regular-rhythm`,
`home-kitchen`, `gentle-start`; `focusAreas` entries are among
`variety`, `attention`, `rhythm`, `kitchen`, `hydration`; habit
counts are meals per week (0–21).

## Local API

The server binds **only** to `127.0.0.1:11090`.

| Route | What it returns |
| --- | --- |
| `GET /` | Trilingual meal-calendar page (EN/PT/ES) |
| `GET /api/health` | `{"ok":true,"agente":"ara1109","porta":11090}` |
| `GET /api/demo` | The deterministic demo plan as JSON |
| `POST /api/plan` | A plan built from your JSON input (same shape as `exemplo/plano.json`) |

## Tests

```console
node --test tests/*.test.ts
```

Core plan tests (cumulative steps, ranking by habit gap, calendar
placement, gentle caps, validation), server tests (health contract,
demo, POST plan, error handling) and i18n tests (identical EN/PT/ES
key sets, every step translated, linked READMEs).

## Privacy

Local and private by design: the server listens only on
`127.0.0.1:11090`, there is no account, no telemetry and no external
network call, and your habits never leave your machine. The only
thing stored is your language preference, in your browser's
localStorage.

## Honest limits

This is a **habit plan only**. It does not diagnose anything, does
not prescribe a diet or meal plan, and sets no calorie, nutrient or
weight targets. It **does not replace a health professional or a
registered dietitian** — for personalised nutrition or any health
condition, talk to a qualified professional. If eating feels
difficult or distressing, please seek qualified support. The demo
person is fictional and the projected coverage is a planning
estimate, not a promised outcome.

## License

MIT — Copyright (c) 2026 allyxzs. See [LICENSE](LICENSE).
