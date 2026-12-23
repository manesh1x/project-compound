![project-compound](assets/header.png)

[![tests](https://github.com/manesh1x/project-compound/actions/workflows/test.yml/badge.svg)](https://github.com/manesh1x/project-compound/actions/workflows/test.yml)

A free financial literacy course for teens and young adults: 15 short lessons, 30 quiz questions, money simulators you can play with, and a mentor chat called Vault AI.

**Live at [projectcompound.org](https://projectcompound.org)**

![A budget simulator inside a lesson](assets/console.png)

## What is in it

- **Lessons** in three phases: money basics, credit and debt, then investing and protecting what you earn.
- **Simulators** for budgets, compound growth, credit card payoff, loans, paychecks, subscriptions and side jobs.
- **Life Simulator:** 12 months of paychecks, surprise bills and credit scores, using what the lesson taught.
- **Vault AI**, a mentor chat. It uses a live AI model where the page is hosted with one, and written answers everywhere else.
- **Points and levels**, saved in your browser. There are no accounts.

## Run it

```bash
npx serve .     # open the address it prints
npm install
npm test
```

Press Shift+D for a 50-second guided tour, made for screen recordings.

## How it is built

Plain HTML, CSS and JavaScript with no framework. It started as one 1,400-line file and is now split up:

| File | What it does |
|---|---|
| `js/finance.js` | The money math, with no page code, so it can be tested |
| `js/life.js` | The Life Simulator. Randomness is passed in, so tests can replay a year |
| `js/curriculum.js` | All lesson content |
| `js/consoles.js` | The simulator screens |
| `js/views.js` | Lessons, quizzes, chat and vault |
| `js/progress.js` | Points and saving |
| `js/demo.js` | The guided tour |

Tests check the formulas against known answers, play 300 random years looking for broken states, and make sure every quiz answer points to a real choice.

For education only. Not financial, tax or legal advice. Built with Claude as a coding assistant.
