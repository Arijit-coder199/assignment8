import { Check, CreditCard, PlusCircle, Sparkles, X } from 'lucide-react'
import { useMemo, useState } from 'react'
import {
  CURRENCIES,
  getCategoriesByType,
  PAYMENT_METHODS,
} from '../data/categories'
import { getTodayISO } from '../utils/formatters'
import CategoryIcon from './CategoryIcon'
import SelectDropdown from './SelectDropdown'

export default function TransactionForm({
  currency,
  editingTransaction,
  onSave,
  onCancelEdit,
  highlightPulse,
  inputRef,
}) {
  const [type, setType] = useState(editingTransaction?.type || 'expense')
  const [title, setTitle] = useState(editingTransaction?.title || '')
  const [amount, setAmount] = useState(
    editingTransaction ? String(editingTransaction.amount) : ''
  )
  const [category, setCategory] = useState(editingTransaction?.category || 'food')
  const [date, setDate] = useState(editingTransaction?.date || getTodayISO())
  const [paymentMethod, setPaymentMethod] = useState(
    editingTransaction?.paymentMethod || 'UPI'
  )
  const [notes, setNotes] = useState(editingTransaction?.notes || '')
  const [error, setError] = useState('')

  const categories = getCategoriesByType(type)
  const currencyConfig = CURRENCIES[currency] || CURRENCIES.INR

  const paymentOptions = useMemo(
    () => PAYMENT_METHODS.map((method) => ({ value: method, label: method })),
    []
  )

  const handleTypeSwitch = (nextType) => {
    setType(nextType)
    const nextCats = getCategoriesByType(nextType)
    if (!nextCats.some((c) => c.id === category)) {
      setCategory(nextCats[0].id)
    }
    setError('')
  }

  const handleQuickAddAmount = (delta) => {
    const current = Number(amount) || 0
    setAmount(String(current + delta))
    setError('')
  }

  const resetFields = () => {
    setTitle('')
    setAmount('')
    setNotes('')
    setDate(getTodayISO())
    setError('')
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const cleanTitle = title.trim()
    const numericAmount = Number(amount)

    if (!cleanTitle) {
      setError('Please enter a title or merchant name.')
      return
    }
    if (!Number.isFinite(numericAmount) || numericAmount <= 0) {
      setError('Please enter an amount greater than 0.')
      return
    }
    if (!date) {
      setError('Please choose a valid transaction date.')
      return
    }

    onSave({
      id: editingTransaction?.id,
      title: cleanTitle,
      type,
      category,
      amount: Math.round(numericAmount * 100) / 100,
      date,
      paymentMethod,
      notes: notes.trim(),
    })

    if (!editingTransaction) {
      resetFields()
    }
  }

  return (
    <div
      id="transaction-form-card"
      className={`rounded-2xl border bg-white p-5 shadow-[0_1px_2px_rgba(25,24,21,0.04)] transition-all duration-300 dark:bg-[#1A1917] ${
        highlightPulse
          ? 'border-[#176B53] ring-4 ring-[#176B53]/20 dark:border-[#34B384]'
          : editingTransaction
            ? 'border-[#C98A2B] ring-2 ring-[#C98A2B]/20 dark:border-[#E5B869]/60'
            : 'border-[#E4DFD5] dark:border-[#2E2B26]'
      }`}
    >
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h2 className="text-base font-bold text-[#191815] dark:text-[#F4F1EA]">
            {editingTransaction ? 'Edit Transaction' : 'Record Transaction'}
          </h2>
          <p className="text-xs text-[#6B655C] dark:text-[#9E978D]">
            {editingTransaction
              ? 'Update details and save changes'
              : 'Add an expense or income entry'}
          </p>
        </div>

        {editingTransaction ? (
          <button
            type="button"
            onClick={() => {
              onCancelEdit()
              resetFields()
            }}
            className="inline-flex items-center gap-1 rounded-lg bg-[#F2EFE8] px-2.5 py-1 text-xs font-semibold text-[#4A463F] hover:bg-[#E7E2D8] dark:bg-[#24221E] dark:text-[#D8D3C9] dark:hover:bg-[#2E2B26]"
          >
            <X className="h-3.5 w-3.5" />
            Cancel
          </button>
        ) : (
          <span className="inline-flex items-center gap-1 rounded-full bg-[#F2EFE8] px-2.5 py-1 text-[11px] font-medium text-[#5C564E] dark:bg-[#24221E] dark:text-[#C5BEB3]">
            <Sparkles className="h-3 w-3 text-[#176B53] dark:text-[#45C496]" />
            Auto-saved
          </span>
        )}
      </div>

      {/* Expense / Income Segmented Switch */}
      <div className="mb-4 grid grid-cols-2 rounded-xl bg-[#EFECE5] p-1 dark:bg-[#24221E]">
        <button
          type="button"
          onClick={() => handleTypeSwitch('expense')}
          className={`rounded-lg py-2 text-xs font-semibold transition ${
            type === 'expense'
              ? 'bg-white text-[#C84332] shadow-xs dark:bg-[#1A1917] dark:text-[#E86F5E]'
              : 'text-[#6B655C] hover:text-[#191815] dark:text-[#9E978D] dark:hover:text-[#F4F1EA]'
          }`}
        >
          Expense
        </button>
        <button
          type="button"
          onClick={() => handleTypeSwitch('income')}
          className={`rounded-lg py-2 text-xs font-semibold transition ${
            type === 'income'
              ? 'bg-white text-[#157F5C] shadow-xs dark:bg-[#1A1917] dark:text-[#45C496]'
              : 'text-[#6B655C] hover:text-[#191815] dark:text-[#9E978D] dark:hover:text-[#F4F1EA]'
          }`}
        >
          Income
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-3.5" noValidate>
        {/* Amount Input + Quick Chips */}
        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <label
              htmlFor="tx-amount"
              className="text-xs font-semibold text-[#3A3732] dark:text-[#D8D3C9]"
            >
              Amount ({currencyConfig.symbol})
            </label>
            <div className="flex items-center gap-1">
              {currencyConfig.quickAmounts.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => handleQuickAddAmount(chip)}
                  className="rounded-md bg-[#EFECE5] px-1.5 py-0.5 text-[10px] font-semibold tabular-nums text-[#5C564E] transition hover:bg-[#E2DDD2] dark:bg-[#24221E] dark:text-[#C5BEB3] dark:hover:bg-[#322F29]"
                >
                  +{currencyConfig.symbol}
                  {chip}
                </button>
              ))}
            </div>
          </div>
          <div className="relative">
            <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-base font-bold text-[#8C857B]">
              {currencyConfig.symbol}
            </span>
            <input
              ref={inputRef}
              id="tx-amount"
              type="number"
              step="0.01"
              min="0.01"
              placeholder="0.00"
              value={amount}
              onChange={(e) => {
                setAmount(e.target.value)
                if (error) setError('')
              }}
              className="w-full rounded-xl border border-[#E4DFD5] bg-[#FAF8F4] py-2.5 pl-9 pr-3.5 text-lg font-bold tabular-nums text-[#191815] transition placeholder:text-[#A39C91] focus:border-[#176B53] focus:bg-white focus:outline-none dark:border-[#2E2B26] dark:bg-[#24221E] dark:text-[#F4F1EA] dark:focus:border-[#34B384] dark:focus:bg-[#1E1C19]"
            />
          </div>
        </div>

        {/* Title */}
        <div>
          <label
            htmlFor="tx-title"
            className="mb-1.5 block text-xs font-semibold text-[#3A3732] dark:text-[#D8D3C9]"
          >
            Description
          </label>
          <input
            id="tx-title"
            type="text"
            maxLength={80}
            placeholder={
              type === 'expense' ? 'e.g., Campus Cafe Lunch' : 'e.g., Internship Stipend'
            }
            value={title}
            onChange={(e) => {
              setTitle(e.target.value)
              if (error) setError('')
            }}
            className="w-full rounded-xl border border-[#E4DFD5] bg-[#FAF8F4] px-3.5 py-2 text-sm text-[#191815] transition placeholder:text-[#A39C91] focus:border-[#176B53] focus:bg-white focus:outline-none dark:border-[#2E2B26] dark:bg-[#24221E] dark:text-[#F4F1EA] dark:focus:border-[#34B384] dark:focus:bg-[#1E1C19]"
          />
        </div>

        {/* Category Picker */}
        <div>
          <span className="mb-1.5 block text-xs font-semibold text-[#3A3732] dark:text-[#D8D3C9]">
            Category
          </span>
          <div className="grid max-h-44 grid-cols-2 gap-1.5 overflow-y-auto pr-0.5">
            {categories.map((cat) => {
              const selected = cat.id === category
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setCategory(cat.id)}
                  className={`flex items-center gap-2 rounded-xl border px-2.5 py-2 text-left text-xs font-medium transition ${
                    selected
                      ? 'border-[#191815] bg-[#191815] text-[#FAF8F4] shadow-xs dark:border-[#34B384] dark:bg-[#34B384]/18 dark:text-[#6CE0B3]'
                      : 'border-[#E4DFD5] bg-[#FAF8F4]/70 text-[#3A3732] hover:border-[#C9C1B2] hover:bg-white dark:border-[#2E2B26] dark:bg-[#24221E] dark:text-[#D8D3C9] dark:hover:bg-[#2B2823]'
                  }`}
                >
                  <span
                    className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg"
                    style={{
                      backgroundColor: selected ? 'rgba(255,255,255,0.16)' : `${cat.color}1C`,
                      color: selected ? '#fff' : cat.color,
                    }}
                  >
                    <CategoryIcon name={cat.icon} className="h-3.5 w-3.5" />
                  </span>
                  <span className="truncate">{cat.label}</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Date & Custom Payment Method Dropdown */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label
              htmlFor="tx-date"
              className="mb-1.5 block text-xs font-semibold text-[#3A3732] dark:text-[#D8D3C9]"
            >
              Date
            </label>
            <input
              id="tx-date"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full rounded-xl border border-[#E4DFD5] bg-[#FAF8F4] px-3 py-2 text-xs font-semibold text-[#191815] focus:border-[#176B53] focus:bg-white focus:outline-none dark:border-[#2E2B26] dark:bg-[#24221E] dark:text-[#F4F1EA] dark:focus:border-[#34B384]"
            />
          </div>

          <div>
            <span className="mb-1.5 block text-xs font-semibold text-[#3A3732] dark:text-[#D8D3C9]">
              Payment Method
            </span>
            <SelectDropdown
              value={paymentMethod}
              onChange={setPaymentMethod}
              options={paymentOptions}
              ariaLabel="Payment Method"
              leadingIcon={CreditCard}
              align="right"
              triggerClassName="w-full"
              menuClassName="w-full min-w-[160px]"
            />
          </div>
        </div>

        {/* Notes */}
        <div>
          <label
            htmlFor="tx-notes"
            className="mb-1.5 block text-xs font-semibold text-[#3A3732] dark:text-[#D8D3C9]"
          >
            Notes <span className="font-normal text-[#8C857B]">(optional)</span>
          </label>
          <input
            id="tx-notes"
            type="text"
            maxLength={140}
            placeholder="Receipt details, split info..."
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="w-full rounded-xl border border-[#E4DFD5] bg-[#FAF8F4] px-3.5 py-2 text-xs text-[#191815] transition placeholder:text-[#A39C91] focus:border-[#176B53] focus:bg-white focus:outline-none dark:border-[#2E2B26] dark:bg-[#24221E] dark:text-[#F4F1EA] dark:focus:border-[#34B384]"
          />
        </div>

        {error && (
          <p
            role="alert"
            className="rounded-xl border border-[#F3CCC5] bg-[#FCEEEA] px-3 py-2 text-xs font-medium text-[#9E3123] dark:border-[#562822] dark:bg-[#2E1714] dark:text-[#F09285]"
          >
            {error}
          </p>
        )}

        <button
          type="submit"
          className={`flex w-full items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-semibold text-white shadow-xs transition active:scale-[0.99] ${
            editingTransaction
              ? 'bg-[#B87A1D] hover:bg-[#9E6716]'
              : type === 'expense'
                ? 'bg-[#191815] hover:bg-[#2E2B26] dark:bg-[#34B384] dark:text-[#111110] dark:hover:bg-[#45C496]'
                : 'bg-[#176B53] hover:bg-[#135945] dark:bg-[#34B384] dark:text-[#111110] dark:hover:bg-[#45C496]'
          }`}
        >
          {editingTransaction ? (
            <>
              <Check className="h-4 w-4" />
              Save Changes
            </>
          ) : (
            <>
              <PlusCircle className="h-4 w-4" />
              {type === 'expense' ? 'Add Expense' : 'Add Income'}
            </>
          )}
        </button>
      </form>
    </div>
  )
}
