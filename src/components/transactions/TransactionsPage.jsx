import React, { useMemo, useState } from 'react'
import { Search, SlidersHorizontal, Plus, ArrowUpDown, ArrowUp, ArrowDown, Pencil, Trash2, Download, X } from 'lucide-react'
import { useApp } from '../../context/AppContext'
import { ROLES, ALL_CATEGORIES } from '../../data/mockData'
import { filterTransactions, formatCurrency, formatDate, exportToCSV } from '../../utils/helpers'
import { getCategoryById } from '../../data/mockData'
import TransactionModal from './TransactionModal'

const DATE_RANGES = [
  { value: '1', label: 'This month' },
  { value: '3', label: 'Last 3 months' },
  { value: '6', label: 'Last 6 months' },
  { value: 'all', label: 'All time' },
]

function SortIcon({ field, active, dir }) {
  if (!active) return <ArrowUpDown size={12} className="text-ink-subtle" />
  return dir === 'desc' ? <ArrowDown size={12} className="text-accent-dark dark:text-accent" /> : <ArrowUp size={12} className="text-accent-dark dark:text-accent" />
}

export default function TransactionsPage() {
  const { state, dispatch } = useApp()
  const { transactions, filters, role } = state
  const isAdmin = role === ROLES.ADMIN

  const [showModal, setShowModal] = useState(false)
  const [editTx, setEditTx] = useState(null)
  const [deleteConfirm, setDeleteConfirm] = useState(null)
  const [showFilters, setShowFilters] = useState(false)

  const filtered = useMemo(() => filterTransactions(transactions, filters), [transactions, filters])

  const handleSort = (field) => {
    if (filters.sortBy === field) {
      dispatch({ type: 'SET_FILTER', payload: { sortDir: filters.sortDir === 'desc' ? 'asc' : 'desc' } })
    } else {
      dispatch({ type: 'SET_FILTER', payload: { sortBy: field, sortDir: 'desc' } })
    }
  }

  const handleSave = (tx) => {
    if (editTx) {
      dispatch({ type: 'UPDATE_TRANSACTION', payload: tx })
    } else {
      dispatch({ type: 'ADD_TRANSACTION', payload: tx })
    }
  }

  const handleDelete = (id) => {
    dispatch({ type: 'DELETE_TRANSACTION', payload: id })
    setDeleteConfirm(null)
  }

  const openAdd = () => { setEditTx(null); setShowModal(true) }
  const openEdit = (tx) => { setEditTx(tx); setShowModal(true) }

  const activeFilterCount = [
    filters.search,
    filters.category !== 'all' ? filters.category : '',
    filters.type !== 'all' ? filters.type : '',
    filters.dateRange !== '6m' ? filters.dateRange : '',
  ].filter(Boolean).length

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-start justify-between gap-4 animate-fade-up opacity-0-init" style={{ animationFillMode: 'forwards' }}>
        <div>
          <h1 className="font-display font-bold text-2xl text-ink dark:text-surface-50 tracking-tight">Transactions</h1>
          <p className="text-sm text-ink-muted dark:text-surface-300 font-body mt-0.5">
            {filtered.length} of {transactions.length} records
          </p>
        </div>
        <div className="flex gap-2 flex-shrink-0">
          <button onClick={() => exportToCSV(filtered)} className="btn-ghost flex items-center gap-1.5 text-xs">
            <Download size={14} />
            <span className="hidden sm:inline">Export</span>
          </button>
          {isAdmin && (
            <button onClick={openAdd} className="btn-primary flex items-center gap-1.5 text-xs">
              <Plus size={14} />
              <span className="hidden sm:inline">Add</span>
            </button>
          )}
        </div>
      </div>

      {/* Filters bar */}
      <div className="card p-4 space-y-3 animate-fade-up opacity-0-init animate-delay-100" style={{ animationFillMode: 'forwards' }}>
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-subtle pointer-events-none" />
            <input
              className="input-base w-full pl-8 text-xs"
              placeholder="Search transactions..."
              value={filters.search}
              onChange={(e) => dispatch({ type: 'SET_FILTER', payload: { search: e.target.value } })}
            />
            {filters.search && (
              <button onClick={() => dispatch({ type: 'SET_FILTER', payload: { search: '' } })} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-ink-subtle hover:text-ink">
                <X size={12} />
              </button>
            )}
          </div>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`btn-ghost flex items-center gap-1.5 text-xs flex-shrink-0 ${showFilters ? 'bg-ink dark:bg-accent text-white dark:text-ink border-transparent' : ''}`}
          >
            <SlidersHorizontal size={14} />
            Filters
            {activeFilterCount > 0 && (
              <span className="w-4 h-4 rounded-full bg-accent text-ink flex items-center justify-center text-[10px] font-bold">
                {activeFilterCount}
              </span>
            )}
          </button>
        </div>

        {showFilters && (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1 border-t border-surface-100 dark:border-surface-900/40">
            <div>
              <label className="block text-[10px] font-body font-medium text-ink-subtle dark:text-surface-300 uppercase tracking-wider mb-1">Type</label>
              <select className="input-base w-full text-xs" value={filters.type} onChange={(e) => dispatch({ type: 'SET_FILTER', payload: { type: e.target.value } })}>
                <option value="all">All types</option>
                <option value="income">Income</option>
                <option value="expense">Expense</option>
              </select>
            </div>
            <div>
              <label className="block text-[10px] font-body font-medium text-ink-subtle dark:text-surface-300 uppercase tracking-wider mb-1">Category</label>
              <select className="input-base w-full text-xs" value={filters.category} onChange={(e) => dispatch({ type: 'SET_FILTER', payload: { category: e.target.value } })}>
                <option value="all">All categories</option>
                {ALL_CATEGORIES.map((c) => (
                  <option key={c.id} value={c.id}>{c.icon} {c.label}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-[10px] font-body font-medium text-ink-subtle dark:text-surface-300 uppercase tracking-wider mb-1">Period</label>
              <select className="input-base w-full text-xs" value={filters.dateRange} onChange={(e) => dispatch({ type: 'SET_FILTER', payload: { dateRange: e.target.value } })}>
                {DATE_RANGES.map((r) => <option key={r.value} value={r.value}>{r.label}</option>)}
              </select>
            </div>
            <div className="flex items-end">
              <button onClick={() => dispatch({ type: 'RESET_FILTERS' })} className="btn-ghost w-full text-xs">
                Reset all
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Table */}
      <div className="card overflow-hidden animate-fade-up opacity-0-init animate-delay-200" style={{ animationFillMode: 'forwards' }}>
        {filtered.length === 0 ? (
          <div className="py-16 text-center">
            <p className="text-3xl mb-3">🔍</p>
            <p className="font-display font-semibold text-ink dark:text-surface-50">No transactions found</p>
            <p className="text-sm text-ink-muted dark:text-surface-300 font-body mt-1">Try adjusting your filters</p>
            <button onClick={() => dispatch({ type: 'RESET_FILTERS' })} className="btn-ghost mt-4 text-xs">Clear filters</button>
          </div>
        ) : (
          <>
            {/* Desktop table header */}
            <div className="hidden sm:grid grid-cols-12 gap-2 px-5 py-3 border-b border-surface-100 dark:border-surface-900/40 bg-surface-50/60 dark:bg-surface-950/40">
              {[
                { label: 'Date', field: 'date', cols: 'col-span-2' },
                { label: 'Description', field: 'description', cols: 'col-span-4' },
                { label: 'Category', field: null, cols: 'col-span-2' },
                { label: 'Type', field: null, cols: 'col-span-1' },
                { label: 'Amount', field: 'amount', cols: 'col-span-2' },
              ].map(({ label, field, cols }) => (
                <button
                  key={label}
                  className={`${cols} flex items-center gap-1 text-[10px] font-body font-semibold uppercase tracking-wider text-ink-subtle dark:text-surface-300 text-left ${field ? 'hover:text-ink dark:hover:text-surface-100 cursor-pointer' : 'cursor-default'}`}
                  onClick={() => field && handleSort(field)}
                >
                  {label}
                  {field && <SortIcon field={field} active={filters.sortBy === field} dir={filters.sortDir} />}
                </button>
              ))}
              {isAdmin && <div className="col-span-1" />}
            </div>

            <div className="divide-y divide-surface-100 dark:divide-surface-900/30">
              {filtered.map((t, i) => {
                const cat = getCategoryById(t.category)
                return (
                  <div
                    key={t.id}
                    className="flex sm:grid sm:grid-cols-12 sm:gap-2 items-center px-4 sm:px-5 py-3.5 hover:bg-surface-50/80 dark:hover:bg-surface-950/30 transition-all duration-150 gap-3 animate-fade-in opacity-0-init"
                    style={{ animationDelay: `${i * 30}ms`, animationFillMode: 'forwards' }}
                  >
                    {/* Mobile layout */}
                    <div className="sm:hidden flex items-center gap-3 flex-1 min-w-0">
                      <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 text-base" style={{ background: `${cat.color}15` }}>
                        {cat.icon}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-body font-medium text-ink dark:text-surface-100 truncate">{t.description}</p>
                        <p className="text-xs text-ink-subtle dark:text-surface-300">{formatDate(t.date)} · {cat.label}</p>
                      </div>
                    </div>
                    <div className={`sm:hidden font-mono text-sm font-semibold flex-shrink-0 ${t.type === 'income' ? 'text-success' : 'text-danger'}`}>
                      {t.type === 'income' ? '+' : '-'}{formatCurrency(t.amount)}
                    </div>

                    {/* Desktop columns */}
                    <div className="hidden sm:block col-span-2 text-xs font-mono text-ink-muted dark:text-surface-300">{formatDate(t.date)}</div>
                    <div className="hidden sm:block col-span-4">
                      <p className="text-sm font-body font-medium text-ink dark:text-surface-100 truncate">{t.description}</p>
                    </div>
                    <div className="hidden sm:flex col-span-2 items-center gap-1.5">
                      <span className="text-sm">{cat.icon}</span>
                      <span className="text-xs font-body text-ink-muted dark:text-surface-300 truncate">{cat.label}</span>
                    </div>
                    <div className="hidden sm:block col-span-1">
                      <span className={`tag text-[10px] ${t.type === 'income' ? 'bg-success/10 text-success' : 'bg-danger/10 text-danger'}`}>
                        {t.type}
                      </span>
                    </div>
                    <div className={`hidden sm:block col-span-2 font-mono text-sm font-semibold ${t.type === 'income' ? 'text-success' : 'text-danger'}`}>
                      {t.type === 'income' ? '+' : '-'}{formatCurrency(t.amount)}
                    </div>

                    {isAdmin && (
                      <div className="col-span-1 flex items-center gap-1 justify-end">
                        <button onClick={() => openEdit(t)} className="p-1.5 rounded-lg text-ink-subtle dark:text-surface-300 hover:text-ink dark:hover:text-surface-100 hover:bg-surface-100 dark:hover:bg-surface-900/60 transition-all">
                          <Pencil size={13} />
                        </button>
                        <button onClick={() => setDeleteConfirm(t.id)} className="p-1.5 rounded-lg text-ink-subtle dark:text-surface-300 hover:text-danger hover:bg-danger/10 transition-all">
                          <Trash2 size={13} />
                        </button>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </>
        )}
      </div>

      {/* Modals */}
      {showModal && (
        <TransactionModal
          transaction={editTx}
          onClose={() => { setShowModal(false); setEditTx(null) }}
          onSave={handleSave}
        />
      )}

      {deleteConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/30 dark:bg-black/50 backdrop-blur-sm" onClick={() => setDeleteConfirm(null)} />
          <div className="relative bg-white dark:bg-surface-900 rounded-2xl shadow-card-hover p-6 max-w-sm w-full border border-surface-100 dark:border-surface-900/60 animate-fade-up">
            <p className="text-2xl mb-3">🗑️</p>
            <h3 className="font-display font-semibold text-base text-ink dark:text-surface-50 mb-1">Delete Transaction?</h3>
            <p className="text-sm text-ink-muted dark:text-surface-300 font-body mb-5">This action cannot be undone.</p>
            <div className="flex gap-3">
              <button onClick={() => setDeleteConfirm(null)} className="btn-ghost flex-1">Cancel</button>
              <button onClick={() => handleDelete(deleteConfirm)} className="flex-1 bg-danger text-white px-4 py-2 rounded-xl text-sm font-display font-semibold hover:bg-danger/90 transition-all active:scale-95">Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
