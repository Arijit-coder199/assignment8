function pad2(n) {
  return String(n).padStart(2, '0')
}

function makeMonthDate(monthsAgo, desiredDay) {
  const now = new Date()
  const target = new Date(now.getFullYear(), now.getMonth() - monthsAgo, 1)
  const year = target.getFullYear()
  const month = target.getMonth()
  const lastDayOfMonth = new Date(year, month + 1, 0).getDate()

  // For the current month, never place sample transactions in the future
  const maxDay = monthsAgo === 0 ? Math.min(now.getDate(), lastDayOfMonth) : lastDayOfMonth
  const clampedDay = Math.max(1, Math.min(desiredDay, maxDay))

  return `${year}-${pad2(month + 1)}-${pad2(clampedDay)}`
}

/**
 * Generates realistic sample transactions across the current month and
 * the preceding 3 months so every chart and filter works out-of-the-box.
 */
export function generateSeedTransactions() {
  const now = new Date()
  const currentDay = now.getDate()

  // Scale current month day offsets proportionally if early in the month
  const scaleDay = (targetDay) => {
    if (currentDay >= 14) return Math.min(targetDay, currentDay)
    return Math.max(1, Math.round((targetDay / 14) * currentDay))
  }

  const entries = [
    // Current month (monthsAgo = 0)
    {
      title: 'Monthly Salary Credit',
      type: 'income',
      category: 'salary',
      amount: 52000,
      date: makeMonthDate(0, 1),
      paymentMethod: 'Bank Transfer',
      notes: 'December payroll deposit',
    },
    {
      title: 'Apartment Rent',
      type: 'expense',
      category: 'housing',
      amount: 14500,
      date: makeMonthDate(0, scaleDay(2)),
      paymentMethod: 'Bank Transfer',
      notes: 'Monthly flat rent + maintenance',
    },
    {
      title: 'Fresh Mart Groceries',
      type: 'expense',
      category: 'groceries',
      amount: 2450,
      date: makeMonthDate(0, scaleDay(3)),
      paymentMethod: 'UPI',
      notes: 'Weekly vegetables, dairy & pantry',
    },
    {
      title: 'Metro Card Recharge',
      type: 'expense',
      category: 'transport',
      amount: 800,
      date: makeMonthDate(0, scaleDay(4)),
      paymentMethod: 'UPI',
      notes: 'Daily commute pass',
    },
    {
      title: 'Electricity & Broadband',
      type: 'expense',
      category: 'utilities',
      amount: 2180,
      date: makeMonthDate(0, scaleDay(5)),
      paymentMethod: 'Card',
      notes: 'Fiber internet + power bill',
    },
    {
      title: 'UI Design Freelance Milestone',
      type: 'income',
      category: 'freelance',
      amount: 12500,
      date: makeMonthDate(0, scaleDay(6)),
      paymentMethod: 'Bank Transfer',
      notes: 'Landing page prototype delivery',
    },
    {
      title: 'Campus Cafe & Lunch',
      type: 'expense',
      category: 'food',
      amount: 640,
      date: makeMonthDate(0, scaleDay(7)),
      paymentMethod: 'UPI',
      notes: 'Coffee & lunch with project team',
    },
    {
      title: 'Online Course Subscription',
      type: 'expense',
      category: 'education',
      amount: 1499,
      date: makeMonthDate(0, scaleDay(8)),
      paymentMethod: 'Card',
      notes: 'React & System Design workshop',
    },
    {
      title: 'Pharmacy & Gym Supplement',
      type: 'expense',
      category: 'health',
      amount: 1320,
      date: makeMonthDate(0, scaleDay(9)),
      paymentMethod: 'UPI',
      notes: 'Monthly gym & wellness essentials',
    },
    {
      title: 'Weekend Dinner Out',
      type: 'expense',
      category: 'food',
      amount: 1850,
      date: makeMonthDate(0, scaleDay(10)),
      paymentMethod: 'Card',
      notes: 'Dinner at Bistro Verde',
    },
    {
      title: 'Winter Hoodie & Essentials',
      type: 'expense',
      category: 'shopping',
      amount: 2690,
      date: makeMonthDate(0, scaleDay(11)),
      paymentMethod: 'Card',
      notes: 'Seasonal wardrobe pickup',
    },
    {
      title: 'Movie Night & Streaming',
      type: 'expense',
      category: 'entertainment',
      amount: 920,
      date: makeMonthDate(0, scaleDay(12)),
      paymentMethod: 'UPI',
      notes: 'Cinema tickets + OTT renewal',
    },
    {
      title: 'Credit Card Cashback',
      type: 'income',
      category: 'refund',
      amount: 750,
      date: makeMonthDate(0, scaleDay(12)),
      paymentMethod: 'Card',
      notes: 'Monthly utility bill rewards',
    },
    {
      title: 'Blinkit Quick Groceries',
      type: 'expense',
      category: 'groceries',
      amount: 980,
      date: makeMonthDate(0, scaleDay(13)),
      paymentMethod: 'UPI',
      notes: 'Breakfast & coffee beans',
    },
    {
      title: 'Uber Airport & Cab Rides',
      type: 'expense',
      category: 'transport',
      amount: 760,
      date: makeMonthDate(0, scaleDay(14)),
      paymentMethod: 'Wallet',
      notes: 'Evening rides across town',
    },

    // 1 month ago
    {
      title: 'Monthly Salary Credit',
      type: 'income',
      category: 'salary',
      amount: 52000,
      date: makeMonthDate(1, 1),
      paymentMethod: 'Bank Transfer',
      notes: 'November salary deposit',
    },
    {
      title: 'Apartment Rent',
      type: 'expense',
      category: 'housing',
      amount: 14500,
      date: makeMonthDate(1, 2),
      paymentMethod: 'Bank Transfer',
      notes: 'Monthly flat rent + maintenance',
    },
    {
      title: 'Supermarket Monthly Haul',
      type: 'expense',
      category: 'groceries',
      amount: 4120,
      date: makeMonthDate(1, 6),
      paymentMethod: 'Card',
      notes: 'Bulk staples & household items',
    },
    {
      title: 'Electricity, Gas & Wi-Fi',
      type: 'expense',
      category: 'utilities',
      amount: 2340,
      date: makeMonthDate(1, 9),
      paymentMethod: 'UPI',
      notes: 'Monthly utilities bundle',
    },
    {
      title: 'Weekend Hill Trip',
      type: 'expense',
      category: 'travel',
      amount: 5400,
      date: makeMonthDate(1, 15),
      paymentMethod: 'Card',
      notes: 'Stay & bus tickets',
    },
    {
      title: 'Dining & Coffee Shops',
      type: 'expense',
      category: 'food',
      amount: 3180,
      date: makeMonthDate(1, 19),
      paymentMethod: 'UPI',
      notes: 'Team lunches & cafes',
    },
    {
      title: 'Dividend Payout',
      type: 'income',
      category: 'investments',
      amount: 3200,
      date: makeMonthDate(1, 21),
      paymentMethod: 'Bank Transfer',
      notes: 'Index fund quarterly distribution',
    },
    {
      title: 'Noise-Cancelling Earbuds',
      type: 'expense',
      category: 'shopping',
      amount: 3999,
      date: makeMonthDate(1, 24),
      paymentMethod: 'Card',
      notes: 'Black Friday tech deal',
    },
    {
      title: 'Fuel & Cab Commute',
      type: 'expense',
      category: 'transport',
      amount: 1650,
      date: makeMonthDate(1, 27),
      paymentMethod: 'UPI',
      notes: 'Local commute & ride-share',
    },

    // 2 months ago
    {
      title: 'Monthly Salary Credit',
      type: 'income',
      category: 'salary',
      amount: 50000,
      date: makeMonthDate(2, 1),
      paymentMethod: 'Bank Transfer',
      notes: 'October payroll deposit',
    },
    {
      title: 'Freelance API Audit',
      type: 'income',
      category: 'freelance',
      amount: 9000,
      date: makeMonthDate(2, 14),
      paymentMethod: 'Bank Transfer',
      notes: 'Backend performance consulting',
    },
    {
      title: 'Apartment Rent',
      type: 'expense',
      category: 'housing',
      amount: 14500,
      date: makeMonthDate(2, 2),
      paymentMethod: 'Bank Transfer',
      notes: 'Monthly flat rent',
    },
    {
      title: 'Groceries & Produce',
      type: 'expense',
      category: 'groceries',
      amount: 3650,
      date: makeMonthDate(2, 8),
      paymentMethod: 'UPI',
      notes: 'Organic market + dairy',
    },
    {
      title: 'Technical Textbooks',
      type: 'expense',
      category: 'education',
      amount: 2150,
      date: makeMonthDate(2, 11),
      paymentMethod: 'Card',
      notes: 'Algorithms & Distributed Systems',
    },
    {
      title: 'Utilities & Mobile Plan',
      type: 'expense',
      category: 'utilities',
      amount: 1980,
      date: makeMonthDate(2, 16),
      paymentMethod: 'UPI',
      notes: 'Power, fiber & postpaid',
    },
    {
      title: 'Festive Dinner & Takeout',
      type: 'expense',
      category: 'food',
      amount: 2890,
      date: makeMonthDate(2, 22),
      paymentMethod: 'UPI',
      notes: 'Celebration dinner with friends',
    },
    {
      title: 'Concert & Gaming Pass',
      type: 'expense',
      category: 'entertainment',
      amount: 1750,
      date: makeMonthDate(2, 26),
      paymentMethod: 'Card',
      notes: 'Live music pass',
    },

    // 3 months ago
    {
      title: 'Monthly Salary Credit',
      type: 'income',
      category: 'salary',
      amount: 50000,
      date: makeMonthDate(3, 1),
      paymentMethod: 'Bank Transfer',
      notes: 'September payroll deposit',
    },
    {
      title: 'Apartment Rent',
      type: 'expense',
      category: 'housing',
      amount: 14500,
      date: makeMonthDate(3, 2),
      paymentMethod: 'Bank Transfer',
      notes: 'Monthly flat rent',
    },
    {
      title: 'Groceries & Kitchen',
      type: 'expense',
      category: 'groceries',
      amount: 3340,
      date: makeMonthDate(3, 7),
      paymentMethod: 'UPI',
      notes: 'Monthly groceries',
    },
    {
      title: 'Annual Health Checkup',
      type: 'expense',
      category: 'health',
      amount: 2800,
      date: makeMonthDate(3, 12),
      paymentMethod: 'Card',
      notes: 'Preventive lab tests',
    },
    {
      title: 'Bills & Broadband',
      type: 'expense',
      category: 'utilities',
      amount: 2050,
      date: makeMonthDate(3, 15),
      paymentMethod: 'UPI',
      notes: 'Monthly recurring bills',
    },
    {
      title: 'Restaurants & Cafes',
      type: 'expense',
      category: 'food',
      amount: 2420,
      date: makeMonthDate(3, 20),
      paymentMethod: 'UPI',
      notes: 'Dining out',
    },
    {
      title: 'Metro & Rail Travel',
      type: 'expense',
      category: 'transport',
      amount: 1480,
      date: makeMonthDate(3, 25),
      paymentMethod: 'Wallet',
      notes: 'Commute & intercity train',
    },
  ]

  return entries.map((item, idx) => ({
    ...item,
    id: `seed-${idx + 1}`,
    createdAt: new Date(`${item.date}T10:00:00`).toISOString(),
  }))
}
