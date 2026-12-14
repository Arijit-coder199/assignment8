import { BarChart3 } from 'lucide-react'
import { useState } from 'react'
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { formatCurrency, formatMonthLabel } from '../utils/formatters'

function CustomBarTooltip({ active, payload, currency }) {
  if (!active || !payload || payload.length === 0) return null
  const row = payload[0]?.payload
  if (!row) return null

  return (
    <div className="rounded-xl border border-[#DFD9CE] bg-white/95 px-3.5 py-2.5 text-xs shadow-lg backdrop-blur-sm dark:border-[#35312B] dark:bg-[#1E1C19]/95">
      <p className="mb-1.5 font-bold text-[#191815] dark:text-[#F4F1EA]">{row.fullLabel}</p>
      <div className="space-y-1 tabular-nums">
        <div className="flex items-center justify-between gap-4">
          <span className="flex items-center gap-1.5 text-[#5C564E] dark:text-[#C5BEB3]">
            <span className="h-2 w-2 rounded-full bg-[#176B53] dark:bg-[#34B384]" />
            Income
          </span>
          <span className="font-semibold text-[#157F5C] dark:text-[#45C496]">
            {formatCurrency(row.income, currency)}
          </span>
        </div>
        <div className="flex items-center justify-between gap-4">
          <span className="flex items-center gap-1.5 text-[#5C564E] dark:text-[#C5BEB3]">
            <span className="h-2 w-2 rounded-full bg-[#C84332] dark:bg-[#E86F5E]" />
            Expense
          </span>
          <span className="font-semibold text-[#C84332] dark:text-[#E86F5E]">
            {formatCurrency(row.expense, currency)}
          </span>
        </div>
        <div className="mt-1.5 flex items-center justify-between gap-4 border-t border-[#EFECE5] pt-1 dark:border-[#2E2B26]">
          <span className="font-medium text-[#78716C] dark:text-[#9E978D]">Net</span>
          <span
            className={`font-bold ${
              row.net >= 0
                ? 'text-[#191815] dark:text-[#F4F1EA]'
                : 'text-[#C84332] dark:text-[#E86F5E]'
            }`}
          >
            {row.net < 0 ? '-' : '+'}
            {formatCurrency(Math.abs(row.net), currency)}
          </span>
        </div>
      </div>
    </div>
  )
}

export default function IncomeExpenseBarChart({
  monthlySeries,
  weeklySeries,
  selectedMonth,
  onSelectMonth,
  currency,
  isDark,
}) {
  const [granularity, setGranularity] = useState('monthly')

  const showWeekly = selectedMonth !== 'ALL' && granularity === 'weekly'
  const data = showWeekly ? weeklySeries : monthlySeries
  const hasAnyData = data.some((d) => d.income > 0 || d.expense > 0)

  const gridStroke = isDark ? '#2A2722' : '#EFECE5'
  const tickColor = isDark ? '#9E978D' : '#6B655C'
  const incomeFill = isDark ? '#34B384' : '#176B53'
  const expenseFill = isDark ? '#E86F5E' : '#C84332'

  return (
    <div className="flex flex-col rounded-2xl border border-[#E4DFD5] bg-white p-5 shadow-[0_1px_2px_rgba(25,24,21,0.04)] dark:border-[#2E2B26] dark:bg-[#1A1917]">
      <div className="mb-4 flex flex-wrap items-start justify-between gap-2">
        <div>
          <h2 className="text-base font-bold text-[#191815] dark:text-[#F4F1EA]">
            Income vs Expense
          </h2>
          <p className="text-xs text-[#6B655C] dark:text-[#9E978D]">
            {showWeekly
              ? `Weekly breakdown for ${formatMonthLabel(selectedMonth)}`
              : 'Monthly cashflow comparison (click a month bar to focus)'}
          </p>
        </div>

        <div className="flex items-center gap-3">
          {selectedMonth !== 'ALL' && (
            <div className="inline-flex rounded-lg bg-[#EFECE5] p-0.5 dark:bg-[#24221E]">
              <button
                type="button"
                onClick={() => setGranularity('monthly')}
                className={`rounded-md px-2.5 py-1 text-[11px] font-semibold transition ${
                  !showWeekly
                    ? 'bg-white text-[#191815] shadow-xs dark:bg-[#1A1917] dark:text-[#F4F1EA]'
                    : 'text-[#6B655C] hover:text-[#191815] dark:text-[#9E978D]'
                }`}
              >
                Monthly
              </button>
              <button
                type="button"
                onClick={() => setGranularity('weekly')}
                className={`rounded-md px-2.5 py-1 text-[11px] font-semibold transition ${
                  showWeekly
                    ? 'bg-white text-[#191815] shadow-xs dark:bg-[#1A1917] dark:text-[#F4F1EA]'
                    : 'text-[#6B655C] hover:text-[#191815] dark:text-[#9E978D]'
                }`}
              >
                Weekly
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Legend */}
      <div className="mb-3 flex items-center gap-4 text-xs font-medium text-[#5C564E] dark:text-[#C5BEB3]">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-sm bg-[#176B53] dark:bg-[#34B384]" />
          Income
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-sm bg-[#C84332] dark:bg-[#E86F5E]" />
          Expense
        </span>
      </div>

      {!hasAnyData ? (
        <div className="flex h-64 flex-col items-center justify-center rounded-xl border border-dashed border-[#E4DFD5] text-center dark:border-[#2E2B26]">
          <BarChart3 className="h-8 w-8 text-[#C9C1B2] dark:text-[#544F47]" />
          <p className="mt-2 text-xs font-medium text-[#6B655C] dark:text-[#9E978D]">
            No income or expense data for this chart yet
          </p>
        </div>
      ) : (
        <div className="h-64 w-full min-w-0">
          <ResponsiveContainer width="100%" height="100%" minWidth={0}>
            <BarChart
              data={data}
              margin={{ top: 6, right: 8, left: -8, bottom: 0 }}
              barGap={6}
              onClick={(state) => {
                if (!showWeekly && state?.activePayload?.[0]?.payload?.monthKey) {
                  onSelectMonth(state.activePayload[0].payload.monthKey)
                }
              }}
            >
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={gridStroke} />
              <XAxis
                dataKey="label"
                axisLine={false}
                tickLine={false}
                tick={{ fill: tickColor, fontSize: 11, fontWeight: 500 }}
                dy={6}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fill: tickColor, fontSize: 11 }}
                tickFormatter={(val) => formatCurrency(val, currency, true)}
                width={62}
              />
              <Tooltip
                cursor={{
                  fill: isDark ? 'rgba(244, 241, 234, 0.05)' : 'rgba(25, 24, 21, 0.04)',
                }}
                content={<CustomBarTooltip currency={currency} />}
              />
              <Bar
                dataKey="income"
                name="Income"
                fill={incomeFill}
                radius={[6, 6, 0, 0]}
                maxBarSize={30}
                className={!showWeekly ? 'cursor-pointer' : ''}
              />
              <Bar
                dataKey="expense"
                name="Expense"
                fill={expenseFill}
                radius={[6, 6, 0, 0]}
                maxBarSize={30}
                className={!showWeekly ? 'cursor-pointer' : ''}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  )
}
