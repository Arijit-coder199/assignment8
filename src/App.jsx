import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import CategoryPieChart from './components/CategoryPieChart'
import DailyTrendLineChart from './components/DailyTrendLineChart'
import Header from './components/Header'
import IncomeExpenseBarChart from './components/IncomeExpenseBarChart'
import SummaryCards from './components/SummaryCards'
import Toast from './components/Toast'
import TransactionForm from './components/TransactionForm'
import TransactionLedger from './components/TransactionLedger'
import { getCategoryMeta } from './data/categories'
import { generateSeedTransactions } from './data/seedData'
import { useLocalStorage } from './hooks/useLocalStorage'
import {
  computeCategoryBreakdown,
  computeDailyTrendSeries,
  computeMonthlyBarSeries,
  computeMonthlySummary,
  computeWeeklyBarSeries,
  getAvailableMonths,
} from './utils/analytics'
import { exportTransactionsToCsv } from './utils/csvExport'
import { getCurrentMonthKey, getMonthKey } from './utils/formatters'

function getInitialTheme() {
  try {
    const saved = window.localStorage.getItem('ledgerly_theme_v1')
    if (saved === 'dark' || saved === 'light') return saved
    if (window.matchMedia?.('(prefers-color-scheme: dark)').matches) return 'dark'
  } catch {
    // Ignore storage access errors
  }
  return 'light'
}

export default function App() {
  const [transactions, setTransactions] = useLocalStorage(
    'ledgerly_transactions_v1',
    generateSeedTransactions
  )
  const [currency, setCurrency] = useLocalStorage('ledgerly_currency_v1', 'INR')
  const [monthlyBudget, setMonthlyBudget] = useLocalStorage('ledgerly_budget_v1', 35000)

  const [theme, setTheme] = useState(getInitialTheme)
  const [selectedMonth, setSelectedMonth] = useState(getCurrentMonthKey)
  const [searchQuery, setSearchQuery] = useState('')
  const [typeFilter, setTypeFilter] = useState('all')
  const [categoryFilter, setCategoryFilter] = useState('ALL')
  const [sortBy, setSortBy] = useState('date_desc')

  const [editingTransaction, setEditingTransaction] = useState(null)
  const [highlightPulse, setHighlightPulse] = useState(false)
  const [toast, setToast] = useState(null)

  const toastTimerRef = useRef(null)
  const formInputRef = useRef(null)

  // Sync theme class with <html> and localStorage
  useEffect(() => {
    const root = document.documentElement
    root.classList.toggle('dark', theme === 'dark')
    try {
      window.localStorage.setItem('ledgerly_theme_v1', theme)
    } catch {
      // Ignore storage access errors
    }
  }, [theme])

  const showToast = useCallback((message, onUndo = null) => {
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current)
    }
    setToast({ message, onUndo })
    toastTimerRef.current = setTimeout(() => {
      setToast(null)
      toastTimerRef.current = null
    }, 5000)
  }, [])

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current)
    }
  }, [])

  const availableMonths = useMemo(
    () => getAvailableMonths(transactions),
    [transactions]
  )

  const monthScopedTransactions = useMemo(() => {
    if (selectedMonth === 'ALL') return transactions
    return transactions.filter((tx) => getMonthKey(tx.date) === selectedMonth)
  }, [transactions, selectedMonth])

  const filteredTransactions = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()

    const list = monthScopedTransactions.filter((tx) => {
      if (typeFilter !== 'all' && tx.type !== typeFilter) return false
      if (categoryFilter !== 'ALL' && tx.category !== categoryFilter) return false
      if (query) {
        const catLabel = getCategoryMeta(tx.category).label.toLowerCase()
        const haystack = [tx.title, tx.notes, tx.paymentMethod, catLabel]
          .filter(Boolean)
          .join(' ')
          .toLowerCase()
        if (!haystack.includes(query)) return false
      }
      return true
    })

    return [...list].sort((a, b) => {
      if (sortBy === 'date_asc') {
        return a.date.localeCompare(b.date) || (a.createdAt || '').localeCompare(b.createdAt || '')
      }
      if (sortBy === 'amount_desc') {
        return Number(b.amount) - Number(a.amount)
      }
      if (sortBy === 'amount_asc') {
        return Number(a.amount) - Number(b.amount)
      }
      // Default: newest date first
      return b.date.localeCompare(a.date) || (b.createdAt || '').localeCompare(a.createdAt || '')
    })
  }, [monthScopedTransactions, typeFilter, categoryFilter, searchQuery, sortBy])

  const summary = useMemo(
    () => computeMonthlySummary(transactions, selectedMonth),
    [transactions, selectedMonth]
  )

  const categoryBreakdown = useMemo(
    () => computeCategoryBreakdown(monthScopedTransactions),
    [monthScopedTransactions]
  )

  const monthlyBarSeries = useMemo(
    () => computeMonthlyBarSeries(transactions, selectedMonth),
    [transactions, selectedMonth]
  )

  const weeklyBarSeries = useMemo(
    () => computeWeeklyBarSeries(transactions, selectedMonth),
    [transactions, selectedMonth]
  )

  const dailyTrend = useMemo(
    () => computeDailyTrendSeries(transactions, selectedMonth),
    [transactions, selectedMonth]
  )

  const focusAddForm = useCallback(() => {
    const el = document.getElementById('transaction-form-card')
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }
    setHighlightPulse(true)
    setTimeout(() => setHighlightPulse(false), 900)
    setTimeout(() => formInputRef.current?.focus(), 220)
  }, [])

  const handleSaveTransaction = (payload) => {
    const txMonth = getMonthKey(payload.date)

    if (payload.id) {
      setTransactions((prev) =>
        prev.map((item) =>
          item.id === payload.id ? { ...item, ...payload } : item
        )
      )
      setEditingTransaction(null)
      showToast(`Updated "${payload.title}"`)
    } else {
      const newTx = {
        ...payload,
        id: `tx-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        createdAt: new Date().toISOString(),
      }
      setTransactions((prev) => [newTx, ...prev])
      showToast(
        `Added ${payload.type === 'income' ? 'income' : 'expense'} "${payload.title}"`
      )
    }

    if (selectedMonth !== 'ALL' && txMonth && selectedMonth !== txMonth) {
      setSelectedMonth(txMonth)
    }
  }

  const handleDeleteTransaction = (id) => {
    const idx = transactions.findIndex((tx) => tx.id === id)
    if (idx === -1) return
    const removed = transactions[idx]

    setTransactions((prev) => prev.filter((tx) => tx.id !== id))
    if (editingTransaction?.id === id) {
      setEditingTransaction(null)
    }

    showToast(`Deleted "${removed.title}"`, () => {
      setTransactions((prev) => {
        if (prev.some((tx) => tx.id === removed.id)) return prev
        const copy = [...prev]
        copy.splice(Math.min(idx, copy.length), 0, removed)
        return copy
      })
    })
  }

  const handleEditTransaction = (tx) => {
    setEditingTransaction(tx)
    focusAddForm()
  }

  const handleExportCsv = () => {
    if (filteredTransactions.length === 0) return
    const filename = exportTransactionsToCsv(filteredTransactions, {
      selectedMonth,
      currency,
    })
    showToast(`Exported ${filteredTransactions.length} entries to ${filename}`)
  }

  const handleResetDemo = () => {
    const sample = generateSeedTransactions()
    setTransactions(sample)
    setEditingTransaction(null)
    setSearchQuery('')
    setTypeFilter('all')
    setCategoryFilter('ALL')
    setSelectedMonth(getCurrentMonthKey())
    showToast('Loaded realistic sample dataset')
  }

  const handleClearAll = () => {
    const snapshot = [...transactions]
    if (snapshot.length === 0) return
    setTransactions([])
    setEditingTransaction(null)
    showToast('Cleared all transactions', () => {
      setTransactions(snapshot)
    })
  }

  const handlePieCategorySelect = (nextCat) => {
    setCategoryFilter(nextCat)
    if (nextCat !== 'ALL' && typeFilter === 'income') {
      setTypeFilter('all')
    }
  }

  const handleResetFilters = () => {
    setSearchQuery('')
    setTypeFilter('all')
    setCategoryFilter('ALL')
  }

  return (
    <div className="min-h-screen bg-[#F6F4EF] text-[#191815] transition-colors dark:bg-[#121210] dark:text-[#F4F1EA]">
      <Header
        availableMonths={availableMonths}
        selectedMonth={selectedMonth}
        onSelectMonth={setSelectedMonth}
        currency={currency}
        onChangeCurrency={setCurrency}
        theme={theme}
        onToggleTheme={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
        onExportCsv={handleExportCsv}
        filteredCount={filteredTransactions.length}
        onResetDemo={handleResetDemo}
        onClearAll={handleClearAll}
        onQuickAddClick={() => {
          setEditingTransaction(null)
          focusAddForm()
        }}
      />

      <main className="mx-auto max-w-7xl space-y-6 px-4 py-6 sm:px-6 lg:px-8">
        {/* Monthly Summary & Budget Utilization */}
        <SummaryCards
          summary={summary}
          selectedMonth={selectedMonth}
          currency={currency}
          monthlyBudget={monthlyBudget}
          onUpdateBudget={setMonthlyBudget}
        />

        {/* Analytics Bento: Bar + Pie + Line Charts */}
        <section aria-label="Financial Analytics Charts" className="space-y-4">
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <IncomeExpenseBarChart
                monthlySeries={monthlyBarSeries}
                weeklySeries={weeklyBarSeries}
                selectedMonth={selectedMonth}
                onSelectMonth={setSelectedMonth}
                currency={currency}
                isDark={theme === 'dark'}
              />
            </div>

            <div className="lg:col-span-5">
              <CategoryPieChart
                data={categoryBreakdown}
                selectedMonth={selectedMonth}
                currency={currency}
                categoryFilter={categoryFilter}
                onSelectCategory={handlePieCategorySelect}
              />
            </div>
          </div>

          <DailyTrendLineChart
            trendData={dailyTrend}
            selectedMonth={selectedMonth}
            currency={currency}
            isDark={theme === 'dark'}
          />
        </section>

        {/* Workspace: Add/Edit Form + Searchable/Filterable Ledger */}
        <section
          aria-label="Manage Transactions"
          className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12"
        >
          <div className="lg:sticky lg:top-24 lg:col-span-4">
            <TransactionForm
              key={editingTransaction?.id || 'new'}
              currency={currency}
              editingTransaction={editingTransaction}
              onSave={handleSaveTransaction}
              onCancelEdit={() => setEditingTransaction(null)}
              highlightPulse={highlightPulse}
              inputRef={formInputRef}
            />
          </div>

          <div className="lg:col-span-8">
            <TransactionLedger
              transactions={filteredTransactions}
              totalScopedCount={monthScopedTransactions.length}
              currency={currency}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              typeFilter={typeFilter}
              onTypeFilterChange={setTypeFilter}
              categoryFilter={categoryFilter}
              onCategoryFilterChange={setCategoryFilter}
              sortBy={sortBy}
              onSortByChange={setSortBy}
              onResetFilters={handleResetFilters}
              onEdit={handleEditTransaction}
              onDelete={handleDeleteTransaction}
              editingId={editingTransaction?.id}
              onResetDemo={handleResetDemo}
              onFocusAddForm={focusAddForm}
            />
          </div>
        </section>
      </main>

      <footer className="mt-8 border-t border-[#E4DFD5] py-5 text-center text-xs text-[#6B655C] dark:border-[#2E2B26] dark:text-[#9E978D]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 sm:px-6 lg:px-8">
          <span>Ledgerly · Assignment 8: Expense Tracker SPA</span>
          <span>Data persisted locally in browser localStorage · CSV export ready</span>
        </div>
      </footer>

      <Toast toast={toast} onDismiss={() => setToast(null)} />
    </div>
  )
}
