import { CURRENCIES } from '../data/categories.js'

export function getTodayISO() {
  const now = new Date()
  const y = now.getFullYear()
  const m = String(now.getMonth() + 1).padStart(2, '0')
  const d = String(now.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

export function getCurrentMonthKey() {
  return getTodayISO().slice(0, 7)
}

export function getMonthKey(dateStr) {
  return typeof dateStr === 'string' && dateStr.length >= 7 ? dateStr.slice(0, 7) : ''
}

export function getPreviousMonthKey(monthKey) {
  if (!monthKey || monthKey === 'ALL') return null
  const [yStr, mStr] = monthKey.split('-')
  const year = Number(yStr)
  const month = Number(mStr)
  if (!year || !month) return null
  const prev = new Date(year, month - 2, 1)
  return `${prev.getFullYear()}-${String(prev.getMonth() + 1).padStart(2, '0')}`
}

export function formatCurrency(amount, currencyCode = 'INR', compact = false) {
  const config = CURRENCIES[currencyCode] || CURRENCIES.INR
  const numeric = Number(amount) || 0

  if (compact && Math.abs(numeric) >= 1000) {
    return new Intl.NumberFormat(config.locale, {
      style: 'currency',
      currency: config.code,
      notation: 'compact',
      maximumFractionDigits: 1,
    }).format(numeric)
  }

  const hasFraction = Math.abs(numeric % 1) > 0.001
  return new Intl.NumberFormat(config.locale, {
    style: 'currency',
    currency: config.code,
    minimumFractionDigits: hasFraction ? 2 : 0,
    maximumFractionDigits: 2,
  }).format(numeric)
}

export function formatDate(dateStr) {
  if (!dateStr) return ''
  const parsed = new Date(`${dateStr}T00:00:00`)
  if (Number.isNaN(parsed.getTime())) return dateStr
  return new Intl.DateTimeFormat('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(parsed)
}

export function formatShortDate(dateStr) {
  if (!dateStr) return ''
  const parsed = new Date(`${dateStr}T00:00:00`)
  if (Number.isNaN(parsed.getTime())) return dateStr
  return new Intl.DateTimeFormat('en-IN', {
    day: 'numeric',
    month: 'short',
  }).format(parsed)
}

export function formatMonthLabel(monthKey, short = false) {
  if (!monthKey || monthKey === 'ALL') return 'All Months'
  const [yStr, mStr] = monthKey.split('-')
  const year = Number(yStr)
  const month = Number(mStr)
  if (!year || !month) return monthKey
  const date = new Date(year, month - 1, 1)
  return new Intl.DateTimeFormat('en-US', {
    month: short ? 'short' : 'long',
    year: short ? '2-digit' : 'numeric',
  }).format(date)
}
