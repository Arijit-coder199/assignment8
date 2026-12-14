export const EXPENSE_CATEGORIES = [
  {
    id: 'food',
    label: 'Food & Dining',
    color: '#D96B27',
    icon: 'Utensils',
    badgeClass:
      'bg-[#FDF2EA] text-[#A84A12] ring-[#F4D6C0] dark:bg-[#2F1E14] dark:text-[#F4A675] dark:ring-[#573420]',
  },
  {
    id: 'groceries',
    label: 'Groceries',
    color: '#176B53',
    icon: 'ShoppingCart',
    badgeClass:
      'bg-[#EAF4F0] text-[#135945] ring-[#C3E1D5] dark:bg-[#132921] dark:text-[#5FD1A8] dark:ring-[#214B3C]',
  },
  {
    id: 'housing',
    label: 'Rent & Housing',
    color: '#2B4C7E',
    icon: 'Home',
    badgeClass:
      'bg-[#EDF2F9] text-[#223C66] ring-[#CBD8EC] dark:bg-[#162032] dark:text-[#8FB4E8] dark:ring-[#273B5E]',
  },
  {
    id: 'transport',
    label: 'Transport',
    color: '#2D7A8C',
    icon: 'Car',
    badgeClass:
      'bg-[#ECF5F7] text-[#205B69] ring-[#C5E0E6] dark:bg-[#14272C] dark:text-[#78C7D8] dark:ring-[#224751]',
  },
  {
    id: 'utilities',
    label: 'Bills & Utilities',
    color: '#5B6C5D',
    icon: 'Zap',
    badgeClass:
      'bg-[#EFF3EF] text-[#415043] ring-[#CED9CF] dark:bg-[#1D231E] dark:text-[#A4B9A7] dark:ring-[#323D34]',
  },
  {
    id: 'shopping',
    label: 'Shopping',
    color: '#A84A67',
    icon: 'ShoppingBag',
    badgeClass:
      'bg-[#F9EEF2] text-[#86364F] ring-[#EBCBD5] dark:bg-[#2C181F] dark:text-[#E294AC] dark:ring-[#4E2936]',
  },
  {
    id: 'entertainment',
    label: 'Entertainment',
    color: '#6C528E',
    icon: 'Film',
    badgeClass:
      'bg-[#F3EFF8] text-[#543E72] ring-[#DCD2EA] dark:bg-[#221A2D] dark:text-[#BBA3DB] dark:ring-[#3E2F54]',
  },
  {
    id: 'health',
    label: 'Health & Fitness',
    color: '#C84332',
    icon: 'HeartPulse',
    badgeClass:
      'bg-[#FCEEEA] text-[#9E3123] ring-[#F3CCC5] dark:bg-[#2E1714] dark:text-[#F09285] dark:ring-[#562822]',
  },
  {
    id: 'education',
    label: 'Education',
    color: '#B87A1D',
    icon: 'GraduationCap',
    badgeClass:
      'bg-[#FBF3E6] text-[#8E5B10] ring-[#EFE0BE] dark:bg-[#2B2112] dark:text-[#E5B869] dark:ring-[#503B1D]',
  },
  {
    id: 'travel',
    label: 'Travel',
    color: '#1E7E78',
    icon: 'Plane',
    badgeClass:
      'bg-[#EAF6F5] text-[#155E5A] ring-[#C4E4E2] dark:bg-[#132928] dark:text-[#6CD4CD] dark:ring-[#204B49]',
  },
  {
    id: 'other_expense',
    label: 'Other Expense',
    color: '#78716C',
    icon: 'Receipt',
    badgeClass:
      'bg-[#F2EFEA] text-[#57534E] ring-[#DED9D0] dark:bg-[#252320] dark:text-[#B8B2A9] dark:ring-[#3E3A35]',
  },
]

export const INCOME_CATEGORIES = [
  {
    id: 'salary',
    label: 'Salary',
    color: '#157F5C',
    icon: 'Briefcase',
    badgeClass:
      'bg-[#EAF5F0] text-[#116448] ring-[#C2E3D4] dark:bg-[#132921] dark:text-[#5FD1A8] dark:ring-[#214B3C]',
  },
  {
    id: 'freelance',
    label: 'Freelance',
    color: '#1E7A8C',
    icon: 'Laptop',
    badgeClass:
      'bg-[#ECF5F7] text-[#165D6B] ring-[#C4E0E6] dark:bg-[#14272C] dark:text-[#78C7D8] dark:ring-[#224751]',
  },
  {
    id: 'allowance',
    label: 'Stipend & Allowance',
    color: '#2B5B84',
    icon: 'Wallet',
    badgeClass:
      'bg-[#EDF3F8] text-[#204769] ring-[#C8DAEA] dark:bg-[#16222E] dark:text-[#8FBCE3] dark:ring-[#273E54]',
  },
  {
    id: 'investments',
    label: 'Investments',
    color: '#6B5B95',
    icon: 'TrendingUp',
    badgeClass:
      'bg-[#F2F0F7] text-[#534677] ring-[#D9D3E8] dark:bg-[#221D2E] dark:text-[#B9ADD9] dark:ring-[#3D3455]',
  },
  {
    id: 'refund',
    label: 'Refund & Cashback',
    color: '#9F6B24',
    icon: 'RotateCcw',
    badgeClass:
      'bg-[#FAF2E7] text-[#7D5318] ring-[#ECD9BE] dark:bg-[#2A2013] dark:text-[#E2B271] dark:ring-[#4D391E]',
  },
  {
    id: 'other_income',
    label: 'Other Income',
    color: '#6B655C',
    icon: 'Coins',
    badgeClass:
      'bg-[#F2EFEA] text-[#57534E] ring-[#DED9D0] dark:bg-[#252320] dark:text-[#B8B2A9] dark:ring-[#3E3A35]',
  },
]

export const ALL_CATEGORIES = [...EXPENSE_CATEGORIES, ...INCOME_CATEGORIES]

const CATEGORY_MAP = new Map(ALL_CATEGORIES.map((cat) => [cat.id, cat]))

export function getCategoryMeta(categoryId) {
  return (
    CATEGORY_MAP.get(categoryId) || {
      id: categoryId || 'other_expense',
      label: categoryId || 'Other',
      color: '#78716C',
      icon: 'Receipt',
      badgeClass:
        'bg-[#F2EFEA] text-[#57534E] ring-[#DED9D0] dark:bg-[#252320] dark:text-[#B8B2A9] dark:ring-[#3E3A35]',
    }
  )
}

export function getCategoriesByType(type) {
  return type === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES
}

export const PAYMENT_METHODS = ['UPI', 'Card', 'Bank Transfer', 'Cash', 'Wallet']

export const CURRENCIES = {
  INR: { code: 'INR', symbol: '₹', locale: 'en-IN', label: 'INR · ₹', name: 'Indian Rupee', quickAmounts: [200, 500, 1500] },
  USD: { code: 'USD', symbol: '$', locale: 'en-US', label: 'USD · $', name: 'US Dollar', quickAmounts: [10, 25, 100] },
  EUR: { code: 'EUR', symbol: '€', locale: 'en-IE', label: 'EUR · €', name: 'Euro', quickAmounts: [10, 25, 100] },
  GBP: { code: 'GBP', symbol: '£', locale: 'en-GB', label: 'GBP · £', name: 'British Pound', quickAmounts: [10, 25, 100] },
}
