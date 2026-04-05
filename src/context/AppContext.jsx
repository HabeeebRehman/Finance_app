import React, { createContext, useContext, useReducer, useEffect } from 'react'
import { INITIAL_TRANSACTIONS, ROLES } from '../data/mockData'

const AppContext = createContext(null)

const STORAGE_KEY = 'fynance_state'

const initialState = {
  transactions: INITIAL_TRANSACTIONS,
  role: ROLES.ADMIN,
  darkMode: false,
  activeTab: 'dashboard',
  filters: {
    search: '',
    category: 'all',
    type: 'all',
    dateRange: '6m',
    sortBy: 'date',
    sortDir: 'desc',
  },
}

function loadState() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) {
      const parsed = JSON.parse(stored)
      return { ...initialState, ...parsed, filters: initialState.filters }
    }
  } catch {}
  return initialState
}

function reducer(state, action) {
  switch (action.type) {
    case 'SET_ROLE':
      return { ...state, role: action.payload }
    case 'SET_TAB':
      return { ...state, activeTab: action.payload }
    case 'TOGGLE_DARK':
      return { ...state, darkMode: !state.darkMode }
    case 'SET_FILTER':
      return { ...state, filters: { ...state.filters, ...action.payload } }
    case 'RESET_FILTERS':
      return { ...state, filters: initialState.filters }
    case 'ADD_TRANSACTION':
      return { ...state, transactions: [action.payload, ...state.transactions] }
    case 'UPDATE_TRANSACTION':
      return {
        ...state,
        transactions: state.transactions.map((t) =>
          t.id === action.payload.id ? action.payload : t
        ),
      }
    case 'DELETE_TRANSACTION':
      return {
        ...state,
        transactions: state.transactions.filter((t) => t.id !== action.payload),
      }
    default:
      return state
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, undefined, loadState)

  useEffect(() => {
    const { transactions, role, darkMode } = state
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ transactions, role, darkMode }))
  }, [state.transactions, state.role, state.darkMode])

  useEffect(() => {
    if (state.darkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [state.darkMode])

  return <AppContext.Provider value={{ state, dispatch }}>{children}</AppContext.Provider>
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}
