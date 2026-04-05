import React from 'react'
import { AppProvider, useApp } from './context/AppContext'
import Sidebar from './components/layout/Sidebar'
import MobileNav from './components/layout/MobileNav'
import DashboardPage from './components/dashboard/DashboardPage'
import TransactionsPage from './components/transactions/TransactionsPage'
import InsightsPage from './components/insights/InsightsPage'

function AppContent() {
  const { state } = useApp()
  const { activeTab } = state

  return (
    <div className="min-h-screen bg-surface-50 dark:bg-surface-950 transition-colors duration-300">
      <Sidebar />
      <MobileNav />

      <main className="lg:ml-60 pt-16 lg:pt-0 pb-20 lg:pb-0">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 lg:py-8">
          {activeTab === 'dashboard' && <DashboardPage />}
          {activeTab === 'transactions' && <TransactionsPage />}
          {activeTab === 'insights' && <InsightsPage />}
        </div>
      </main>
    </div>
  )
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  )
}
