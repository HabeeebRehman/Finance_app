import React, { useEffect, useRef, useState } from 'react'
import { TrendingUp, TrendingDown, Wallet, ArrowUpRight, ArrowDownRight } from 'lucide-react'
import { formatCurrency } from '../../utils/helpers'

function AnimatedNumber({ value }) {
  const [displayed, setDisplayed] = useState(0)
  const frameRef = useRef(null)

  useEffect(() => {
    const start = 0
    const end = value
    const duration = 800
    const startTime = performance.now()

    function tick(now) {
      const elapsed = now - startTime
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setDisplayed(Math.round(start + (end - start) * eased))
      if (progress < 1) frameRef.current = requestAnimationFrame(tick)
    }

    frameRef.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frameRef.current)
  }, [value])

  return <span>{formatCurrency(displayed)}</span>
}

const CARDS = [
  {
    key: 'balance',
    label: 'Net Balance',
    icon: Wallet,
    color: 'text-ink dark:text-surface-50',
    bg: 'bg-ink dark:bg-accent',
    iconColor: 'text-white dark:text-ink',
    valueFn: (s) => s.balance,
    trendFn: (s) => s.balance > 0,
  },
  {
    key: 'income',
    label: 'Total Income',
    icon: TrendingUp,
    color: 'text-success',
    bg: 'bg-success/10 dark:bg-success/10',
    iconColor: 'text-success',
    valueFn: (s) => s.income,
    trendFn: () => true,
  },
  {
    key: 'expenses',
    label: 'Total Expenses',
    icon: TrendingDown,
    color: 'text-danger',
    bg: 'bg-danger/10 dark:bg-danger/10',
    iconColor: 'text-danger',
    valueFn: (s) => s.expenses,
    trendFn: () => false,
  },
]

export default function SummaryCards({ summary, prevSummary }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {CARDS.map(({ key, label, icon: Icon, bg, iconColor, valueFn, trendFn }, i) => {
        const value = valueFn(summary)
        const prevValue = prevSummary ? valueFn(prevSummary) : null
        const pctChange = prevValue && prevValue !== 0
          ? ((value - prevValue) / Math.abs(prevValue)) * 100
          : null

        return (
          <div
            key={key}
            className="card p-5 animate-fade-up opacity-0-init"
            style={{ animationDelay: `${i * 100}ms`, animationFillMode: 'forwards' }}
          >
            <div className="flex items-start justify-between mb-4">
              <div className={`w-10 h-10 rounded-xl ${bg} flex items-center justify-center`}>
                <Icon size={18} className={iconColor} />
              </div>
              {pctChange !== null && (
                <div className={`flex items-center gap-0.5 text-xs font-mono
                  ${pctChange >= 0 ? 'text-success' : 'text-danger'}`}>
                  {pctChange >= 0 ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
                  {Math.abs(pctChange).toFixed(1)}%
                </div>
              )}
            </div>
            <p className="text-xs font-body text-ink-subtle dark:text-surface-300 uppercase tracking-wider mb-1">
              {label}
            </p>
            <p className="text-2xl font-display font-bold text-ink dark:text-surface-50 tracking-tight">
              <AnimatedNumber value={value} />
            </p>
            {pctChange !== null && (
              <p className="text-xs font-body text-ink-subtle dark:text-surface-300 mt-1">
                vs last month
              </p>
            )}
          </div>
        )
      })}
    </div>
  )
}
