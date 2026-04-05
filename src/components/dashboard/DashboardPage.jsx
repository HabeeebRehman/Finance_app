import React, { useMemo } from 'react'
import { useApp } from '../../context/AppContext'
import { getSummary, getMonthlyData, getCategoryBreakdown } from '../../utils/helpers'
import { isSameMonth, subMonths, parseISO } from 'date-fns'
import SummaryCards from './SummaryCards'
import BalanceTrend from './BalanceTrend'
import SpendingBreakdown from './SpendingBreakdown'
import RecentTransactions from './RecentTransactions'

export default function DashboardPage() {
  const { state } = useApp()
  const { transactions } = state

  const now = new Date()
  const thisMonth = transactions.filter((t) => isSameMonth(parseISO(t.date), now))
  const lastMonth = transactions.filter((t) => isSameMonth(parseISO(t.date), subMonths(now, 1)))

  const summary = useMemo(() => getSummary(thisMonth), [thisMonth])
  const prevSummary = useMemo(() => getSummary(lastMonth), [lastMonth])
  const monthlyData = useMemo(() => getMonthlyData(transactions, 6), [transactions])
  const categoryBreakdown = useMemo(() => getCategoryBreakdown(transactions), [transactions])
  const sorted = useMemo(() => [...transactions].sort((a, b) => b.date.localeCompare(a.date)), [transactions])

  return (
    <div className="space-y-5">
      <div className="animate-fade-up opacity-0-init" style={{ animationFillMode: 'forwards' }}>
        <h1 className="font-display font-bold text-2xl text-ink dark:text-surface-50 tracking-tight">
          Overview
        </h1>
        <p className="text-sm text-ink-muted dark:text-surface-300 font-body mt-0.5">
          Your financial snapshot for this month
        </p>
      </div>

      <SummaryCards summary={summary} prevSummary={prevSummary} />

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-5">
        <div className="lg:col-span-3">
          <BalanceTrend data={monthlyData} />
        </div>
        <div className="lg:col-span-2">
          <SpendingBreakdown data={categoryBreakdown} />
        </div>
      </div>

      <RecentTransactions transactions={sorted} />
    </div>
  )
}
