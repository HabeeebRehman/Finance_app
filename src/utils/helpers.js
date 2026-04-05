import { format, parseISO, startOfMonth, isSameMonth } from 'date-fns'

export function formatCurrency(amount, compact = false) {
  if (compact && amount >= 100000) {
    return `₹${(amount / 100000).toFixed(1)}L`
  }
  if (compact && amount >= 1000) {
    return `₹${(amount / 1000).toFixed(1)}K`
  }
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount)
}

export function formatDate(dateStr) {
  return format(parseISO(dateStr), 'dd MMM yyyy')
}

export function formatMonthYear(dateStr) {
  return format(parseISO(dateStr), 'MMM yyyy')
}

export function getMonthlyData(transactions, months = 6) {
  const now = new Date()
  const result = []

  for (let i = months - 1; i >= 0; i--) {
    const date = new Date(now.getFullYear(), now.getMonth() - i, 1)
    const monthTxns = transactions.filter((t) =>
      isSameMonth(parseISO(t.date), date)
    )
    const income = monthTxns
      .filter((t) => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0)
    const expenses = monthTxns
      .filter((t) => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0)
    const balance = income - expenses

    result.push({
      month: format(date, 'MMM'),
      fullMonth: format(date, 'MMM yyyy'),
      income,
      expenses,
      balance,
    })
  }
  return result
}

export function getCategoryBreakdown(transactions) {
  const expenseMap = {}
  transactions
    .filter((t) => t.type === 'expense')
    .forEach((t) => {
      expenseMap[t.category] = (expenseMap[t.category] || 0) + t.amount
    })
  return Object.entries(expenseMap)
    .map(([category, amount]) => ({ category, amount }))
    .sort((a, b) => b.amount - a.amount)
}

export function getSummary(transactions) {
  const income = transactions
    .filter((t) => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0)
  const expenses = transactions
    .filter((t) => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0)
  return { income, expenses, balance: income - expenses }
}

export function filterTransactions(transactions, filters) {
  let result = [...transactions]

  if (filters.search) {
    const q = filters.search.toLowerCase()
    result = result.filter(
      (t) =>
        t.description.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q)
    )
  }
  if (filters.category !== 'all') {
    result = result.filter((t) => t.category === filters.category)
  }
  if (filters.type !== 'all') {
    result = result.filter((t) => t.type === filters.type)
  }
  if (filters.dateRange && filters.dateRange !== 'all') {
    const now = new Date()
    const months = parseInt(filters.dateRange)
    const cutoff = new Date(now.getFullYear(), now.getMonth() - months + 1, 1)
    result = result.filter((t) => parseISO(t.date) >= cutoff)
  }

  result.sort((a, b) => {
    if (filters.sortBy === 'date') {
      return filters.sortDir === 'desc'
        ? b.date.localeCompare(a.date)
        : a.date.localeCompare(b.date)
    }
    if (filters.sortBy === 'amount') {
      return filters.sortDir === 'desc' ? b.amount - a.amount : a.amount - b.amount
    }
    if (filters.sortBy === 'description') {
      return filters.sortDir === 'desc'
        ? b.description.localeCompare(a.description)
        : a.description.localeCompare(b.description)
    }
    return 0
  })
  return result
}

export function generateId() {
  return `t${Date.now()}_${Math.random().toString(36).slice(2, 7)}`
}

export function exportToCSV(transactions) {
  const headers = ['Date', 'Description', 'Category', 'Type', 'Amount']
  const rows = transactions.map((t) => [
    t.date,
    `"${t.description}"`,
    t.category,
    t.type,
    t.amount,
  ])
  const csv = [headers, ...rows].map((r) => r.join(',')).join('\n')
  const blob = new Blob([csv], { type: 'text/csv' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = 'fynance_transactions.csv'
  a.click()
  URL.revokeObjectURL(url)
}
