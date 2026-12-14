import { getCategoryMeta } from '../data/categories.js'
import {
  formatMonthLabel,
  formatShortDate,
  getCurrentMonthKey,
  getMonthKey,
  getPreviousMonthKey,
} from './formatters.js'

export function getAvailableMonths(transactions) {
  const set = new Set([getCurrentMonthKey()])
  for (const tx of transactions) {
    const mk = getMonthKey(tx.date)
    if (mk) set.add(mk)
  }
  return Array.from(set).sort((a, b) => b.localeCompare(a))
}

function calcPercentDelta(current, previous) {
  if (!previous || previous <= 0) return null
  return ((current - previous) / previous) * 100
}

export function computeMonthlySummary(transactions, selectedMonth) {
  const scoped =
    selectedMonth === 'ALL'
      ? transactions
      : transactions.filter((tx) => getMonthKey(tx.date) === selectedMonth)

  let income = 0
  let expense = 0
  let incomeCount = 0
  let expenseCount = 0
  const categoryTotals = new Map()

  for (const tx of scoped) {
    const amount = Number(tx.amount) || 0
    if (tx.type === 'income') {
      income += amount
      incomeCount += 1
    } else {
      expense += amount
      expenseCount += 1
      categoryTotals.set(tx.category, (categoryTotals.get(tx.category) || 0) + amount)
    }
  }

  const balance = income - expense
  const savingsRate = income > 0 ? (balance / income) * 100 : null

  let topCategory = null
  for (const [catId, total] of categoryTotals.entries()) {
    if (!topCategory || total > topCategory.amount) {
      topCategory = {
        id: catId,
        ...getCategoryMeta(catId),
        amount: total,
        percent: expense > 0 ? (total / expense) * 100 : 0,
      }
    }
  }

  // Average daily spend over elapsed days in period
  let activeDays = 1
  if (selectedMonth === 'ALL') {
    const dates = scoped.map((tx) => tx.date).filter(Boolean).sort()
    if (dates.length >= 2) {
      const start = new Date(`${dates[0]}T00:00:00`)
      const end = new Date(`${dates[dates.length - 1]}T00:00:00`)
      activeDays = Math.max(1, Math.round((end - start) / 86400000) + 1)
    }
  } else {
    const currentMk = getCurrentMonthKey()
    const [y, m] = selectedMonth.split('-').map(Number)
    const daysInMonth = new Date(y, m, 0).getDate()
    activeDays = selectedMonth === currentMk ? new Date().getDate() : daysInMonth
  }

  const avgDailySpend = expense / Math.max(1, activeDays)

  // Compare against previous month when a specific month is selected
  let prevExpense = null
  let prevIncome = null
  if (selectedMonth !== 'ALL') {
    const prevMk = getPreviousMonthKey(selectedMonth)
    const prevTxs = transactions.filter((tx) => getMonthKey(tx.date) === prevMk)
    if (prevTxs.length > 0) {
      prevIncome = prevTxs
        .filter((tx) => tx.type === 'income')
        .reduce((sum, tx) => sum + (Number(tx.amount) || 0), 0)
      prevExpense = prevTxs
        .filter((tx) => tx.type === 'expense')
        .reduce((sum, tx) => sum + (Number(tx.amount) || 0), 0)
    }
  }

  return {
    income,
    expense,
    balance,
    savingsRate,
    incomeCount,
    expenseCount,
    totalCount: scoped.length,
    avgDailySpend,
    activeDays,
    topCategory,
    incomeDeltaPct: calcPercentDelta(income, prevIncome),
    expenseDeltaPct: calcPercentDelta(expense, prevExpense),
  }
}

export function computeCategoryBreakdown(transactions) {
  const totals = new Map()
  let grandTotal = 0

  for (const tx of transactions) {
    if (tx.type !== 'expense') continue
    const amount = Number(tx.amount) || 0
    grandTotal += amount
    const existing = totals.get(tx.category) || { amount: 0, count: 0 }
    totals.set(tx.category, {
      amount: existing.amount + amount,
      count: existing.count + 1,
    })
  }

  return Array.from(totals.entries())
    .map(([categoryId, data]) => {
      const meta = getCategoryMeta(categoryId)
      return {
        id: categoryId,
        name: meta.label,
        value: Number(data.amount.toFixed(2)),
        count: data.count,
        color: meta.color,
        fill: meta.color,
        percent: grandTotal > 0 ? (data.amount / grandTotal) * 100 : 0,
      }
    })
    .sort((a, b) => b.value - a.value)
}

export function computeMonthlyBarSeries(transactions, selectedMonth) {
  const byMonth = new Map()

  for (const tx of transactions) {
    const mk = getMonthKey(tx.date)
    if (!mk) continue
    const row = byMonth.get(mk) || { monthKey: mk, income: 0, expense: 0 }
    const amount = Number(tx.amount) || 0
    if (tx.type === 'income') {
      row.income += amount
    } else {
      row.expense += amount
    }
    byMonth.set(mk, row)
  }

  // Ensure current/selected month appears even if empty
  if (selectedMonth !== 'ALL' && !byMonth.has(selectedMonth)) {
    byMonth.set(selectedMonth, { monthKey: selectedMonth, income: 0, expense: 0 })
  }

  return Array.from(byMonth.values())
    .sort((a, b) => a.monthKey.localeCompare(b.monthKey))
    .slice(-8)
    .map((item) => ({
      ...item,
      label: formatMonthLabel(item.monthKey, true),
      fullLabel: formatMonthLabel(item.monthKey, false),
      net: item.income - item.expense,
      isSelected: item.monthKey === selectedMonth,
    }))
}

export function computeWeeklyBarSeries(transactions, selectedMonth) {
  if (selectedMonth === 'ALL') return []
  const weeks = [
    { label: 'Days 1–7', fullLabel: `${formatMonthLabel(selectedMonth, true)} · Days 1–7`, income: 0, expense: 0 },
    { label: 'Days 8–14', fullLabel: `${formatMonthLabel(selectedMonth, true)} · Days 8–14`, income: 0, expense: 0 },
    { label: 'Days 15–21', fullLabel: `${formatMonthLabel(selectedMonth, true)} · Days 15–21`, income: 0, expense: 0 },
    { label: 'Days 22–End', fullLabel: `${formatMonthLabel(selectedMonth, true)} · Days 22–End`, income: 0, expense: 0 },
  ]

  for (const tx of transactions) {
    if (getMonthKey(tx.date) !== selectedMonth) continue
    const day = Number(tx.date.slice(8, 10)) || 1
    const bucketIdx = day <= 7 ? 0 : day <= 14 ? 1 : day <= 21 ? 2 : 3
    const amount = Number(tx.amount) || 0
    if (tx.type === 'income') {
      weeks[bucketIdx].income += amount
    } else {
      weeks[bucketIdx].expense += amount
    }
  }

  return weeks.map((w) => ({
    ...w,
    net: w.income - w.expense,
  }))
}

export function computeDailyTrendSeries(transactions, selectedMonth) {
  const expenses = transactions.filter((tx) => tx.type === 'expense')
  const dailyMap = new Map()

  for (const tx of expenses) {
    if (selectedMonth !== 'ALL' && getMonthKey(tx.date) !== selectedMonth) continue
    const existing = dailyMap.get(tx.date) || { amount: 0, count: 0 }
    dailyMap.set(tx.date, {
      amount: existing.amount + (Number(tx.amount) || 0),
      count: existing.count + 1,
    })
  }

  const points = []

  if (selectedMonth !== 'ALL') {
    const [year, month] = selectedMonth.split('-').map(Number)
    const daysInMonth = new Date(year, month, 0).getDate()
    const currentMk = getCurrentMonthKey()
    const maxDay = selectedMonth === currentMk ? Math.min(new Date().getDate(), daysInMonth) : daysInMonth

    for (let d = 1; d <= maxDay; d += 1) {
      const dateStr = `${year}-${String(month).padStart(2, '0')}-${String(d).padStart(2, '0')}`
      const entry = dailyMap.get(dateStr) || { amount: 0, count: 0 }
      points.push({
        date: dateStr,
        label: String(d),
        fullDate: formatShortDate(dateStr),
        amount: Number(entry.amount.toFixed(2)),
        count: entry.count,
      })
    }
  } else {
    const sortedDates = Array.from(dailyMap.keys()).sort()
    if (sortedDates.length > 0) {
      const latest = new Date(`${sortedDates[sortedDates.length - 1]}T00:00:00`)
      const earliest = new Date(`${sortedDates[0]}T00:00:00`)
      // Show up to the latest 45 days so the daily line remains readable in All Months mode
      const minWindow = new Date(latest)
      minWindow.setDate(minWindow.getDate() - 44)
      const start = earliest > minWindow ? earliest : minWindow

      for (let cursor = new Date(start); cursor <= latest; cursor.setDate(cursor.getDate() + 1)) {
        const y = cursor.getFullYear()
        const m = String(cursor.getMonth() + 1).padStart(2, '0')
        const d = String(cursor.getDate()).padStart(2, '0')
        const dateStr = `${y}-${m}-${d}`
        const entry = dailyMap.get(dateStr) || { amount: 0, count: 0 }
        points.push({
          date: dateStr,
          label: formatShortDate(dateStr),
          fullDate: formatShortDate(dateStr),
          amount: Number(entry.amount.toFixed(2)),
          count: entry.count,
        })
      }
    }
  }

  const total = points.reduce((sum, p) => sum + p.amount, 0)
  const average = points.length > 0 ? total / points.length : 0
  const peak = points.reduce(
    (best, p) => (p.amount > best.amount ? p : best),
    { amount: 0, fullDate: '', date: '' }
  )

  return {
    points,
    average,
    peak: peak.amount > 0 ? peak : null,
  }
}
