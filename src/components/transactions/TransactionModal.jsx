import React, { useState, useEffect } from 'react'
import { X } from 'lucide-react'
import { CATEGORIES } from '../../data/mockData'
import { generateId } from '../../utils/helpers'
import { format } from 'date-fns'

const EMPTY = {
  description: '',
  amount: '',
  type: 'expense',
  category: 'food',
  date: format(new Date(), 'yyyy-MM-dd'),
}

export default function TransactionModal({ transaction, onClose, onSave }) {
  const [form, setForm] = useState(EMPTY)
  const [errors, setErrors] = useState({})

  useEffect(() => {
    if (transaction) {
      setForm({ ...transaction, amount: String(transaction.amount) })
    } else {
      setForm(EMPTY)
    }
  }, [transaction])

  const categories = form.type === 'income' ? CATEGORIES.income : CATEGORIES.expense

  const validate = () => {
    const e = {}
    if (!form.description.trim()) e.description = 'Required'
    if (!form.amount || isNaN(Number(form.amount)) || Number(form.amount) <= 0) e.amount = 'Enter a valid amount'
    if (!form.date) e.date = 'Required'
    return e
  }

  const handleSubmit = () => {
    const e = validate()
    if (Object.keys(e).length) { setErrors(e); return }
    onSave({
      ...form,
      id: transaction?.id || generateId(),
      amount: Number(form.amount),
    })
    onClose()
  }

  const update = (key, val) => {
    setForm((f) => {
      const next = { ...f, [key]: val }
      if (key === 'type') {
        next.category = val === 'income' ? 'salary' : 'food'
      }
      return next
    })
    setErrors((e) => ({ ...e, [key]: undefined }))
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/30 dark:bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-md bg-white dark:bg-surface-900 rounded-2xl shadow-card-hover border border-surface-100 dark:border-surface-900/60 animate-fade-up">
        <div className="flex items-center justify-between p-5 border-b border-surface-100 dark:border-surface-900/40">
          <h2 className="font-display font-semibold text-base text-ink dark:text-surface-50">
            {transaction ? 'Edit Transaction' : 'Add Transaction'}
          </h2>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-surface-100 dark:hover:bg-surface-900/60 text-ink-muted transition-all">
            <X size={16} />
          </button>
        </div>

        <div className="p-5 space-y-4">
          {/* Type toggle */}
          <div className="flex rounded-xl overflow-hidden border border-surface-200 dark:border-surface-900/60 p-1 bg-surface-50 dark:bg-surface-900/40 gap-1">
            {['expense', 'income'].map((t) => (
              <button
                key={t}
                onClick={() => update('type', t)}
                className={`flex-1 py-2 rounded-lg text-sm font-body font-medium transition-all duration-200 capitalize
                  ${form.type === t
                    ? t === 'income' ? 'bg-success text-white' : 'bg-danger text-white'
                    : 'text-ink-muted dark:text-surface-300'
                  }`}
              >
                {t}
              </button>
            ))}
          </div>

          {/* Description */}
          <div>
            <label className="block text-xs font-body font-medium text-ink-muted dark:text-surface-300 mb-1.5">Description</label>
            <input
              className={`input-base w-full ${errors.description ? 'border-danger ring-2 ring-danger/20' : ''}`}
              placeholder="e.g. Monthly Salary, Swiggy Order..."
              value={form.description}
              onChange={(e) => update('description', e.target.value)}
            />
            {errors.description && <p className="text-xs text-danger mt-1">{errors.description}</p>}
          </div>

          {/* Amount & Date */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-body font-medium text-ink-muted dark:text-surface-300 mb-1.5">Amount (₹)</label>
              <input
                type="number"
                min="0"
                className={`input-base w-full font-mono ${errors.amount ? 'border-danger ring-2 ring-danger/20' : ''}`}
                placeholder="0"
                value={form.amount}
                onChange={(e) => update('amount', e.target.value)}
              />
              {errors.amount && <p className="text-xs text-danger mt-1">{errors.amount}</p>}
            </div>
            <div>
              <label className="block text-xs font-body font-medium text-ink-muted dark:text-surface-300 mb-1.5">Date</label>
              <input
                type="date"
                className={`input-base w-full ${errors.date ? 'border-danger ring-2 ring-danger/20' : ''}`}
                value={form.date}
                onChange={(e) => update('date', e.target.value)}
              />
              {errors.date && <p className="text-xs text-danger mt-1">{errors.date}</p>}
            </div>
          </div>

          {/* Category */}
          <div>
            <label className="block text-xs font-body font-medium text-ink-muted dark:text-surface-300 mb-1.5">Category</label>
            <div className="grid grid-cols-3 gap-2">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => update('category', cat.id)}
                  className={`flex items-center gap-1.5 px-2.5 py-2 rounded-xl text-xs font-body border transition-all duration-150
                    ${form.category === cat.id
                      ? 'border-ink dark:border-accent bg-ink dark:bg-accent/10 text-white dark:text-accent font-medium'
                      : 'border-surface-200 dark:border-surface-900/60 text-ink-muted dark:text-surface-300 hover:border-surface-300 dark:hover:border-surface-800'
                    }`}
                >
                  <span>{cat.icon}</span>
                  <span className="truncate">{cat.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="flex gap-3 p-5 pt-0">
          <button onClick={onClose} className="btn-ghost flex-1">Cancel</button>
          <button onClick={handleSubmit} className="btn-primary flex-1">
            {transaction ? 'Save Changes' : 'Add Transaction'}
          </button>
        </div>
      </div>
    </div>
  )
}
