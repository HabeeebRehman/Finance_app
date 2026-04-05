import React from 'react'
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts'
import { formatCurrency } from '../../utils/helpers'

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-white dark:bg-surface-900 border border-surface-200 dark:border-surface-900/60 rounded-xl p-3 shadow-card-hover text-xs font-body">
      <p className="font-display font-semibold text-ink dark:text-surface-50 mb-2">{label}</p>
      {payload.map((p) => (
        <div key={p.dataKey} className="flex items-center gap-2 py-0.5">
          <div className="w-2 h-2 rounded-full" style={{ background: p.color }} />
          <span className="text-ink-muted dark:text-surface-300 capitalize">{p.name}:</span>
          <span className="font-medium text-ink dark:text-surface-100">{formatCurrency(p.value)}</span>
        </div>
      ))}
    </div>
  )
}

export default function BalanceTrend({ data }) {
  return (
    <div className="card p-5 animate-fade-up opacity-0-init animate-delay-300" style={{ animationFillMode: 'forwards' }}>
      <div className="mb-5">
        <h2 className="font-display font-semibold text-base text-ink dark:text-surface-50">
          Income vs Expenses
        </h2>
        <p className="text-xs text-ink-subtle dark:text-surface-300 font-body mt-0.5">
          6-month financial trend
        </p>
      </div>
      <ResponsiveContainer width="100%" height={220}>
        <AreaChart data={data} margin={{ top: 4, right: 4, left: -16, bottom: 0 }}>
          <defs>
            <linearGradient id="incomeGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#4a9268" stopOpacity={0.2} />
              <stop offset="95%" stopColor="#4a9268" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="expenseGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#c45c5c" stopOpacity={0.2} />
              <stop offset="95%" stopColor="#c45c5c" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.06)" />
          <XAxis dataKey="month" tick={{ fontSize: 11, fontFamily: 'DM Sans', fill: '#9c9690' }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fontSize: 10, fontFamily: 'DM Mono', fill: '#9c9690' }} axisLine={false} tickLine={false} tickFormatter={(v) => formatCurrency(v, true)} />
          <Tooltip content={<CustomTooltip />} />
          <Legend
            formatter={(val) => <span className="text-xs font-body text-ink-muted dark:text-surface-300 capitalize">{val}</span>}
            iconType="circle"
            iconSize={8}
          />
          <Area type="monotone" dataKey="income" name="Income" stroke="#4a9268" strokeWidth={2} fill="url(#incomeGrad)" dot={false} activeDot={{ r: 4, fill: '#4a9268' }} />
          <Area type="monotone" dataKey="expenses" name="Expenses" stroke="#c45c5c" strokeWidth={2} fill="url(#expenseGrad)" dot={false} activeDot={{ r: 4, fill: '#c45c5c' }} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}
