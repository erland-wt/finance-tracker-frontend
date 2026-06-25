export type Category = {
  id: string
  name: string
  type: string
}

export type Transaction = {
  id: string
  amount: number
  type: string
  note?: string | null
  date: string
  categoryId: string
  category: Category
}

export type CashflowItem = {
  month: string
  income: number
  expense: number
}

export type DashboardData = {
  totalIncome: number
  totalExpense: number
  balance: number
  cashflow: CashflowItem[]
}

export type PredictionData = {
  averageIncome: number
  averageExpense: number
  healthStatus: string
  insightMessage: string
  colorCode: 'green' | 'yellow' | 'red' | 'gray'
}