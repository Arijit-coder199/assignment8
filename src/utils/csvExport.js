import { getCategoryMeta } from '../data/categories.js'

function escapeCsvCell(value) {
  const raw = value == null ? '' : String(value)
  // Neutralize spreadsheet formula prefixes (CWE-1236)
  const safe = /^[=+\-@\t\r]/.test(raw) ? `'${raw}` : raw
  if (/[",\n\r]/.test(safe)) {
    return `"${safe.replace(/"/g, '""')}"`
  }
  return safe
}

export function buildTransactionsCsv(transactions, currency = 'INR') {
  const headers = [
    'ID',
    'Date',
    'Title',
    'Type',
    'Category',
    'Payment Method',
    `Amount (${currency})`,
    'Notes',
  ]

  const rows = transactions.map((tx) => {
    const category = getCategoryMeta(tx.category)
    return [
      tx.id,
      tx.date,
      tx.title,
      tx.type === 'income' ? 'Income' : 'Expense',
      category.label,
      tx.paymentMethod || 'UPI',
      Number(tx.amount).toFixed(2),
      tx.notes || '',
    ]
      .map(escapeCsvCell)
      .join(',')
  })

  // UTF-8 BOM ensures currency and Unicode characters open properly in Excel
  return `\uFEFF${[headers.map(escapeCsvCell).join(','), ...rows].join('\r\n')}`
}

export function exportTransactionsToCsv(transactions, { selectedMonth = 'ALL', currency = 'INR' } = {}) {
  const csvContent = buildTransactionsCsv(transactions, currency)
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)

  const periodSuffix = selectedMonth === 'ALL' ? 'all-months' : selectedMonth
  const filename = `ledgerly-transactions-${periodSuffix}.csv`

  const link = document.createElement('a')
  link.href = url
  link.setAttribute('download', filename)
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  setTimeout(() => URL.revokeObjectURL(url), 1000)

  return filename
}
