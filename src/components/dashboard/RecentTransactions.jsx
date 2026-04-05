import React from 'react'
import { ArrowUpRight, ArrowDownLeft } from 'lucide-react'
import { getCategoryById } from '../../data/mockData'
import { formatCurrency, formatDate } from '../../utils/helpers'
import { useApp } from '../../context/AppContext'

export default function RecentTransactions({ transactions }) {
  const { dispatch } = useApp()

  if (!transactions.length) {
    return (
      <div className="card p-5">
        <h2 className="font-display font-semibold text-base text-ink dark:text-surface-50 mb-4">Recent Transactions</h2>
        <div className="text-center py-8 text-ink-subtle dark:text-surface-300 text-sm font-body">
          No transactions yet
        </div>
      </div>
    )
  }

  return (
    <div className="card p-5 animate-fade-up opacity-0-init animate-delay-500" style={{ animationFillMode: 'forwards' }}>
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="font-display font-semibold text-base text-ink dark:text-surface-50">Recent Transactions</h2>
          <p className="text-xs text-ink-subtle dark:text-surface-300 font-body mt-0.5">Latest activity</p>
        </div>
        <button
          onClick={() => dispatch({ type: 'SET_TAB', payload: 'transactions' })}
          className="text-xs font-body font-medium text-accent-dark dark:text-accent hover:underline"
        >
          View all →
        </button>
      </div>

      <div className="space-y-1">
        {transactions.slice(0, 6).map((t, i) => {
          const cat = getCategoryById(t.category)
          return (
            <div
              key={t.id}
              className="flex items-center gap-3 px-2 py-2.5 rounded-xl hover:bg-surface-50 dark:hover:bg-surface-900/40 transition-all duration-150 animate-slide-in opacity-0-init"
              style={{ animationDelay: `${500 + i * 60}ms`, animationFillMode: 'forwards' }}
            >
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 text-base"
                style={{ background: `${cat.color}15` }}
              >
                {cat.icon}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-body font-medium text-ink dark:text-surface-100 truncate leading-tight">
                  {t.description}
                </p>
                <p className="text-xs font-body text-ink-subtle dark:text-surface-300">{formatDate(t.date)}</p>
              </div>
              <div className={`flex items-center gap-0.5 font-mono text-sm font-medium flex-shrink-0
                ${t.type === 'income' ? 'text-success' : 'text-danger'}`}>
                {t.type === 'income' ? <ArrowUpRight size={13} /> : <ArrowDownLeft size={13} />}
                {formatCurrency(t.amount)}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
