import { PieChart as PieChartIcon } from 'lucide-react'
import { useState } from 'react'
import {
  Pie,
  PieChart,
  ResponsiveContainer,
  Sector,
  Tooltip,
} from 'recharts'
import { formatCurrency, formatMonthLabel } from '../utils/formatters'

function CustomPieTooltip({ active, payload, currency }) {
  if (!active || !payload || payload.length === 0) return null
  const item = payload[0]?.payload
  if (!item) return null

  return (
    <div className="rounded-xl border border-[#DFD9CE] bg-white/95 px-3.5 py-2.5 text-xs shadow-lg backdrop-blur-sm dark:border-[#35312B] dark:bg-[#1E1C19]/95">
      <div className="flex items-center gap-2">
        <span
          className="h-2.5 w-2.5 rounded-full"
          style={{ backgroundColor: item.color }}
        />
        <span className="font-bold text-[#191815] dark:text-[#F4F1EA]">{item.name}</span>
      </div>
      <div className="mt-1.5 flex items-baseline justify-between gap-4 tabular-nums">
        <span className="font-semibold text-[#191815] dark:text-[#F4F1EA]">
          {formatCurrency(item.value, currency)}
        </span>
        <span className="font-semibold text-[#6B655C] dark:text-[#9E978D]">
          {item.percent.toFixed(1)}% · {item.count} {item.count === 1 ? 'item' : 'items'}
        </span>
      </div>
    </div>
  )
}

export default function CategoryPieChart({
  data,
  selectedMonth,
  currency,
  categoryFilter,
  onSelectCategory,
}) {
  const [hoveredIdx, setHoveredIdx] = useState(null)

  const totalExpense = data.reduce((sum, item) => sum + item.value, 0)
  const activeEntry =
    hoveredIdx !== null && data[hoveredIdx]
      ? data[hoveredIdx]
      : categoryFilter !== 'ALL'
        ? data.find((d) => d.id === categoryFilter) || null
        : null

  const renderSectorShape = (props) => {
    const {
      cx,
      cy,
      innerRadius,
      outerRadius,
      startAngle,
      endAngle,
      fill,
      index,
      payload,
    } = props

    const isHovered = hoveredIdx === index
    const isFilteredMatch = categoryFilter === 'ALL' || categoryFilter === payload?.id
    const radiusBoost = isHovered ? 5 : categoryFilter === payload?.id ? 4 : 0

    return (
      <Sector
        cx={cx}
        cy={cy}
        innerRadius={innerRadius}
        outerRadius={outerRadius + radiusBoost}
        startAngle={startAngle}
        endAngle={endAngle}
        cornerRadius={4}
        fill={fill}
        opacity={isFilteredMatch || isHovered ? 1 : 0.32}
        style={{ cursor: 'pointer', transition: 'all 180ms ease' }}
      />
    )
  }

  return (
    <div className="flex flex-col rounded-2xl border border-[#E4DFD5] bg-white p-5 shadow-[0_1px_2px_rgba(25,24,21,0.04)] dark:border-[#2E2B26] dark:bg-[#1A1917]">
      <div className="mb-4 flex items-start justify-between gap-2">
        <div>
          <h2 className="text-base font-bold text-[#191815] dark:text-[#F4F1EA]">
            Expenses by Category
          </h2>
          <p className="text-xs text-[#6B655C] dark:text-[#9E978D]">
            {formatMonthLabel(selectedMonth)} · click a slice to filter ledger
          </p>
        </div>

        {categoryFilter !== 'ALL' && (
          <button
            type="button"
            onClick={() => onSelectCategory('ALL')}
            className="rounded-lg bg-[#EFECE5] px-2.5 py-1 text-[11px] font-semibold text-[#2E2B26] hover:bg-[#E4DFD5] dark:bg-[#24221E] dark:text-[#E8E3DA]"
          >
            Show All
          </button>
        )}
      </div>

      {data.length === 0 ? (
        <div className="flex h-64 flex-col items-center justify-center rounded-xl border border-dashed border-[#E4DFD5] text-center dark:border-[#2E2B26]">
          <PieChartIcon className="h-8 w-8 text-[#C9C1B2] dark:text-[#544F47]" />
          <p className="mt-2 text-xs font-medium text-[#6B655C] dark:text-[#9E978D]">
            No expenses recorded in {formatMonthLabel(selectedMonth).toLowerCase()}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 items-center gap-4 sm:grid-cols-12">
          {/* Donut Chart */}
          <div className="relative h-60 w-full min-w-0 sm:col-span-6">
            <ResponsiveContainer width="100%" height="100%" minWidth={0}>
              <PieChart>
                <Pie
                  data={data}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={58}
                  outerRadius={88}
                  paddingAngle={2.5}
                  stroke="none"
                  shape={renderSectorShape}
                  onMouseEnter={(_, idx) => setHoveredIdx(idx)}
                  onMouseLeave={() => setHoveredIdx(null)}
                  onClick={(entry) => {
                    if (entry?.id) {
                      onSelectCategory(categoryFilter === entry.id ? 'ALL' : entry.id)
                    }
                  }}
                />
                <Tooltip content={<CustomPieTooltip currency={currency} />} />
              </PieChart>
            </ResponsiveContainer>

            {/* Center Metric */}
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-4 text-center">
              <span className="max-w-[100px] truncate text-[10px] font-semibold uppercase tracking-wider text-[#8C857B]">
                {activeEntry ? activeEntry.name : 'Total Spend'}
              </span>
              <span className="mt-0.5 text-sm font-bold tabular-nums text-[#191815] dark:text-[#F4F1EA]">
                {formatCurrency(activeEntry ? activeEntry.value : totalExpense, currency, true)}
              </span>
              {activeEntry && (
                <span className="text-[11px] font-semibold tabular-nums text-[#6B655C] dark:text-[#9E978D]">
                  {activeEntry.percent.toFixed(1)}%
                </span>
              )}
            </div>
          </div>

          {/* Interactive Legend */}
          <ul className="max-h-60 space-y-1.5 overflow-y-auto pr-1 sm:col-span-6">
            {data.map((entry, idx) => {
              const isSelected = categoryFilter === entry.id
              return (
                <li key={entry.id}>
                  <button
                    type="button"
                    onMouseEnter={() => setHoveredIdx(idx)}
                    onMouseLeave={() => setHoveredIdx(null)}
                    onClick={() => onSelectCategory(isSelected ? 'ALL' : entry.id)}
                    className={`flex w-full items-center justify-between gap-2 rounded-xl px-2.5 py-1.5 text-left text-xs transition ${
                      isSelected
                        ? 'bg-[#191815] text-[#FAF8F4] dark:bg-[#34B384]/20 dark:text-[#6CE0B3]'
                        : 'hover:bg-[#FAF8F4] dark:hover:bg-[#24221E]'
                    }`}
                  >
                    <span className="flex min-w-0 items-center gap-2">
                      <span
                        className="h-2.5 w-2.5 shrink-0 rounded-full"
                        style={{ backgroundColor: entry.color }}
                      />
                      <span
                        className={`truncate font-medium ${
                          isSelected
                            ? 'text-[#FAF8F4] dark:text-[#6CE0B3]'
                            : 'text-[#3A3732] dark:text-[#D8D3C9]'
                        }`}
                      >
                        {entry.name}
                      </span>
                    </span>
                    <span className="shrink-0 tabular-nums">
                      <span
                        className={`font-semibold ${
                          isSelected
                            ? 'text-[#FAF8F4] dark:text-[#F4F1EA]'
                            : 'text-[#191815] dark:text-[#F4F1EA]'
                        }`}
                      >
                        {formatCurrency(entry.value, currency)}
                      </span>
                      <span
                        className={`ml-1.5 text-[11px] ${
                          isSelected ? 'text-[#C5BEB3]' : 'text-[#8C857B]'
                        }`}
                      >
                        {entry.percent.toFixed(0)}%
                      </span>
                    </span>
                  </button>
                </li>
              )
            })}
          </ul>
        </div>
      )}
    </div>
  )
}
