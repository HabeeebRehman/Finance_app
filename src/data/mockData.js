import { subDays, subMonths, format } from 'date-fns'

export const CATEGORIES = {
  income: [
    { id: 'salary', label: 'Salary', color: '#4a9268', icon: '💼' },
    { id: 'freelance', label: 'Freelance', color: '#5c7ec4', icon: '💻' },
    { id: 'investment', label: 'Investment', color: '#c8a96e', icon: '📈' },
    { id: 'other_income', label: 'Other', color: '#9c9690', icon: '🔄' },
  ],
  expense: [
    { id: 'housing', label: 'Housing', color: '#c45c5c', icon: '🏠' },
    { id: 'food', label: 'Food & Dining', color: '#d4845a', icon: '🍽️' },
    { id: 'transport', label: 'Transport', color: '#8b5cc4', icon: '🚗' },
    { id: 'shopping', label: 'Shopping', color: '#c45c8b', icon: '🛍️' },
    { id: 'utilities', label: 'Utilities', color: '#5c8bc4', icon: '⚡' },
    { id: 'health', label: 'Health', color: '#4a9268', icon: '🏥' },
    { id: 'entertainment', label: 'Entertainment', color: '#c4a85c', icon: '🎬' },
    { id: 'education', label: 'Education', color: '#5c9dc4', icon: '📚' },
    { id: 'other_expense', label: 'Other', color: '#9c9690', icon: '💸' },
  ],
}

export const ALL_CATEGORIES = [...CATEGORIES.income, ...CATEGORIES.expense]

export const getCategoryById = (id) =>
  ALL_CATEGORIES.find((c) => c.id === id) || { label: id, color: '#9c9690', icon: '💰' }

const now = new Date()

export const INITIAL_TRANSACTIONS = [
  // Month 0 (current)
  { id: 't001', date: format(subDays(now, 1), 'yyyy-MM-dd'), description: 'Monthly Salary', category: 'salary', type: 'income', amount: 85000 },
  { id: 't002', date: format(subDays(now, 2), 'yyyy-MM-dd'), description: 'Apartment Rent', category: 'housing', type: 'expense', amount: 22000 },
  { id: 't003', date: format(subDays(now, 3), 'yyyy-MM-dd'), description: 'Swiggy Order', category: 'food', type: 'expense', amount: 650 },
  { id: 't004', date: format(subDays(now, 4), 'yyyy-MM-dd'), description: 'Zepto Groceries', category: 'food', type: 'expense', amount: 1800 },
  { id: 't005', date: format(subDays(now, 5), 'yyyy-MM-dd'), description: 'Ola Ride', category: 'transport', type: 'expense', amount: 320 },
  { id: 't006', date: format(subDays(now, 6), 'yyyy-MM-dd'), description: 'Freelance Project - UI Design', category: 'freelance', type: 'income', amount: 18000 },
  { id: 't007', date: format(subDays(now, 7), 'yyyy-MM-dd'), description: 'Amazon Shopping', category: 'shopping', type: 'expense', amount: 3400 },
  { id: 't008', date: format(subDays(now, 8), 'yyyy-MM-dd'), description: 'Netflix Subscription', category: 'entertainment', type: 'expense', amount: 649 },
  { id: 't009', date: format(subDays(now, 9), 'yyyy-MM-dd'), description: 'Electricity Bill', category: 'utilities', type: 'expense', amount: 2100 },
  { id: 't010', date: format(subDays(now, 10), 'yyyy-MM-dd'), description: 'Gym Membership', category: 'health', type: 'expense', amount: 2500 },
  { id: 't011', date: format(subDays(now, 11), 'yyyy-MM-dd'), description: 'Udemy Course', category: 'education', type: 'expense', amount: 1299 },
  { id: 't012', date: format(subDays(now, 12), 'yyyy-MM-dd'), description: 'Dividend Income', category: 'investment', type: 'income', amount: 4200 },
  { id: 't013', date: format(subDays(now, 14), 'yyyy-MM-dd'), description: 'Zomato Dinner', category: 'food', type: 'expense', amount: 980 },
  { id: 't014', date: format(subDays(now, 15), 'yyyy-MM-dd'), description: 'Rapido Auto', category: 'transport', type: 'expense', amount: 125 },
  { id: 't015', date: format(subDays(now, 16), 'yyyy-MM-dd'), description: 'Myntra Clothes', category: 'shopping', type: 'expense', amount: 4200 },
  { id: 't016', date: format(subDays(now, 18), 'yyyy-MM-dd'), description: 'Doctor Visit', category: 'health', type: 'expense', amount: 800 },
  { id: 't017', date: format(subDays(now, 20), 'yyyy-MM-dd'), description: 'Internet Bill', category: 'utilities', type: 'expense', amount: 999 },
  { id: 't018', date: format(subDays(now, 22), 'yyyy-MM-dd'), description: 'BookMyShow Movies', category: 'entertainment', type: 'expense', amount: 560 },
  { id: 't019', date: format(subDays(now, 25), 'yyyy-MM-dd'), description: 'Freelance - Logo Design', category: 'freelance', type: 'income', amount: 8000 },
  { id: 't020', date: format(subDays(now, 28), 'yyyy-MM-dd'), description: 'Pharmacy', category: 'health', type: 'expense', amount: 450 },

  // Month -1
  { id: 't021', date: format(subMonths(now, 1), 'yyyy-MM-dd'), description: 'Monthly Salary', category: 'salary', type: 'income', amount: 85000 },
  { id: 't022', date: format(subDays(subMonths(now, 1), 1), 'yyyy-MM-dd'), description: 'Apartment Rent', category: 'housing', type: 'expense', amount: 22000 },
  { id: 't023', date: format(subDays(subMonths(now, 1), 3), 'yyyy-MM-dd'), description: 'Grocery Store', category: 'food', type: 'expense', amount: 2200 },
  { id: 't024', date: format(subDays(subMonths(now, 1), 5), 'yyyy-MM-dd'), description: 'Freelance - Web App', category: 'freelance', type: 'income', amount: 25000 },
  { id: 't025', date: format(subDays(subMonths(now, 1), 7), 'yyyy-MM-dd'), description: 'Petrol', category: 'transport', type: 'expense', amount: 2800 },
  { id: 't026', date: format(subDays(subMonths(now, 1), 9), 'yyyy-MM-dd'), description: 'Flipkart Sale', category: 'shopping', type: 'expense', amount: 6500 },
  { id: 't027', date: format(subDays(subMonths(now, 1), 11), 'yyyy-MM-dd'), description: 'Spotify', category: 'entertainment', type: 'expense', amount: 119 },
  { id: 't028', date: format(subDays(subMonths(now, 1), 14), 'yyyy-MM-dd'), description: 'Electricity Bill', category: 'utilities', type: 'expense', amount: 1850 },
  { id: 't029', date: format(subDays(subMonths(now, 1), 17), 'yyyy-MM-dd'), description: 'Investment Returns', category: 'investment', type: 'income', amount: 3100 },
  { id: 't030', date: format(subDays(subMonths(now, 1), 20), 'yyyy-MM-dd'), description: 'Restaurant Dinner', category: 'food', type: 'expense', amount: 1400 },
  { id: 't031', date: format(subDays(subMonths(now, 1), 22), 'yyyy-MM-dd'), description: 'Ola Metro', category: 'transport', type: 'expense', amount: 200 },
  { id: 't032', date: format(subDays(subMonths(now, 1), 25), 'yyyy-MM-dd'), description: 'Coursera Subscription', category: 'education', type: 'expense', amount: 2490 },

  // Month -2
  { id: 't033', date: format(subMonths(now, 2), 'yyyy-MM-dd'), description: 'Monthly Salary', category: 'salary', type: 'income', amount: 85000 },
  { id: 't034', date: format(subDays(subMonths(now, 2), 1), 'yyyy-MM-dd'), description: 'Apartment Rent', category: 'housing', type: 'expense', amount: 22000 },
  { id: 't035', date: format(subDays(subMonths(now, 2), 4), 'yyyy-MM-dd'), description: 'Weekly Groceries', category: 'food', type: 'expense', amount: 3100 },
  { id: 't036', date: format(subDays(subMonths(now, 2), 6), 'yyyy-MM-dd'), description: 'Bike Maintenance', category: 'transport', type: 'expense', amount: 1200 },
  { id: 't037', date: format(subDays(subMonths(now, 2), 8), 'yyyy-MM-dd'), description: 'Freelance - Dashboard', category: 'freelance', type: 'income', amount: 15000 },
  { id: 't038', date: format(subDays(subMonths(now, 2), 12), 'yyyy-MM-dd'), description: 'Amazon Gadgets', category: 'shopping', type: 'expense', amount: 8900 },
  { id: 't039', date: format(subDays(subMonths(now, 2), 15), 'yyyy-MM-dd'), description: 'Water Bill', category: 'utilities', type: 'expense', amount: 450 },
  { id: 't040', date: format(subDays(subMonths(now, 2), 18), 'yyyy-MM-dd'), description: 'Health Checkup', category: 'health', type: 'expense', amount: 3500 },
  { id: 't041', date: format(subDays(subMonths(now, 2), 21), 'yyyy-MM-dd'), description: 'Mutual Fund Returns', category: 'investment', type: 'income', amount: 5600 },
  { id: 't042', date: format(subDays(subMonths(now, 2), 24), 'yyyy-MM-dd'), description: 'PVR IMAX', category: 'entertainment', type: 'expense', amount: 840 },

  // Month -3
  { id: 't043', date: format(subMonths(now, 3), 'yyyy-MM-dd'), description: 'Monthly Salary', category: 'salary', type: 'income', amount: 82000 },
  { id: 't044', date: format(subDays(subMonths(now, 3), 1), 'yyyy-MM-dd'), description: 'Apartment Rent', category: 'housing', type: 'expense', amount: 22000 },
  { id: 't045', date: format(subDays(subMonths(now, 3), 5), 'yyyy-MM-dd'), description: 'Swiggy + Zomato', category: 'food', type: 'expense', amount: 2800 },
  { id: 't046', date: format(subDays(subMonths(now, 3), 8), 'yyyy-MM-dd'), description: 'Metro Card Recharge', category: 'transport', type: 'expense', amount: 500 },
  { id: 't047', date: format(subDays(subMonths(now, 3), 10), 'yyyy-MM-dd'), description: 'Freelance - Consulting', category: 'freelance', type: 'income', amount: 20000 },
  { id: 't048', date: format(subDays(subMonths(now, 3), 13), 'yyyy-MM-dd'), description: 'Diwali Shopping', category: 'shopping', type: 'expense', amount: 12000 },
  { id: 't049', date: format(subDays(subMonths(now, 3), 16), 'yyyy-MM-dd'), description: 'Electricity + Internet', category: 'utilities', type: 'expense', amount: 3100 },
  { id: 't050', date: format(subDays(subMonths(now, 3), 19), 'yyyy-MM-dd'), description: 'Stock Dividend', category: 'investment', type: 'income', amount: 2800 },
  { id: 't051', date: format(subDays(subMonths(now, 3), 22), 'yyyy-MM-dd'), description: 'Book Purchase', category: 'education', type: 'expense', amount: 1800 },
  { id: 't052', date: format(subDays(subMonths(now, 3), 25), 'yyyy-MM-dd'), description: 'Concert Tickets', category: 'entertainment', type: 'expense', amount: 2500 },

  // Month -4
  { id: 't053', date: format(subMonths(now, 4), 'yyyy-MM-dd'), description: 'Monthly Salary', category: 'salary', type: 'income', amount: 82000 },
  { id: 't054', date: format(subDays(subMonths(now, 4), 2), 'yyyy-MM-dd'), description: 'Apartment Rent', category: 'housing', type: 'expense', amount: 22000 },
  { id: 't055', date: format(subDays(subMonths(now, 4), 4), 'yyyy-MM-dd'), description: 'Grocery & Essentials', category: 'food', type: 'expense', amount: 4200 },
  { id: 't056', date: format(subDays(subMonths(now, 4), 7), 'yyyy-MM-dd'), description: 'Cab to Airport', category: 'transport', type: 'expense', amount: 1800 },
  { id: 't057', date: format(subDays(subMonths(now, 4), 9), 'yyyy-MM-dd'), description: 'Freelance - Mobile App', category: 'freelance', type: 'income', amount: 30000 },
  { id: 't058', date: format(subDays(subMonths(now, 4), 12), 'yyyy-MM-dd'), description: 'Online Shopping', category: 'shopping', type: 'expense', amount: 5600 },
  { id: 't059', date: format(subDays(subMonths(now, 4), 15), 'yyyy-MM-dd'), description: 'Water + Gas', category: 'utilities', type: 'expense', amount: 900 },
  { id: 't060', date: format(subDays(subMonths(now, 4), 18), 'yyyy-MM-dd'), description: 'ETF Returns', category: 'investment', type: 'income', amount: 6200 },

  // Month -5
  { id: 't061', date: format(subMonths(now, 5), 'yyyy-MM-dd'), description: 'Monthly Salary', category: 'salary', type: 'income', amount: 82000 },
  { id: 't062', date: format(subDays(subMonths(now, 5), 1), 'yyyy-MM-dd'), description: 'Apartment Rent', category: 'housing', type: 'expense', amount: 22000 },
  { id: 't063', date: format(subDays(subMonths(now, 5), 4), 'yyyy-MM-dd'), description: 'Food Court', category: 'food', type: 'expense', amount: 1600 },
  { id: 't064', date: format(subDays(subMonths(now, 5), 6), 'yyyy-MM-dd'), description: 'Freelance - API Dev', category: 'freelance', type: 'income', amount: 12000 },
  { id: 't065', date: format(subDays(subMonths(now, 5), 9), 'yyyy-MM-dd'), description: 'Bus Pass', category: 'transport', type: 'expense', amount: 300 },
  { id: 't066', date: format(subDays(subMonths(now, 5), 12), 'yyyy-MM-dd'), description: 'Wardrobe Update', category: 'shopping', type: 'expense', amount: 7800 },
  { id: 't067', date: format(subDays(subMonths(now, 5), 15), 'yyyy-MM-dd'), description: 'Electricity', category: 'utilities', type: 'expense', amount: 1950 },
  { id: 't068', date: format(subDays(subMonths(now, 5), 18), 'yyyy-MM-dd'), description: 'Dental Check', category: 'health', type: 'expense', amount: 1200 },
  { id: 't069', date: format(subDays(subMonths(now, 5), 21), 'yyyy-MM-dd'), description: 'Portfolio Gain', category: 'investment', type: 'income', amount: 4800 },
  { id: 't070', date: format(subDays(subMonths(now, 5), 24), 'yyyy-MM-dd'), description: 'OTT Subscriptions', category: 'entertainment', type: 'expense', amount: 1100 },
]

export const ROLES = {
  ADMIN: 'admin',
  VIEWER: 'viewer',
}
