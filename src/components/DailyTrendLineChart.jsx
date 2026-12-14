import { Activity } from 'lucide-react'
import {
  CartesianGrid,
  Line,
  LineChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { formatCurrency, formatMonthLabel } from '../utils/formatters'

function CustomLineTooltip({ active, payload, currency }) {
  if (!active || !payload || payload.length === 0) return null
  const point = payload[0]?.payload
  if (!point) return null

  return (
    <div className="rounded-xl border border-[#DFD9CE] bg-white/95 px-3.5 py-2.5 text-xs shadow-lg backdrop-blur-sm dark:border-[#35312B] dark:bg-[#1E1C19]/95">
      <p className="font-bold text-[#191815] dark:text-[#F4F1EA]">{point.fullDate}</p>
      <div className="mt-1 flex items-center justify-between gap-4 tabular-nums">
        <span className="text-[#6B655C] dark:text-[#9E978D]">Daily Spend</span>
        <span className="font-bold text-[#C84332] dark:text-[#E86F5E]">
          {formatCurrency(point.amount, currency)}
        </span>
      </div>
      <p className="mt-0.5 text-[11px] text-[#8C857B]">
        {point.count} {point.count === 1 ? 'expense' : 'expenses'}
      </p>
    </div>
  )
}

export default function DailyTrendLineChart({
  trendData,
  selectedMonth,
  currency,
  isDark,
}) {
  const { points, average, peak } = trendData
  const hasSpend = points.some((p) => p.amount > 0)

  const gridStroke = isDark ? '#2A2722' : '#EFECE5'
  const tickColor = isDark ? '#9E978D' : '#6B655C'
  const lineColor = isDark ? '#E86F5E' : '#C84332'

  return (
    <div className="rounded-2xl border border-[#E4DFD5] bg-white p-5 shadow-[0_1px_2px_rgba(25,24,21,0.04)] dark:border-[#2E2B26] dark:bg-[#1A1917]">
      <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-base font-bold text-[#191815] dark:text-[#F4F1EA]">
            Per-Day Expenses Trend
          </h2>
          <p className="text-xs text-[#6B655C] dark:text-[#9E978D]">
            Daily spending trajectory for {formatMonthLabel(selectedMonth)}
            {selectedMonth === 'ALL' ? ' (latest 45 days)' : ''}
          </p>
        </div>

        {hasSpend && (
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#EFECE5] px-2.5 py-1 font-medium text-[#3A3732] tabular-nums dark:bg-[#24221E] dark:text-[#D8D3C9]">
              <span className="h-0.5 w-3 border-t-2 border-dashed border-[#8C857B]" />
              Avg: {formatCurrency(average, currency)}/day
            </span>
            {peak && (
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#FCEEEA] px-2.5 py-1 font-semibold text-[#9E3123] tabular-nums dark:bg-[#2E1714] dark:text-[#F09285]">
                Peak: {formatCurrency(peak.amount, currency)} ({peak.fullDate})
              </span>
            )}
          </div>
        )}
      </div>

      {!hasSpend ? (
        <div className="flex h-60 flex-col items-center justify-center rounded-xl border border-dashed border-[#E4DFD5] text-center dark:border-[#2E2B26]">
          <Activity className="h-8 w-8 text-[#C9C1B2] dark:text-[#544F47]" />
          <p className="mt-2 text-xs font-medium text-[#6B655C] dark:text-[#9E978D]">
            Add an expense to visualize the daily spending trend line
          </p>
        </div>
      ) : (
        <div className="h-60 w-full min-w-0">
          <ResponsiveContainer width="100%" height="100%" minWidth={0}>
            <LineChart data={points} margin={{ top: 10, right: 14, left: -6, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={gridStroke} />
              <XAxis
                dataKey="label"
                axisLine={false}
                tickLine={false}
                minTickGap={16}
                tick={{ fill: tickColor, fontSize: 11 }}
                dy={6}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fill: tickColor, fontSize: 11 }}
                tickFormatter={(val) => formatCurrency(val, currency, true)}
                width={62}
              />
              <Tooltip content={<CustomLineTooltip currency={currency} />} />
              {average > 0 && (
                <ReferenceLine
                  y={average}
                  stroke={isDark ? '#6B655C' : '#A39C91'}
                  strokeDasharray="4 4"
                  strokeWidth={1.5}
                />
              )}
              <Line
                type="monotone"
                dataKey="amount"
                name="Daily Expense"
                stroke={lineColor}
                strokeWidth={2.5}
                dot={{ r: 3, fill: lineColor, strokeWidth: 0 }}
                activeDot={{
                  r: 6,
                  fill: lineColor,
                  stroke: isDark ? '#1A1917' : '#FFFFFF',
                  strokeWidth: 2,
                }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  )
}
