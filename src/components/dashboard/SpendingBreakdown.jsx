import React, { useState } from 'react'
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts'
import { getCategoryById } from '../../data/mockData'
import { formatCurrency } from '../../utils/helpers'

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null
  const { name, value } = payload[0]
  return (
    <div className="bg-white dark:bg-surface-900 border border-surface-200 dark:border-surface-900/60 rounded-xl p-3 shadow-card text-xs font-body">
      <p className="font-medium text-ink dark:text-surface-100">{name}</p>
      <p className="text-ink-muted dark:text-surface-300">{formatCurrency(value)}</p>
    </div>
  )
}

export default function SpendingBreakdown({ data }) {
  const [activeIndex, setActiveIndex] = useState(null)

  const chartData = data.map((d) => {
    const cat = getCategoryById(d.category)
    return { name: cat.label, value: d.amount, color: cat.color, icon: cat.icon }
  })

  const total = chartData.reduce((s, d) => s + d.value, 0)

  return (
    <div className="card p-5 animate-fade-up opacity-0-init animate-delay-400" style={{ animationFillMode: 'forwards' }}>
      <div className="mb-4">
        <h2 className="font-display font-semibold text-base text-ink dark:text-surface-50">
          Spending Breakdown
        </h2>
        <p className="text-xs text-ink-subtle dark:text-surface-300 font-body mt-0.5">
          Expenses by category
        </p>
      </div>

      <div className="flex flex-col sm:flex-row items-center gap-4">
        <div className="relative w-40 h-40 flex-shrink-0">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                innerRadius={48}
                outerRadius={68}
                paddingAngle={2}
                dataKey="value"
                onMouseEnter={(_, i) => setActiveIndex(i)}
                onMouseLeave={() => setActiveIndex(null)}
              >
                {chartData.map((entry, i) => (
                  <Cell
                    key={i}
                    fill={entry.color}
                    opacity={activeIndex === null || activeIndex === i ? 1 : 0.4}
                    stroke="none"
                  />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="text-center">
              <p className="text-xs text-ink-subtle dark:text-surface-300 font-body">Total</p>
              <p className="text-sm font-display font-bold text-ink dark:text-surface-50">
                {formatCurrency(total, true)}
              </p>
            </div>
          </div>
        </div>

        <div className="flex-1 w-full space-y-2 min-w-0">
          {chartData.slice(0, 6).map((d, i) => (
            <div
              key={i}
              className={`flex items-center gap-2 transition-opacity duration-200 ${activeIndex !== null && activeIndex !== i ? 'opacity-40' : ''}`}
              onMouseEnter={() => setActiveIndex(i)}
              onMouseLeave={() => setActiveIndex(null)}
            >
              <span className="text-sm">{d.icon}</span>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-0.5">
                  <span className="text-xs font-body text-ink dark:text-surface-100 truncate">{d.name}</span>
                  <span className="text-xs font-mono text-ink-muted dark:text-surface-300 ml-2 flex-shrink-0">
                    {((d.value / total) * 100).toFixed(0)}%
                  </span>
                </div>
                <div className="h-1.5 bg-surface-200 dark:bg-surface-900/60 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{ width: `${(d.value / total) * 100}%`, background: d.color }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
