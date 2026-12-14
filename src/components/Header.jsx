import {
  Calendar,
  ChevronLeft,
  ChevronRight,
  Database,
  Download,
  Moon,
  Plus,
  RotateCcw,
  Sun,
  Trash2,
  Wallet,
} from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { CURRENCIES } from '../data/categories'
import { formatMonthLabel } from '../utils/formatters'
import SelectDropdown from './SelectDropdown'

export default function Header({
  availableMonths,
  selectedMonth,
  onSelectMonth,
  currency,
  onChangeCurrency,
  theme,
  onToggleTheme,
  onExportCsv,
  filteredCount,
  onResetDemo,
  onClearAll,
  onQuickAddClick,
}) {
  const [dataMenuOpen, setDataMenuOpen] = useState(false)
  const menuRef = useRef(null)

  useEffect(() => {
    if (!dataMenuOpen) return
    function handleOutside(e) {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setDataMenuOpen(false)
      }
    }
    function handleEscape(e) {
      if (e.key === 'Escape') setDataMenuOpen(false)
    }
    document.addEventListener('mousedown', handleOutside)
    document.addEventListener('keydown', handleEscape)
    return () => {
      document.removeEventListener('mousedown', handleOutside)
      document.removeEventListener('keydown', handleEscape)
    }
  }, [dataMenuOpen])

  const monthOptions = useMemo(() => {
    return [
      { value: 'ALL', label: 'All Months', sublabel: 'Complete history', group: 'Range' },
      ...availableMonths.map((mk) => ({
        value: mk,
        label: formatMonthLabel(mk),
        group: 'Monthly',
      })),
    ]
  }, [availableMonths])

  const currencyOptions = useMemo(() => {
    return Object.values(CURRENCIES).map((curr) => ({
      value: curr.code,
      label: curr.code,
      sublabel: curr.name,
      badge: curr.symbol,
    }))
  }, [])

  const currentIdx = availableMonths.indexOf(selectedMonth)
  const canGoOlder =
    selectedMonth !== 'ALL' && currentIdx >= 0 && currentIdx < availableMonths.length - 1
  const canGoNewer = selectedMonth !== 'ALL' && currentIdx > 0

  const handleStepOlder = () => {
    if (selectedMonth === 'ALL' && availableMonths.length > 0) {
      onSelectMonth(availableMonths[0])
      return
    }
    if (canGoOlder) {
      onSelectMonth(availableMonths[currentIdx + 1])
    }
  }

  const handleStepNewer = () => {
    if (canGoNewer) {
      onSelectMonth(availableMonths[currentIdx - 1])
    }
  }

  return (
    <header className="sticky top-0 z-30 border-b border-[#E4DFD5]/90 bg-[#FAF8F4]/90 backdrop-blur-md dark:border-[#2E2B26] dark:bg-[#151412]/90">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand */}
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#191815] text-[#45C496] shadow-xs ring-1 ring-[#191815]/10 dark:bg-[#24221E] dark:text-[#45C496] dark:ring-[#38342E]">
            <Wallet className="h-5 w-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-base font-bold tracking-tight text-[#191815] dark:text-[#F4F1EA]">
                Ledgerly
              </span>
              <span className="hidden rounded-full bg-[#EFECE5] px-2 py-0.5 text-[11px] font-semibold text-[#5C564E] ring-1 ring-[#DED8CC] sm:inline-block dark:bg-[#24221E] dark:text-[#C5BEB3] dark:ring-[#35312B]">
                Expense Tracker
              </span>
            </div>
            <p className="text-xs text-[#6B655C] dark:text-[#9E978D]">
              Personal cashflow & monthly analytics
            </p>
          </div>
        </div>

        {/* Period & Global Controls */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
          {/* Month Navigator with Custom Dropdown */}
          <div className="flex items-center gap-0.5 rounded-xl border border-[#E4DFD5] bg-[#F2EFE8] p-0.5 dark:border-[#2E2B26] dark:bg-[#1E1C19]">
            <button
              type="button"
              onClick={handleStepOlder}
              disabled={selectedMonth !== 'ALL' && !canGoOlder}
              aria-label="Previous month"
              title="Previous month"
              className="rounded-lg p-1.5 text-[#5C564E] transition hover:bg-white hover:text-[#191815] disabled:cursor-not-allowed disabled:opacity-35 dark:text-[#A39C91] dark:hover:bg-[#2B2823] dark:hover:text-[#F4F1EA]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <SelectDropdown
              value={selectedMonth}
              onChange={onSelectMonth}
              options={monthOptions}
              ariaLabel="Filter by month"
              leadingIcon={Calendar}
              compact
              menuClassName="w-56"
              triggerClassName="min-w-[144px] sm:min-w-[162px]"
            />

            <button
              type="button"
              onClick={handleStepNewer}
              disabled={!canGoNewer}
              aria-label="Next month"
              title="Next month"
              className="rounded-lg p-1.5 text-[#5C564E] transition hover:bg-white hover:text-[#191815] disabled:cursor-not-allowed disabled:opacity-35 dark:text-[#A39C91] dark:hover:bg-[#2B2823] dark:hover:text-[#F4F1EA]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          {/* Custom Currency Dropdown */}
          <SelectDropdown
            value={currency}
            onChange={onChangeCurrency}
            options={currencyOptions}
            ariaLabel="Currency"
            align="right"
            menuClassName="w-48"
            triggerClassName="w-[88px]"
          />

          {/* Export CSV */}
          <button
            type="button"
            onClick={onExportCsv}
            disabled={filteredCount === 0}
            title={
              filteredCount > 0
                ? `Export ${filteredCount} visible transaction${filteredCount === 1 ? '' : 's'} to CSV`
                : 'No transactions to export'
            }
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#E4DFD5] bg-white px-3 py-2 text-xs font-semibold text-[#2E2B26] shadow-[0_1px_2px_rgba(25,24,21,0.04)] transition hover:border-[#C9C1B2] hover:bg-[#FAF8F4] disabled:cursor-not-allowed disabled:opacity-45 dark:border-[#2E2B26] dark:bg-[#1E1C19] dark:text-[#E8E3DA] dark:hover:border-[#443F38] dark:hover:bg-[#262420]"
          >
            <Download className="h-3.5 w-3.5 text-[#176B53] dark:text-[#34B384]" />
            <span className="hidden sm:inline">Export CSV</span>
            {filteredCount > 0 && (
              <span className="rounded-md bg-[#EFECE5] px-1.5 py-0.5 text-[10px] font-bold tabular-nums text-[#5C564E] dark:bg-[#2E2B26] dark:text-[#C5BEB3]">
                {filteredCount}
              </span>
            )}
          </button>

          {/* LocalStorage Data Management Popover */}
          <div className="relative" ref={menuRef}>
            <button
              type="button"
              onClick={() => setDataMenuOpen((prev) => !prev)}
              aria-expanded={dataMenuOpen}
              aria-label="Manage local data"
              title="Manage stored data"
              className={`inline-flex items-center gap-1.5 rounded-xl border p-2 text-xs font-medium transition ${
                dataMenuOpen
                  ? 'border-[#176B53] bg-white text-[#191815] ring-2 ring-[#176B53]/15 dark:border-[#34B384] dark:bg-[#1E1C19] dark:text-[#F4F1EA]'
                  : 'border-[#E4DFD5] bg-white text-[#5C564E] hover:border-[#C9C1B2] hover:text-[#191815] dark:border-[#2E2B26] dark:bg-[#1E1C19] dark:text-[#A39C91] dark:hover:border-[#443F38] dark:hover:text-[#F4F1EA]'
              }`}
            >
              <Database className="h-4 w-4" />
            </button>

            {dataMenuOpen && (
              <div className="animate-dropdown absolute right-0 z-50 mt-2 w-56 overflow-hidden rounded-2xl border border-[#DFD9CE] bg-white/98 p-1.5 shadow-[0_14px_34px_-8px_rgba(25,24,21,0.16)] backdrop-blur-md dark:border-[#35312B] dark:bg-[#1E1C19]/98">
                <div className="px-2.5 py-1.5 text-[10px] font-bold uppercase tracking-wider text-[#8C857B] dark:text-[#878076]">
                  LocalStorage Data
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setDataMenuOpen(false)
                    onResetDemo()
                  }}
                  className="flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-left text-xs font-medium text-[#2E2B26] transition hover:bg-[#F3F0E9] dark:text-[#E8E3DA] dark:hover:bg-[#2A2722]"
                >
                  <RotateCcw className="h-3.5 w-3.5 text-[#176B53] dark:text-[#34B384]" />
                  Load Sample Dataset
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setDataMenuOpen(false)
                    onClearAll()
                  }}
                  className="flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-left text-xs font-medium text-[#C84332] transition hover:bg-[#FCEEEA] dark:text-[#E86F5E] dark:hover:bg-[#2E1714]"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Clear All Transactions
                </button>
              </div>
            )}
          </div>

          {/* Theme Toggle */}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="rounded-xl border border-[#E4DFD5] bg-white p-2 text-[#5C564E] transition hover:border-[#C9C1B2] hover:text-[#191815] dark:border-[#2E2B26] dark:bg-[#1E1C19] dark:text-[#A39C91] dark:hover:border-[#443F38] dark:hover:text-[#F4F1EA]"
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4 text-[#E5B869]" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </button>

          {/* Primary Add CTA */}
          <button
            type="button"
            onClick={onQuickAddClick}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#191815] px-3.5 py-2 text-xs font-semibold text-[#FAF8F4] shadow-xs transition hover:bg-[#2E2B26] active:scale-[0.98] dark:bg-[#34B384] dark:text-[#111110] dark:hover:bg-[#45C496]"
          >
            <Plus className="h-4 w-4" />
            <span>Add Expense</span>
          </button>
        </div>
      </div>
    </header>
  )
}
