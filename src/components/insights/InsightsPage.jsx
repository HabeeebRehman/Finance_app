import React, { useMemo } from 'react'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Cell } from 'recharts'
import { useApp } from '../../context/AppContext'
import { getSummary, getMonthlyData, getCategoryBreakdown, formatCurrency } from '../../utils/helpers'
import { getCategoryById } from '../../data/mockData'
import { isSameMonth, subMonths, parseISO } from 'date-fns'
import { TrendingUp, TrendingDown, Award, AlertTriangle, Target, Zap } from 'lucide-react'

const CustomBarTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-white dark:bg-surface-900 border border-surface-100 dark:border-surface-900/60 rounded-xl p-3 shadow-card text-xs font-body">
      <p className="font-display font-semibold text-ink dark:text-surface-50 mb-1">{label}</p>
      {payload.map((p) => (
        <div key={p.dataKey} className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full" style={{ background: p.fill }} />
          <span className="capitalize text-ink-muted dark:text-surface-300">{p.name}:</span>
          <span className="font-medium text-ink dark:text-surface-100">{formatCurrency(p.value)}</span>
        </div>
      ))}
    </div>
  )
}

function InsightCard({ icon: Icon, label, value, sub, accent, delay = 0 }) {
  return (
    <div
      className="card p-5 animate-fade-up opacity-0-init"
      style={{ animationDelay: `${delay}ms`, animationFillMode: 'forwards' }}
    >
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${accent}`}>
        <Icon size={18} className="text-white" />
      </div>
      <p className="text-xs text-ink-subtle dark:text-surface-300 font-body uppercase tracking-wider mb-1">{label}</p>
      <p className="font-display font-bold text-xl text-ink dark:text-surface-50 tracking-tight">{value}</p>
      {sub && <p className="text-xs text-ink-muted dark:text-surface-300 font-body mt-1">{sub}</p>}
    </div>
  )
}

export default function InsightsPage() {
  const { state } = useApp()
  const { transactions } = state

  const now = new Date()
  const thisMonth = transactions.filter((t) => isSameMonth(parseISO(t.date), now))
  const lastMonth = transactions.filter((t) => isSameMonth(parseISO(t.date), subMonths(now, 1)))

  const thisSummary = useMemo(() => getSummary(thisMonth), [thisMonth])
  const lastSummary = useMemo(() => getSummary(lastMonth), [lastMonth])
  const monthlyData = useMemo(() => getMonthlyData(transactions, 6), [transactions])
  const categoryBreakdown = useMemo(() => getCategoryBreakdown(transactions), [transactions])

  const topCategory = categoryBreakdown[0]
  const topCat = topCategory ? getCategoryById(topCategory.category) : null

  const savingsRate = thisSummary.income > 0
    ? ((thisSummary.balance / thisSummary.income) * 100).toFixed(1)
    : 0

  const expenseChange = lastSummary.expenses > 0
    ? ((thisSummary.expenses - lastSummary.expenses) / lastSummary.expenses * 100).toFixed(1)
    : null

  const avgMonthlyExpense = monthlyData.length
    ? monthlyData.reduce((s, m) => s + m.expenses, 0) / monthlyData.length
    : 0

  // Category spending month-over-month
  const thisMonthCats = useMemo(() => getCategoryBreakdown(thisMonth), [thisMonth])
  const lastMonthCats = useMemo(() => getCategoryBreakdown(lastMonth), [lastMonth])

  const catComparison = thisMonthCats.slice(0, 5).map((c) => {
    const prev = lastMonthCats.find((lc) => lc.category === c.category)
    const cat = getCategoryById(c.category)
    return {
      name: cat.label,
      icon: cat.icon,
      color: cat.color,
      thisMonth: c.amount,
      lastMonth: prev?.amount || 0,
    }
  })

  return (
    <div className="space-y-5">
      <div className="animate-fade-up opacity-0-init" style={{ animationFillMode: 'forwards' }}>
        <h1 className="font-display font-bold text-2xl text-ink dark:text-surface-50 tracking-tight">Insights</h1>
        <p className="text-sm text-ink-muted dark:text-surface-300 font-body mt-0.5">Understand your spending patterns</p>
      </div>

      {/* Insight cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <InsightCard
          icon={Award}
          label="Top Spending"
          value={topCat ? topCat.label : '—'}
          sub={topCategory ? formatCurrency(topCategory.amount) + ' total' : 'No data'}
          accent="bg-accent-dark dark:bg-accent"
          delay={0}
        />
        <InsightCard
          icon={Target}
          label="Savings Rate"
          value={`${savingsRate}%`}
          sub="of income this month"
          accent={savingsRate >= 20 ? 'bg-success' : 'bg-danger'}
          delay={100}
        />
        <InsightCard
          icon={expenseChange >= 0 ? TrendingUp : TrendingDown}
          label="Expense Change"
          value={expenseChange !== null ? `${expenseChange > 0 ? '+' : ''}${expenseChange}%` : '—'}
          sub="vs last month"
          accent={expenseChange > 0 ? 'bg-danger' : 'bg-success'}
          delay={200}
        />
        <InsightCard
          icon={Zap}
          label="Avg Monthly Spend"
          value={formatCurrency(avgMonthlyExpense, true)}
          sub="over 6 months"
          accent="bg-info"
          delay={300}
        />
      </div>

      {/* Monthly comparison bar chart */}
      <div className="card p-5 animate-fade-up opacity-0-init animate-delay-400" style={{ animationFillMode: 'forwards' }}>
        <h2 className="font-display font-semibold text-base text-ink dark:text-surface-50 mb-1">Monthly Comparison</h2>
        <p className="text-xs text-ink-subtle dark:text-surface-300 font-body mb-5">Income vs Expenses (6 months)</p>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={monthlyData} barGap={4} margin={{ top: 4, right: 4, left: -16, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" vertical={false} />
            <XAxis dataKey="month" tick={{ fontSize: 11, fontFamily: 'DM Sans', fill: '#9c9690' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 10, fontFamily: 'DM Mono', fill: '#9c9690' }} axisLine={false} tickLine={false} tickFormatter={(v) => formatCurrency(v, true)} />
            <Tooltip content={<CustomBarTooltip />} cursor={{ fill: 'rgba(0,0,0,0.03)' }} />
            <Bar dataKey="income" name="Income" fill="#4a9268" radius={[4, 4, 0, 0]} maxBarSize={36} />
            <Bar dataKey="expenses" name="Expenses" fill="#c45c5c" radius={[4, 4, 0, 0]} maxBarSize={36} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Net savings per month */}
        <div className="card p-5 animate-fade-up opacity-0-init animate-delay-500" style={{ animationFillMode: 'forwards' }}>
          <h2 className="font-display font-semibold text-base text-ink dark:text-surface-50 mb-1">Net Savings Trend</h2>
          <p className="text-xs text-ink-subtle dark:text-surface-300 font-body mb-4">Monthly balance after expenses</p>
          <div className="space-y-3">
            {monthlyData.map((m) => {
              const isPos = m.balance >= 0
              const maxAbs = Math.max(...monthlyData.map((d) => Math.abs(d.balance)))
              const pct = maxAbs > 0 ? (Math.abs(m.balance) / maxAbs) * 100 : 0
              return (
                <div key={m.month} className="flex items-center gap-3">
                  <span className="text-xs font-body text-ink-muted dark:text-surface-300 w-8 flex-shrink-0">{m.month}</span>
                  <div className="flex-1 h-6 bg-surface-100 dark:bg-surface-900/60 rounded-lg overflow-hidden flex items-center">
                    <div
                      className="h-full rounded-lg transition-all duration-700 flex items-center justify-end pr-2"
                      style={{
                        width: `${pct}%`,
                        background: isPos ? '#4a9268' : '#c45c5c',
                        minWidth: '2px',
                      }}
                    />
                  </div>
                  <span className={`text-xs font-mono w-20 text-right flex-shrink-0 ${isPos ? 'text-success' : 'text-danger'}`}>
                    {isPos ? '+' : ''}{formatCurrency(m.balance, true)}
                  </span>
                </div>
              )
            })}
          </div>
        </div>

        {/* Top categories this month vs last */}
        <div className="card p-5 animate-fade-up opacity-0-init animate-delay-600" style={{ animationFillMode: 'forwards' }}>
          <h2 className="font-display font-semibold text-base text-ink dark:text-surface-50 mb-1">Category Comparison</h2>
          <p className="text-xs text-ink-subtle dark:text-surface-300 font-body mb-4">This month vs last month</p>
          {catComparison.length === 0 ? (
            <div className="text-center py-8 text-ink-subtle dark:text-surface-300 text-sm font-body">
              Not enough data for comparison
            </div>
          ) : (
            <div className="space-y-4">
              {catComparison.map((c) => {
                const maxVal = Math.max(c.thisMonth, c.lastMonth, 1)
                const diff = c.thisMonth - c.lastMonth
                return (
                  <div key={c.name}>
                    <div className="flex items-center justify-between mb-1.5">
                      <div className="flex items-center gap-1.5">
                        <span className="text-sm">{c.icon}</span>
                        <span className="text-xs font-body font-medium text-ink dark:text-surface-100">{c.name}</span>
                      </div>
                      <div className={`flex items-center gap-1 text-[10px] font-mono ${diff > 0 ? 'text-danger' : diff < 0 ? 'text-success' : 'text-ink-subtle'}`}>
                        {diff > 0 ? <AlertTriangle size={10} /> : diff < 0 ? <TrendingDown size={10} /> : null}
                        {diff !== 0 && `${diff > 0 ? '+' : ''}${formatCurrency(diff, true)}`}
                      </div>
                    </div>
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] text-ink-subtle w-16 flex-shrink-0">This month</span>
                        <div className="flex-1 h-2 bg-surface-100 dark:bg-surface-900/60 rounded-full overflow-hidden">
                          <div className="h-full rounded-full" style={{ width: `${(c.thisMonth / maxVal) * 100}%`, background: c.color }} />
                        </div>
                        <span className="text-[10px] font-mono text-ink-muted w-14 text-right">{formatCurrency(c.thisMonth, true)}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] text-ink-subtle w-16 flex-shrink-0">Last month</span>
                        <div className="flex-1 h-2 bg-surface-100 dark:bg-surface-900/60 rounded-full overflow-hidden">
                          <div className="h-full rounded-full opacity-40" style={{ width: `${(c.lastMonth / maxVal) * 100}%`, background: c.color }} />
                        </div>
                        <span className="text-[10px] font-mono text-ink-muted/60 w-14 text-right">{formatCurrency(c.lastMonth, true)}</span>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>
      </div>

      {/* Smart observations */}
      <div className="card p-5 animate-fade-up opacity-0-init animate-delay-600" style={{ animationFillMode: 'forwards' }}>
        <h2 className="font-display font-semibold text-base text-ink dark:text-surface-50 mb-4">Smart Observations</h2>
        <div className="space-y-3">
          {[
            savingsRate >= 20
              ? { icon: '🎯', text: `Great job! You're saving ${savingsRate}% of your income this month.`, type: 'good' }
              : { icon: '⚠️', text: `Your savings rate is ${savingsRate}% this month. Aim for 20% or more.`, type: 'warn' },
            expenseChange !== null && expenseChange > 10
              ? { icon: '📈', text: `Expenses increased by ${expenseChange}% vs last month. Review your spending.`, type: 'warn' }
              : expenseChange !== null && expenseChange <= 0
              ? { icon: '✅', text: `You reduced spending by ${Math.abs(expenseChange)}% compared to last month!`, type: 'good' }
              : null,
            topCat
              ? { icon: topCat.icon, text: `${topCat.label} is your highest spending category at ${formatCurrency(topCategory.amount)}.`, type: 'neutral' }
              : null,
            thisSummary.income > lastSummary.income && lastSummary.income > 0
              ? { icon: '💰', text: `Income grew by ${formatCurrency(thisSummary.income - lastSummary.income)} this month. Keep it up!`, type: 'good' }
              : null,
          ]
            .filter(Boolean)
            .map((obs, i) => (
              <div
                key={i}
                className={`flex items-start gap-3 p-3 rounded-xl text-sm font-body
                  ${obs.type === 'good' ? 'bg-success/8 text-success' : obs.type === 'warn' ? 'bg-amber-50 dark:bg-amber-500/10 text-amber-700 dark:text-amber-400' : 'bg-surface-50 dark:bg-surface-900/40 text-ink-muted dark:text-surface-300'}`}
              >
                <span className="text-base flex-shrink-0">{obs.icon}</span>
                <span>{obs.text}</span>
              </div>
            ))}
        </div>
      </div>
    </div>
  )
}
