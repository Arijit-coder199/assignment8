import {
  ArrowDownRight,
  ArrowUpRight,
  Check,
  Pencil,
  PiggyBank,
  TrendingDown,
  TrendingUp,
  Wallet,
} from 'lucide-react'
import { useState } from 'react'
import { formatCurrency, formatMonthLabel } from '../utils/formatters'
import CategoryIcon from './CategoryIcon'

function DeltaBadge({ delta, invertColors = false }) {
  if (delta === null || delta === undefined || Number.isNaN(delta)) return null
  const isPositive = delta >= 0
  const isGood = invertColors ? !isPositive : isPositive

  return (
    <span
      className={`inline-flex items-center gap-0.5 rounded-full px-2 py-0.5 text-[11px] font-semibold tabular-nums ${
        isGood
          ? 'bg-[#EAF5F0] text-[#116448] dark:bg-[#132921] dark:text-[#5FD1A8]'
          : 'bg-[#FCEEEA] text-[#9E3123] dark:bg-[#2E1714] dark:text-[#F09285]'
      }`}
    >
      {isPositive ? (
        <TrendingUp className="h-3 w-3" />
      ) : (
        <TrendingDown className="h-3 w-3" />
      )}
      {isPositive ? '+' : ''}
      {delta.toFixed(1)}% vs prev
    </span>
  )
}

export default function SummaryCards({
  summary,
  selectedMonth,
  currency,
  monthlyBudget,
  onUpdateBudget,
}) {
  const [editingBudget, setEditingBudget] = useState(false)
  const [budgetDraft, setBudgetDraft] = useState(String(monthlyBudget || ''))

  const periodLabel = formatMonthLabel(selectedMonth)
  const budgetPct = monthlyBudget > 0 ? (summary.expense / monthlyBudget) * 100 : 0
  const clampedPct = Math.min(100, Math.max(0, budgetPct))
  const budgetOver = monthlyBudget > 0 && summary.expense > monthlyBudget
  const remainingBudget = monthlyBudget - summary.expense

  const handleSaveBudget = (e) => {
    e.preventDefault()
    const parsed = Number(budgetDraft)
    if (Number.isFinite(parsed) && parsed > 0) {
      onUpdateBudget(Math.round(parsed))
    }
    setEditingBudget(false)
  }

  return (
    <section aria-label="Monthly Financial Summary" className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#176B53] dark:text-[#45C496]">
            Monthly Summary
          </p>
          <h1 className="mt-0.5 text-2xl font-bold tracking-tight text-[#191815] sm:text-3xl dark:text-[#F4F1EA]">
            {periodLabel} Overview
          </h1>
        </div>
        <p className="text-xs font-medium text-[#6B655C] dark:text-[#9E978D]">
          {summary.totalCount} transaction{summary.totalCount === 1 ? '' : 's'} recorded
          {selectedMonth !== 'ALL' ? ` · ${summary.activeDays} active days tracked` : ''}
        </p>
      </div>

      {/* 4 KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {/* Net Balance */}
        <div className="rounded-2xl border border-[#E4DFD5] bg-white p-5 shadow-[0_1px_2px_rgba(25,24,21,0.04)] transition hover:border-[#CFC7B9] dark:border-[#2E2B26] dark:bg-[#1A1917] dark:hover:border-[#443F38]">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wide text-[#6B655C] dark:text-[#9E978D]">
              Net Balance
            </span>
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F2EFE8] text-[#2E2B26] dark:bg-[#24221E] dark:text-[#D8D3C9]">
              <Wallet className="h-4 w-4" />
            </span>
          </div>
          <p
            className={`mt-3 text-2xl font-bold tracking-tight tabular-nums sm:text-[26px] ${
              summary.balance >= 0
                ? 'text-[#191815] dark:text-[#F4F1EA]'
                : 'text-[#C84332] dark:text-[#E86F5E]'
            }`}
          >
            {summary.balance < 0 ? '-' : ''}
            {formatCurrency(Math.abs(summary.balance), currency)}
          </p>
          <div className="mt-2.5 flex items-center gap-2 text-xs text-[#6B655C] dark:text-[#9E978D]">
            {summary.savingsRate !== null ? (
              <span
                className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold tabular-nums ${
                  summary.savingsRate >= 0
                    ? 'bg-[#EAF5F0] text-[#116448] dark:bg-[#132921] dark:text-[#5FD1A8]'
                    : 'bg-[#FCEEEA] text-[#9E3123] dark:bg-[#2E1714] dark:text-[#F09285]'
                }`}
              >
                <PiggyBank className="h-3 w-3" />
                {summary.savingsRate.toFixed(1)}% savings rate
              </span>
            ) : (
              <span>Add income to track savings rate</span>
            )}
          </div>
        </div>

        {/* Total Income */}
        <div className="rounded-2xl border border-[#E4DFD5] bg-white p-5 shadow-[0_1px_2px_rgba(25,24,21,0.04)] transition hover:border-[#CFC7B9] dark:border-[#2E2B26] dark:bg-[#1A1917] dark:hover:border-[#443F38]">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wide text-[#6B655C] dark:text-[#9E978D]">
              Total Income
            </span>
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#EAF5F0] text-[#157F5C] dark:bg-[#132921] dark:text-[#45C496]">
              <ArrowDownRight className="h-4 w-4" />
            </span>
          </div>
          <p className="mt-3 text-2xl font-bold tracking-tight text-[#157F5C] tabular-nums sm:text-[26px] dark:text-[#45C496]">
            +{formatCurrency(summary.income, currency)}
          </p>
          <div className="mt-2.5 flex flex-wrap items-center gap-2 text-xs text-[#6B655C] dark:text-[#9E978D]">
            <span>
              {summary.incomeCount} inflow{summary.incomeCount === 1 ? '' : 's'}
            </span>
            <DeltaBadge delta={summary.incomeDeltaPct} />
          </div>
        </div>

        {/* Total Expenses */}
        <div className="rounded-2xl border border-[#E4DFD5] bg-white p-5 shadow-[0_1px_2px_rgba(25,24,21,0.04)] transition hover:border-[#CFC7B9] dark:border-[#2E2B26] dark:bg-[#1A1917] dark:hover:border-[#443F38]">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wide text-[#6B655C] dark:text-[#9E978D]">
              Total Expenses
            </span>
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FCEEEA] text-[#C84332] dark:bg-[#2E1714] dark:text-[#E86F5E]">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </div>
          <p className="mt-3 text-2xl font-bold tracking-tight text-[#191815] tabular-nums sm:text-[26px] dark:text-[#F4F1EA]">
            {formatCurrency(summary.expense, currency)}
          </p>
          <div className="mt-2.5 flex flex-wrap items-center gap-2 text-xs text-[#6B655C] dark:text-[#9E978D]">
            <span>
              {summary.expenseCount} expense{summary.expenseCount === 1 ? '' : 's'}
            </span>
            <DeltaBadge delta={summary.expenseDeltaPct} invertColors />
          </div>
        </div>

        {/* Daily Avg & Top Category */}
        <div className="rounded-2xl border border-[#E4DFD5] bg-white p-5 shadow-[0_1px_2px_rgba(25,24,21,0.04)] transition hover:border-[#CFC7B9] dark:border-[#2E2B26] dark:bg-[#1A1917] dark:hover:border-[#443F38]">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wide text-[#6B655C] dark:text-[#9E978D]">
              Daily Avg Spend
            </span>
            {summary.topCategory ? (
              <span
                className="flex h-9 w-9 items-center justify-center rounded-xl"
                style={{
                  backgroundColor: `${summary.topCategory.color}1C`,
                  color: summary.topCategory.color,
                }}
              >
                <CategoryIcon name={summary.topCategory.icon} className="h-4 w-4" />
              </span>
            ) : (
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F2EFE8] text-[#78716C] dark:bg-[#24221E]">
                <TrendingUp className="h-4 w-4" />
              </span>
            )}
          </div>
          <p className="mt-3 text-2xl font-bold tracking-tight text-[#191815] tabular-nums sm:text-[26px] dark:text-[#F4F1EA]">
            {formatCurrency(summary.avgDailySpend, currency)}
            <span className="text-xs font-medium text-[#8C857B]"> / day</span>
          </p>
          <div className="mt-2.5 text-xs text-[#6B655C] dark:text-[#9E978D]">
            {summary.topCategory ? (
              <span className="inline-flex items-center gap-1.5">
                Top:
                <strong className="font-semibold text-[#191815] dark:text-[#F4F1EA]">
                  {summary.topCategory.label}
                </strong>
                <span className="tabular-nums text-[#8C857B]">
                  ({summary.topCategory.percent.toFixed(0)}%)
                </span>
              </span>
            ) : (
              <span>No expenses in this period</span>
            )}
          </div>
        </div>
      </div>

      {/* Monthly Budget Bar */}
      {selectedMonth !== 'ALL' && (
        <div className="rounded-2xl border border-[#E4DFD5] bg-white px-5 py-3.5 shadow-[0_1px_2px_rgba(25,24,21,0.04)] dark:border-[#2E2B26] dark:bg-[#1A1917]">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm">
              <span className="font-semibold text-[#2E2B26] dark:text-[#E8E3DA]">
                Monthly Budget Utilization
              </span>
              <span className="text-[#BDB6A9] dark:text-[#544F47]">·</span>
              <span className="tabular-nums text-[#5C564E] dark:text-[#B8B2A9]">
                {formatCurrency(summary.expense, currency)} spent of{' '}
                {editingBudget ? null : (
                  <strong className="font-semibold text-[#191815] dark:text-[#F4F1EA]">
                    {formatCurrency(monthlyBudget, currency)}
                  </strong>
                )}
              </span>

              {editingBudget ? (
                <form onSubmit={handleSaveBudget} className="inline-flex items-center gap-1.5">
                  <input
                    type="number"
                    min="1"
                    step="any"
                    value={budgetDraft}
                    onChange={(e) => setBudgetDraft(e.target.value)}
                    aria-label="Monthly budget limit"
                    className="w-28 rounded-lg border border-[#176B53] bg-[#FAF8F4] px-2 py-1 text-xs font-semibold tabular-nums text-[#191815] focus:outline-none dark:border-[#34B384] dark:bg-[#24221E] dark:text-[#F4F1EA]"
                    autoFocus
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center gap-1 rounded-lg bg-[#176B53] px-2.5 py-1 text-xs font-semibold text-white hover:bg-[#135945] dark:bg-[#34B384] dark:text-[#111110]"
                  >
                    <Check className="h-3 w-3" />
                    Save
                  </button>
                </form>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setBudgetDraft(String(monthlyBudget))
                    setEditingBudget(true)
                  }}
                  title="Edit monthly budget target"
                  className="inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-xs font-medium text-[#6B655C] transition hover:bg-[#F2EFE8] hover:text-[#191815] dark:text-[#9E978D] dark:hover:bg-[#24221E] dark:hover:text-[#F4F1EA]"
                >
                  <Pencil className="h-3 w-3" />
                  Edit limit
                </button>
              )}
            </div>

            <span
              className={`text-xs font-semibold tabular-nums ${
                budgetOver
                  ? 'text-[#C84332] dark:text-[#E86F5E]'
                  : budgetPct >= 80
                    ? 'text-[#B87A1D] dark:text-[#E5B869]'
                    : 'text-[#176B53] dark:text-[#45C496]'
              }`}
            >
              {budgetOver
                ? `Over budget by ${formatCurrency(Math.abs(remainingBudget), currency)}`
                : `${formatCurrency(remainingBudget, currency)} remaining (${(100 - budgetPct).toFixed(0)}%)`}
            </span>
          </div>

          <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-[#EFECE5] dark:bg-[#292621]">
            <div
              className={`h-full rounded-full transition-all duration-500 ${
                budgetOver
                  ? 'bg-[#C84332]'
                  : budgetPct >= 80
                    ? 'bg-[#C98A2B]'
                    : 'bg-[#176B53] dark:bg-[#34B384]'
              }`}
              style={{ width: `${clampedPct}%` }}
            />
          </div>
        </div>
      )}
    </section>
  )
}
