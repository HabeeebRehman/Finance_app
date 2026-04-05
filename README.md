# Fynance — Personal Finance Dashboard

A clean, interactive finance dashboard built with **React + Vite + Tailwind CSS**.

![Fynance Dashboard](https://via.placeholder.com/1200x600/1a1814/c8a96e?text=Fynance+Dashboard)

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

```bash
# 1. Unzip and navigate into the project
cd finance-dashboard

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev

# 4. Open http://localhost:5173 in your browser
```

### Build for production
```bash
npm run build
npm run preview
```

---

## 🏗️ Tech Stack

| Tool | Purpose |
|------|---------|
| React 18 | UI framework |
| Vite | Build tool & dev server |
| Tailwind CSS v3 | Styling |
| Recharts | Data visualizations |
| date-fns | Date formatting & calculations |
| Lucide React | Icons |

---

## 📐 Architecture & Approach

### State Management
All application state lives in a single **React Context + useReducer** setup (`src/context/AppContext.jsx`). This handles:
- Transaction CRUD
- Active role (Admin/Viewer)
- Dark mode preference
- Active navigation tab
- Filter state (search, category, type, date range, sort)

**Data persistence**: The context serializes `transactions`, `role`, and `darkMode` to `localStorage` on every change, so your data survives page refreshes.

### Project Structure

```
src/
├── components/
│   ├── dashboard/
│   │   ├── DashboardPage.jsx      # Main overview page
│   │   ├── SummaryCards.jsx       # Balance/Income/Expense cards with animated numbers
│   │   ├── BalanceTrend.jsx       # Area chart: 6-month income vs expenses
│   │   ├── SpendingBreakdown.jsx  # Donut chart: expenses by category
│   │   └── RecentTransactions.jsx # Latest 6 transactions widget
│   ├── transactions/
│   │   ├── TransactionsPage.jsx   # Full transaction list with filters
│   │   └── TransactionModal.jsx   # Add/Edit transaction form
│   ├── insights/
│   │   └── InsightsPage.jsx       # Analytics, comparisons, smart observations
│   └── layout/
│       ├── Sidebar.jsx            # Desktop sidebar nav
│       └── MobileNav.jsx          # Mobile top bar + bottom tab bar
├── context/
│   └── AppContext.jsx             # Global state (Context + useReducer)
├── data/
│   └── mockData.js                # 70 pre-seeded transactions, categories, roles
└── utils/
    └── helpers.js                 # Formatting, filtering, aggregation, CSV export
```

---

## ✨ Features

### Dashboard Overview
- **Summary Cards**: Total Balance, Income, and Expenses for the current month with animated number counters and % change vs last month
- **Balance Trend**: Area chart showing income vs expenses over 6 months
- **Spending Breakdown**: Interactive donut chart with category breakdown and progress bars
- **Recent Transactions**: Latest 6 transactions with one-click navigation to full list

### Transactions
- Full list of 70+ pre-seeded transactions
- **Search**: Real-time fuzzy search on description and category
- **Filters**: By type (income/expense), category, date range (1M / 3M / 6M / all)
- **Sorting**: Click column headers to sort by date, amount, or description (asc/desc)
- **Export**: Download filtered transactions as CSV
- **Admin actions**: Add, edit, delete transactions

### Role-Based UI
- Switch between **Admin** and **Viewer** using the sidebar dropdown
- **Admin**: Full CRUD — can add, edit, and delete transactions
- **Viewer**: Read-only — action buttons hidden; all data visible
- Role persists across sessions via localStorage

### Insights
- **Smart cards**: Top spending category, savings rate, month-over-month expense change, average monthly spend
- **Bar chart**: Monthly income vs expense comparison
- **Net savings trend**: Horizontal bar visualization per month
- **Category comparison**: This month vs last month per category
- **Smart observations**: Dynamically generated text tips based on your data

### UX
- **Dark mode**: Full dark theme with smooth transition; persists in localStorage
- **Responsive**: Mobile-first design with bottom tab bar + hamburger menu; desktop sidebar layout
- **Empty states**: Graceful handling of no data / no results
- **Animations**: Staggered fade-up animations on page load, animated number counters

---

## 🎨 Design Decisions

**Typography**: Syne (display/headings) + DM Sans (body) + DM Mono (numbers) — chosen for their financial/editorial character without being generic.

**Color palette**: Warm parchment tones (`surface-*`) with a gold accent (`accent`) for a premium, refined feel. Green for income, red for expenses — universally understood conventions.

**Aesthetic direction**: "Refined editorial" — generous whitespace, subtle shadows, no gradients on cards, intentional typographic hierarchy. Information-dense but never cluttered.

---

## 📦 Data

70 pre-seeded transactions across 6 months covering:
- Salary, Freelance, Investment income
- Housing, Food, Transport, Shopping, Utilities, Health, Entertainment, Education expenses

All amounts are in Indian Rupees (₹) appropriate for the Hyderabad/India context.
