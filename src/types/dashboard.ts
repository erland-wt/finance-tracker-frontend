export type DashboardCashflowSeries = {
  categoryId: string
  categoryName: string
  type: string
  color: string
  values: number[]
  total: number
}

export type DashboardCashflowChart = {
  year: string
  months: string[]
  series: DashboardCashflowSeries[]
  maxValue: number
  isEmpty: boolean
}