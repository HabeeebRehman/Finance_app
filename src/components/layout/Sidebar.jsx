import React from 'react'
import { useApp } from '../../context/AppContext'
import { ROLES } from '../../data/mockData'
import {
  LayoutDashboard,
  ArrowLeftRight,
  Lightbulb,
  Sun,
  Moon,
  ChevronDown,
  Shield,
  Eye,
} from 'lucide-react'

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'transactions', label: 'Transactions', icon: ArrowLeftRight },
  { id: 'insights', label: 'Insights', icon: Lightbulb },
]

export default function Sidebar() {
  const { state, dispatch } = useApp()
  const { activeTab, role, darkMode } = state

  return (
    <aside className="hidden lg:flex flex-col w-60 min-h-screen bg-surface-50 dark:bg-surface-950 border-r border-surface-200 dark:border-surface-900/40 px-4 py-6 fixed left-0 top-0 bottom-0 z-20">
      {/* Logo */}
      <div className="mb-10 px-2">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 bg-ink dark:bg-accent rounded-lg flex items-center justify-center">
            <span className="text-white dark:text-ink font-display font-bold text-sm">F</span>
          </div>
          <span className="font-display font-bold text-xl text-ink dark:text-surface-50 tracking-tight">
            Fynance
          </span>
        </div>
        <p className="text-xs text-ink-subtle dark:text-surface-300 font-body mt-1 px-0.5">
          Personal Finance Tracker
        </p>
      </div>

      {/* Nav */}
      <nav className="flex-1 space-y-1">
        {NAV_ITEMS.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => dispatch({ type: 'SET_TAB', payload: id })}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-body font-medium transition-all duration-200
              ${activeTab === id
                ? 'bg-ink dark:bg-accent text-white dark:text-ink shadow-sm'
                : 'text-ink-muted dark:text-surface-300 hover:bg-surface-100 dark:hover:bg-surface-900/60 hover:text-ink dark:hover:text-surface-100'
              }`}
          >
            <Icon size={16} />
            {label}
          </button>
        ))}
      </nav>

      {/* Role Switcher */}
      <div className="mt-6 pt-6 border-t border-surface-200 dark:border-surface-900/40 space-y-3">
        <p className="text-xs font-body font-medium text-ink-subtle dark:text-surface-300 uppercase tracking-wider px-1">
          Role
        </p>
        <div className="relative">
          <select
            value={role}
            onChange={(e) => dispatch({ type: 'SET_ROLE', payload: e.target.value })}
            className="w-full appearance-none input-base text-xs pr-8 cursor-pointer"
          >
            <option value={ROLES.ADMIN}>👑 Admin</option>
            <option value={ROLES.VIEWER}>👁️ Viewer</option>
          </select>
          <ChevronDown size={12} className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-subtle pointer-events-none" />
        </div>
        <div className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-body
          ${role === ROLES.ADMIN
            ? 'bg-accent/10 dark:bg-accent/10 text-accent-dark dark:text-accent'
            : 'bg-info/10 text-info'
          }`}>
          {role === ROLES.ADMIN ? <Shield size={12} /> : <Eye size={12} />}
          {role === ROLES.ADMIN ? 'Full access enabled' : 'View only mode'}
        </div>
      </div>

      {/* Dark mode toggle */}
      <button
        onClick={() => dispatch({ type: 'TOGGLE_DARK' })}
        className="mt-4 flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-body text-ink-muted dark:text-surface-300 hover:bg-surface-100 dark:hover:bg-surface-900/60 transition-all duration-200 w-full"
      >
        {darkMode ? <Sun size={16} /> : <Moon size={16} />}
        {darkMode ? 'Light Mode' : 'Dark Mode'}
      </button>
    </aside>
  )
}
