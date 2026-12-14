import {
  ArrowUpDown,
  FilterX,
  Layers,
  Pencil,
  RotateCcw,
  Search,
  Trash2,
  X,
} from 'lucide-react'
import { useMemo } from 'react'
import {
  EXPENSE_CATEGORIES,
  getCategoryMeta,
  INCOME_CATEGORIES,
} from '../data/categories'
import { formatCurrency, formatDate } from '../utils/formatters'
import CategoryIcon from './CategoryIcon'
import SelectDropdown from './SelectDropdown'

const SORT_OPTIONS = [
  { value: 'date_desc', label: 'Newest First', sublabel: 'Latest date on top' },
  { value: 'date_asc', label: 'Oldest First', sublabel: 'Chronological order' },
  { value: 'amount_desc', label: 'Highest Amount', sublabel: 'Largest first' },
  { value: 'amount_asc', label: 'Lowest Amount', sublabel: 'Smallest first' },
]

export default function TransactionLedger({
  transactions,
  totalScopedCount,
  currency,
  searchQuery,
  onSearchChange,
  typeFilter,
  onTypeFilterChange,
  categoryFilter,
  onCategoryFilterChange,
  sortBy,
  onSortByChange,
  onResetFilters,
  onEdit,
  onDelete,
  editingId,
  onResetDemo,
  onFocusAddForm,
}) {
  const hasActiveFilters =
    searchQuery.trim() !== '' || typeFilter !== 'all' || categoryFilter !== 'ALL'

  const filteredNet = transactions.reduce((sum, tx) => {
    const val = Number(tx.amount) || 0
    return tx.type === 'income' ? sum + val : sum - val
  }, 0)

  const categoryOptions = useMemo(() => {
    return [
      { value: 'ALL', label: 'All Categories' },
      ...EXPENSE_CATEGORIES.map((cat) => ({
        value: cat.id,
        label: cat.label,
        color: cat.color,
        icon: cat.icon,
        group: 'Expenses',
      })),
      ...INCOME_CATEGORIES.map((cat) => ({
        value: cat.id,
        label: cat.label,
        color: cat.color,
        icon: cat.icon,
        group: 'Income',
      })),
    ]
  }, [])

  return (
    <div className="flex flex-col rounded-2xl border border-[#E4DFD5] bg-white shadow-[0_1px_2px_rgba(25,24,21,0.04)] dark:border-[#2E2B26] dark:bg-[#1A1917]">
      {/* Header + Toolbar */}
      <div className="border-b border-[#EFECE5] p-5 dark:border-[#2E2B26]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-bold text-[#191815] dark:text-[#F4F1EA]">
              Transactions Ledger
            </h2>
            <p className="text-xs text-[#6B655C] dark:text-[#9E978D]">
              Showing{' '}
              <span className="font-semibold tabular-nums text-[#191815] dark:text-[#F4F1EA]">
                {transactions.length}
              </span>{' '}
              of{' '}
              <span className="tabular-nums">{totalScopedCount}</span> entries
              {transactions.length > 0 && (
                <>
                  {' '}
                  · Net:{' '}
                  <span
                    className={`font-semibold tabular-nums ${
                      filteredNet >= 0
                        ? 'text-[#157F5C] dark:text-[#45C496]'
                        : 'text-[#C84332] dark:text-[#E86F5E]'
                    }`}
                  >
                    {filteredNet >= 0 ? '+' : '-'}
                    {formatCurrency(Math.abs(filteredNet), currency)}
                  </span>
                </>
              )}
            </p>
          </div>

          {/* Type Filter Segmented Control */}
          <div className="inline-flex rounded-xl bg-[#EFECE5] p-1 dark:bg-[#24221E]">
            {[
              { id: 'all', label: 'All' },
              { id: 'expense', label: 'Expenses' },
              { id: 'income', label: 'Income' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => onTypeFilterChange(tab.id)}
                className={`rounded-lg px-3 py-1 text-xs font-semibold transition ${
                  typeFilter === tab.id
                    ? 'bg-white text-[#191815] shadow-xs dark:bg-[#1A1917] dark:text-[#F4F1EA]'
                    : 'text-[#6B655C] hover:text-[#191815] dark:text-[#9E978D] dark:hover:text-[#F4F1EA]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Search, Custom Category Filter & Custom Sort Dropdown */}
        <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-12">
          {/* Search Input */}
          <div className="relative sm:col-span-5">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8C857B]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search title, note, payment..."
              aria-label="Search transactions"
              className="w-full rounded-xl border border-[#E4DFD5] bg-[#FAF8F4] py-2 pl-9 pr-8 text-xs text-[#191815] transition placeholder:text-[#A39C91] focus:border-[#176B53] focus:bg-white focus:outline-none dark:border-[#2E2B26] dark:bg-[#24221E] dark:text-[#F4F1EA] dark:focus:border-[#34B384]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-0.5 text-[#8C857B] hover:bg-[#E4DFD5] hover:text-[#191815] dark:hover:bg-[#35312B] dark:hover:text-[#F4F1EA]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          {/* Custom Searchable Category Filter Dropdown */}
          <div className="sm:col-span-4">
            <SelectDropdown
              value={categoryFilter}
              onChange={onCategoryFilterChange}
              options={categoryOptions}
              ariaLabel="Filter by category"
              leadingIcon={Layers}
              searchable
              searchPlaceholder="Find category..."
              triggerClassName="w-full"
              menuClassName="w-full min-w-[230px]"
            />
          </div>

          {/* Custom Sort Dropdown */}
          <div className="sm:col-span-3">
            <SelectDropdown
              value={sortBy}
              onChange={onSortByChange}
              options={SORT_OPTIONS}
              ariaLabel="Sort transactions"
              leadingIcon={ArrowUpDown}
              align="right"
              triggerClassName="w-full"
              menuClassName="w-full min-w-[190px]"
            />
          </div>
        </div>

        {/* Active Filters Strip */}
        {hasActiveFilters && (
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-medium text-[#8C857B]">Active filters:</span>
            {typeFilter !== 'all' && (
              <button
                type="button"
                onClick={() => onTypeFilterChange('all')}
                className="inline-flex items-center gap-1 rounded-full bg-[#EFECE5] px-2.5 py-0.5 text-[11px] font-semibold text-[#3A3732] hover:bg-[#E4DFD5] dark:bg-[#24221E] dark:text-[#D8D3C9]"
              >
                Type: {typeFilter}
                <X className="h-3 w-3" />
              </button>
            )}
            {categoryFilter !== 'ALL' && (
              <button
                type="button"
                onClick={() => onCategoryFilterChange('ALL')}
                className="inline-flex items-center gap-1 rounded-full bg-[#EAF5F0] px-2.5 py-0.5 text-[11px] font-semibold text-[#135945] hover:bg-[#DCEEE6] dark:bg-[#132921] dark:text-[#5FD1A8]"
              >
                Category: {getCategoryMeta(categoryFilter).label}
                <X className="h-3 w-3" />
              </button>
            )}
            {searchQuery.trim() && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                className="inline-flex items-center gap-1 rounded-full bg-[#EFECE5] px-2.5 py-0.5 text-[11px] font-semibold text-[#3A3732] hover:bg-[#E4DFD5] dark:bg-[#24221E] dark:text-[#D8D3C9]"
              >
                "{searchQuery.trim()}"
                <X className="h-3 w-3" />
              </button>
            )}
            <button
              type="button"
              onClick={onResetFilters}
              className="ml-auto inline-flex items-center gap-1 text-xs font-semibold text-[#176B53] hover:text-[#135945] dark:text-[#45C496]"
            >
              <FilterX className="h-3.5 w-3.5" />
              Clear all
            </button>
          </div>
        )}
      </div>

      {/* Transactions List */}
      {transactions.length === 0 ? (
        <div className="flex flex-col items-center justify-center px-6 py-14 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F2EFE8] text-[#8C857B] dark:bg-[#24221E]">
            <Search className="h-5 w-5" />
          </div>
          <h3 className="mt-3 text-sm font-semibold text-[#191815] dark:text-[#F4F1EA]">
            {totalScopedCount === 0
              ? 'No transactions in this period yet'
              : 'No matching transactions'}
          </h3>
          <p className="mt-1 max-w-sm text-xs text-[#6B655C] dark:text-[#9E978D]">
            {totalScopedCount === 0
              ? 'Add an expense or income entry to populate your charts and monthly summary, or restore the sample dataset.'
              : 'Try adjusting your search query, category filter, or type filter.'}
          </p>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
            {hasActiveFilters ? (
              <button
                type="button"
                onClick={onResetFilters}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#191815] px-3.5 py-2 text-xs font-semibold text-[#FAF8F4] hover:bg-[#2E2B26] dark:bg-[#34B384] dark:text-[#111110]"
              >
                <FilterX className="h-3.5 w-3.5" />
                Reset Filters
              </button>
            ) : (
              <>
                <button
                  type="button"
                  onClick={onFocusAddForm}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#191815] px-3.5 py-2 text-xs font-semibold text-[#FAF8F4] hover:bg-[#2E2B26] dark:bg-[#34B384] dark:text-[#111110]"
                >
                  Add First Transaction
                </button>
                <button
                  type="button"
                  onClick={onResetDemo}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#E4DFD5] bg-white px-3.5 py-2 text-xs font-semibold text-[#3A3732] hover:bg-[#FAF8F4] dark:border-[#2E2B26] dark:bg-[#24221E] dark:text-[#E8E3DA]"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Load Sample Data
                </button>
              </>
            )}
          </div>
        </div>
      ) : (
        <ul className="max-h-[600px] divide-y divide-[#F2EFE8] overflow-y-auto dark:divide-[#272420]">
          {transactions.map((tx) => {
            const cat = getCategoryMeta(tx.category)
            const isIncome = tx.type === 'income'
            const isEditing = editingId === tx.id

            return (
              <li
                key={tx.id}
                className={`group flex items-center justify-between gap-3 px-4 py-3.5 transition sm:px-5 ${
                  isEditing
                    ? 'bg-[#FBF3E6] dark:bg-[#2B2112]/60'
                    : 'hover:bg-[#FAF8F4] dark:hover:bg-[#211F1C]'
                }`}
              >
                {/* Left: Icon + Title + Meta */}
                <div className="flex min-w-0 items-center gap-3.5">
                  <div
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                    style={{
                      backgroundColor: `${cat.color}1C`,
                      color: cat.color,
                    }}
                  >
                    <CategoryIcon name={cat.icon} className="h-4.5 w-4.5" />
                  </div>

                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="truncate text-sm font-semibold text-[#191815] dark:text-[#F4F1EA]">
                        {tx.title}
                      </p>
                      <button
                        type="button"
                        onClick={() =>
                          onCategoryFilterChange(
                            categoryFilter === tx.category ? 'ALL' : tx.category
                          )
                        }
                        title={`Filter by ${cat.label}`}
                        className={`inline-flex items-center rounded-md px-2 py-0.5 text-[11px] font-semibold ring-1 transition hover:opacity-85 ${cat.badgeClass}`}
                      >
                        {cat.label}
                      </button>
                    </div>

                    <div className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#6B655C] dark:text-[#9E978D]">
                      <span className="tabular-nums">{formatDate(tx.date)}</span>
                      {tx.paymentMethod && (
                        <>
                          <span className="text-[#CFC7B9] dark:text-[#443F38]">•</span>
                          <span>{tx.paymentMethod}</span>
                        </>
                      )}
                      {tx.notes && (
                        <>
                          <span className="hidden text-[#CFC7B9] sm:inline dark:text-[#443F38]">
                            •
                          </span>
                          <span className="hidden max-w-[220px] truncate sm:inline">
                            {tx.notes}
                          </span>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                {/* Right: Amount + Actions */}
                <div className="flex shrink-0 items-center gap-2 sm:gap-3">
                  <span
                    className={`text-sm font-bold tabular-nums sm:text-base ${
                      isIncome
                        ? 'text-[#157F5C] dark:text-[#45C496]'
                        : 'text-[#191815] dark:text-[#F4F1EA]'
                    }`}
                  >
                    {isIncome ? '+' : '-'}
                    {formatCurrency(tx.amount, currency)}
                  </span>

                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => onEdit(tx)}
                      aria-label={`Edit ${tx.title}`}
                      title="Edit transaction"
                      className="rounded-lg p-1.5 text-[#8C857B] transition hover:bg-[#EFECE5] hover:text-[#191815] dark:hover:bg-[#2E2B26] dark:hover:text-[#F4F1EA]"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onDelete(tx.id)}
                      aria-label={`Delete ${tx.title}`}
                      title="Delete transaction"
                      className="rounded-lg p-1.5 text-[#8C857B] transition hover:bg-[#FCEEEA] hover:text-[#C84332] dark:hover:bg-[#2E1714] dark:hover:text-[#E86F5E]"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
