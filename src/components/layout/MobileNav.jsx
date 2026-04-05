import React, { useState } from 'react'
import { useApp } from '../../context/AppContext'
import { ROLES } from '../../data/mockData'
import { LayoutDashboard, ArrowLeftRight, Lightbulb, Sun, Moon, Menu, X, Shield, Eye } from 'lucide-react'

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'transactions', label: 'Transactions', icon: ArrowLeftRight },
  { id: 'insights', label: 'Insights', icon: Lightbulb },
]

export default function MobileNav() {
  const { state, dispatch } = useApp()
  const { activeTab, role, darkMode } = state
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <>
      {/* Top bar */}
      <header className="lg:hidden fixed top-0 left-0 right-0 z-30 bg-surface-50/90 dark:bg-surface-950/90 backdrop-blur-md border-b border-surface-200 dark:border-surface-900/40 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 bg-ink dark:bg-accent rounded-lg flex items-center justify-center">
            <span className="text-white dark:text-ink font-display font-bold text-xs">F</span>
          </div>
          <span className="font-display font-bold text-lg text-ink dark:text-surface-50 tracking-tight">Fynance</span>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => dispatch({ type: 'TOGGLE_DARK' })} className="p-2 rounded-xl text-ink-muted dark:text-surface-300 hover:bg-surface-100 dark:hover:bg-surface-900/60 transition-all">
            {darkMode ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <button onClick={() => setMenuOpen(!menuOpen)} className="p-2 rounded-xl text-ink-muted dark:text-surface-300 hover:bg-surface-100 dark:hover:bg-surface-900/60 transition-all">
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {menuOpen && (
        <div className="lg:hidden fixed inset-0 z-20 pt-14">
          <div className="absolute inset-0 bg-black/20 dark:bg-black/40" onClick={() => setMenuOpen(false)} />
          <div className="relative bg-surface-50 dark:bg-surface-950 border-b border-surface-200 dark:border-surface-900/40 p-4 space-y-1">
            {NAV_ITEMS.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => { dispatch({ type: 'SET_TAB', payload: id }); setMenuOpen(false) }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-body font-medium transition-all
                  ${activeTab === id ? 'bg-ink dark:bg-accent text-white dark:text-ink' : 'text-ink-muted dark:text-surface-300'}`}
              >
                <Icon size={16} />{label}
              </button>
            ))}
            <div className="pt-2 border-t border-surface-200 dark:border-surface-900/40">
              <p className="text-xs text-ink-subtle dark:text-surface-300 px-4 py-2 font-body font-medium uppercase tracking-wider">Role</p>
              <div className="flex gap-2 px-1">
                {[ROLES.ADMIN, ROLES.VIEWER].map((r) => (
                  <button
                    key={r}
                    onClick={() => dispatch({ type: 'SET_ROLE', payload: r })}
                    className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-xl text-xs font-body font-medium transition-all
                      ${role === r ? 'bg-ink dark:bg-accent text-white dark:text-ink' : 'bg-surface-100 dark:bg-surface-900/60 text-ink-muted dark:text-surface-300'}`}
                  >
                    {r === ROLES.ADMIN ? <><Shield size={12} />Admin</> : <><Eye size={12} />Viewer</>}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Bottom tab bar */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-30 bg-surface-50/90 dark:bg-surface-950/90 backdrop-blur-md border-t border-surface-200 dark:border-surface-900/40 flex">
        {NAV_ITEMS.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => dispatch({ type: 'SET_TAB', payload: id })}
            className={`flex-1 flex flex-col items-center gap-1 py-3 text-xs font-body transition-all
              ${activeTab === id ? 'text-ink dark:text-accent font-medium' : 'text-ink-subtle dark:text-surface-300'}`}
          >
            <Icon size={18} />
            {label}
          </button>
        ))}
      </nav>
    </>
  )
}
