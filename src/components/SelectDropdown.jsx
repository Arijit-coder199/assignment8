import { Check, ChevronDown, Search } from 'lucide-react'
import { useEffect, useId, useMemo, useRef, useState } from 'react'
import CategoryIcon from './CategoryIcon'

export default function SelectDropdown({
  value,
  onChange,
  options,
  placeholder = 'Select...',
  ariaLabel,
  leadingIcon: LeadingIcon = null,
  searchable = false,
  searchPlaceholder = 'Search...',
  align = 'left',
  menuClassName = 'min-w-full w-max max-w-[280px]',
  triggerClassName = '',
  compact = false,
  pill = false,
}) {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(-1)

  const containerRef = useRef(null)
  const searchInputRef = useRef(null)
  const listboxId = useId()

  const selectedOption = useMemo(
    () => options.find((opt) => opt.value === value) || null,
    [options, value]
  )

  const filteredOptions = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return options
    return options.filter((opt) => {
      const text = [opt.label, opt.sublabel, opt.group]
        .filter(Boolean)
        .join(' ')
        .toLowerCase()
      return text.includes(q)
    })
  }, [options, query])

  // Group filtered options while preserving display order
  const groupedSections = useMemo(() => {
    const sections = []
    const groupMap = new Map()

    filteredOptions.forEach((opt, flatIndex) => {
      const groupName = opt.group || ''
      if (!groupMap.has(groupName)) {
        const section = { group: groupName, items: [] }
        groupMap.set(groupName, section)
        sections.push(section)
      }
      groupMap.get(groupName).items.push({ ...opt, flatIndex })
    })

    return sections
  }, [filteredOptions])

  useEffect(() => {
    if (!open) return

    function handleOutsideClick(e) {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false)
      }
    }

    function handleEscape(e) {
      if (e.key === 'Escape') {
        setOpen(false)
      }
    }

    document.addEventListener('mousedown', handleOutsideClick)
    document.addEventListener('keydown', handleEscape)
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick)
      document.removeEventListener('keydown', handleEscape)
    }
  }, [open])

  const openMenu = () => {
    setQuery('')
    const currentIdx = options.findIndex((o) => o.value === value)
    setActiveIndex(currentIdx >= 0 ? currentIdx : 0)
    setOpen(true)
    if (searchable) {
      setTimeout(() => searchInputRef.current?.focus(), 20)
    }
  }

  const toggleMenu = () => {
    if (open) {
      setOpen(false)
    } else {
      openMenu()
    }
  }

  const selectOption = (opt) => {
    onChange(opt.value)
    setOpen(false)
    setQuery('')
  }

  const handleKeyDown = (e) => {
    if (!open) {
      if (e.key === 'ArrowDown' || e.key === 'Enter' || e.key === ' ') {
        e.preventDefault()
        openMenu()
      }
      return
    }

    if (filteredOptions.length === 0) return

    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setActiveIndex((prev) => (prev + 1) % filteredOptions.length)
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActiveIndex((prev) =>
        prev <= 0 ? filteredOptions.length - 1 : prev - 1
      )
    } else if (e.key === 'Home') {
      e.preventDefault()
      setActiveIndex(0)
    } else if (e.key === 'End') {
      e.preventDefault()
      setActiveIndex(filteredOptions.length - 1)
    } else if (e.key === 'Enter') {
      e.preventDefault()
      const picked = filteredOptions[activeIndex]
      if (picked) selectOption(picked)
    }
  }

  return (
    <div
      ref={containerRef}
      className={`relative inline-block ${triggerClassName}`}
      onKeyDown={handleKeyDown}
    >
      {/* Custom Trigger */}
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? listboxId : undefined}
        aria-label={ariaLabel}
        onClick={toggleMenu}
        className={`group flex w-full items-center justify-between gap-2 border text-left transition-all focus:outline-none ${
          pill ? 'rounded-xl' : 'rounded-xl'
        } ${
          compact ? 'px-2.5 py-1.5 text-xs' : 'px-3 py-2 text-xs'
        } ${
          open
            ? 'border-[#176B53] bg-white text-[#191815] ring-2 ring-[#176B53]/15 dark:border-[#34B384] dark:bg-[#1A1917] dark:text-[#F4F1EA] dark:ring-[#34B384]/20'
            : 'border-[#E4DFD5] bg-[#FAF8F4] text-[#191815] hover:border-[#C9C1B2] hover:bg-white dark:border-[#2E2B26] dark:bg-[#24221E] dark:text-[#F4F1EA] dark:hover:border-[#443F38] dark:hover:bg-[#2A2823]'
        }`}
      >
        <span className="flex min-w-0 items-center gap-2">
          {selectedOption?.icon ? (
            <span
              className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md"
              style={{
                backgroundColor: selectedOption.color
                  ? `${selectedOption.color}1C`
                  : 'rgba(25,24,21,0.06)',
                color: selectedOption.color || 'currentColor',
              }}
            >
              <CategoryIcon name={selectedOption.icon} className="h-3 w-3" />
            </span>
          ) : selectedOption?.color ? (
            <span
              className="h-2.5 w-2.5 shrink-0 rounded-full"
              style={{ backgroundColor: selectedOption.color }}
            />
          ) : LeadingIcon ? (
            <LeadingIcon className="h-3.5 w-3.5 shrink-0 text-[#78716C] dark:text-[#A39C91]" />
          ) : null}

          <span className="truncate font-semibold">
            {selectedOption ? selectedOption.label : placeholder}
          </span>

          {selectedOption?.badge && (
            <span className="hidden rounded-md bg-[#EFECE5] px-1.5 py-0.5 text-[10px] font-semibold text-[#6B655C] sm:inline-block dark:bg-[#2E2B26] dark:text-[#C7C0B5]">
              {selectedOption.badge}
            </span>
          )}
        </span>

        <ChevronDown
          className={`h-3.5 w-3.5 shrink-0 text-[#78716C] transition-transform duration-150 dark:text-[#A39C91] ${
            open ? 'rotate-180 text-[#176B53] dark:text-[#34B384]' : ''
          }`}
        />
      </button>

      {/* Custom Floating Popover */}
      {open && (
        <div
          id={listboxId}
          role="listbox"
          aria-label={ariaLabel}
          className={`animate-dropdown absolute z-50 mt-1.5 overflow-hidden rounded-2xl border border-[#DFD9CE] bg-white/98 p-1.5 shadow-[0_14px_34px_-8px_rgba(25,24,21,0.16)] backdrop-blur-md dark:border-[#35312B] dark:bg-[#1E1C19]/98 dark:shadow-[0_16px_38px_-8px_rgba(0,0,0,0.65)] ${
            align === 'right' ? 'right-0' : 'left-0'
          } ${menuClassName}`}
        >
          {searchable && (
            <div className="mb-1.5 border-b border-[#EFECE5] pb-1.5 dark:border-[#2E2B26]">
              <div className="relative">
                <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#8C857B]" />
                <input
                  ref={searchInputRef}
                  type="text"
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value)
                    setActiveIndex(0)
                  }}
                  placeholder={searchPlaceholder}
                  className="w-full rounded-lg bg-[#F6F4EF] py-1.5 pl-8 pr-2.5 text-xs text-[#191815] placeholder:text-[#8C857B] focus:outline-none focus:ring-1 focus:ring-[#176B53] dark:bg-[#292621] dark:text-[#F4F1EA] dark:placeholder:text-[#7E786F] dark:focus:ring-[#34B384]"
                />
              </div>
            </div>
          )}

          <div className="max-h-64 overflow-y-auto pr-0.5">
            {filteredOptions.length === 0 ? (
              <p className="px-3 py-4 text-center text-xs text-[#78716C] dark:text-[#A39C91]">
                No matches found
              </p>
            ) : (
              groupedSections.map((section) => (
                <div key={section.group || 'default'} className="mb-1 last:mb-0">
                  {section.group && (
                    <div className="px-2.5 pb-1 pt-1.5 text-[10px] font-bold uppercase tracking-wider text-[#8C857B] dark:text-[#878076]">
                      {section.group}
                    </div>
                  )}
                  <div className="space-y-0.5">
                    {section.items.map((opt) => {
                      const isSelected = opt.value === value
                      const isHighlighted = opt.flatIndex === activeIndex

                      return (
                        <button
                          key={opt.value}
                          type="button"
                          role="option"
                          aria-selected={isSelected}
                          onMouseEnter={() => setActiveIndex(opt.flatIndex)}
                          onClick={() => selectOption(opt)}
                          className={`flex w-full items-center justify-between gap-2.5 rounded-xl px-2.5 py-2 text-left text-xs transition ${
                            isSelected
                              ? 'bg-[#176B53]/10 font-semibold text-[#135945] dark:bg-[#34B384]/15 dark:text-[#6CE0B3]'
                              : isHighlighted
                                ? 'bg-[#F3F0E9] text-[#191815] dark:bg-[#2A2722] dark:text-[#F4F1EA]'
                                : 'text-[#3A3732] hover:bg-[#F3F0E9] dark:text-[#D8D3C9] dark:hover:bg-[#2A2722]'
                          }`}
                        >
                          <span className="flex min-w-0 items-center gap-2.5">
                            {opt.icon ? (
                              <span
                                className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg"
                                style={{
                                  backgroundColor: opt.color
                                    ? `${opt.color}1C`
                                    : 'rgba(25,24,21,0.06)',
                                  color: opt.color || 'currentColor',
                                }}
                              >
                                <CategoryIcon name={opt.icon} className="h-3.5 w-3.5" />
                              </span>
                            ) : opt.color ? (
                              <span
                                className="h-2.5 w-2.5 shrink-0 rounded-full"
                                style={{ backgroundColor: opt.color }}
                              />
                            ) : null}

                            <span className="min-w-0">
                              <span className="block truncate">{opt.label}</span>
                              {opt.sublabel && (
                                <span className="block truncate text-[10px] font-normal text-[#78716C] dark:text-[#9A9389]">
                                  {opt.sublabel}
                                </span>
                              )}
                            </span>
                          </span>

                          <span className="flex shrink-0 items-center gap-1.5">
                            {opt.badge && (
                              <span className="rounded-md bg-[#EFECE5] px-1.5 py-0.5 text-[10px] font-semibold tabular-nums text-[#6B655C] dark:bg-[#2E2B26] dark:text-[#B8B2A9]">
                                {opt.badge}
                              </span>
                            )}
                            {isSelected && (
                              <Check className="h-3.5 w-3.5 text-[#176B53] dark:text-[#34B384]" />
                            )}
                          </span>
                        </button>
                      )
                    })}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  )
}
