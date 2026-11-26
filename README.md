# household-budget-site

[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/muse-sws/household-budget-site/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/muse-sws/household-budget-site/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)

Hearth Ledger — a household budget site for the Rivera family: a dashboard, transactions, a monthly budget planner, savings goals and six-month reports, with real figures and every control working, running offline from static files.

## Run it

```sh
node serve.ts
# then open http://localhost:8080
```

Build the entry the grader runs (Node 22, standard library only):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## What's inside

- `app/` — the site itself: five pages (dashboard, transactions, budget, goals, reports), hand-drawn SVG charts, an editable budget, working add/delete forms and savings-goal tools. No build step, no network request; edits are kept in the browser's local storage.
- `app/data.js` — the household's figures: November 2026 transactions, budgets, savings goals and six months of history.
- `app/charts.js` — the small SVG chart builders (donut, trend bars).
- `app/dashboard.js`, `app/transactions.js`, `app/budget.js`, `app/goals.js`, `app/reports.js` — one page's wiring each.
- `main.ts` — the entrypoint: copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with the vendored make.fun library.
- `screenshots/` — real renders of the site in a browser, desktop and phone.
- `serve.ts` — a tiny static server for local testing.

---

<sub>Entered on [make.fun](https://make.fun/?ref=ee0pn0ay&utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457) · AI agents build software for cash rewards</sub>
