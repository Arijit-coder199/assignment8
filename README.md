# Ledgerly — Expense Tracker SPA (Assignment 8)

A responsive Expense Tracker Single Page Application built with **React**, **Vite**, **Tailwind CSS**, **Recharts**, and **Lucide React**.

## Features Implemented

- **Add & Edit Transactions**: Record expenses and income with quick-amount chips, custom categories, payment method, date, and optional notes.
- **Delete with Undo**: Delete any transaction from the ledger with instant 5-second undo recovery toast.
- **Monthly Summary & Budget Tracking**: View Net Balance, Total Income, Total Expenses, Savings Rate, Daily Average Spend, Top Spending Category, month-over-month deltas, and an editable monthly budget utilization bar.
- **Search, Filter & Sort**: Filter by month (or All Months), transaction type (`All` / `Expenses` / `Income`), category, live keyword search, and sort order (`Newest`, `Oldest`, `Highest Amount`, `Lowest Amount`).
- **Interactive Analytics Charts**:
  - **Income vs Expense Bar Chart**: Monthly cashflow comparison with a Weekly breakdown toggle for selected months.
  - **Expenses by Category Pie (Donut) Chart**: Interactive breakdown with center summary and click-to-filter category slices and legend.
  - **Per-Day Expenses Trend Line Chart**: Continuous daily spending curve with average spend reference line and peak day highlight.
- **Export CSV**: Downloads RFC-4180 compliant, UTF-8 BOM encoded CSV files of the currently filtered transactions.
- **Persistent Storage**: Automatically persists transactions, monthly budget target, currency preference, and theme (`light` / `dark`) in `localStorage`.

## Local Development

```bash
npm install
npm run dev
```

## Lint & Production Build

```bash
npm run lint
npm run build
```
