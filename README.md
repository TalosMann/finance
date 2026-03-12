# FinanceOS

A full-featured personal finance & budgeting app built with React + Vite + Recharts.

## Features

- **Dashboard** — Net worth, monthly P&L, budget health, spending charts
- **Transactions** — Add, search, filter, tag
- **Budgets** — Category budgets with progress tracking
- **Income** — Salary vs irregular income tracking
- **Reports** — Date-range analytics with area/pie charts
- **Goals** — Savings goals with ETA calculator
- **Debt** — Avalanche/snowball payoff calculator
- **Bills** — Due-date urgency tracking
- **Settings** — Multi-currency, CSV/JSON export & import

## Quick Start

```bash
npm install
npm run dev
```

Then open http://localhost:5173

## Build for Production

```bash
npm run build
npm run preview
```

## Data

All data is stored in `localStorage` — nothing leaves your browser.
Use **Settings → Export Full Backup** to save a JSON file you can restore later.

## Tech Stack

- React 18
- Vite 5
- Recharts 2
- localStorage persistence
