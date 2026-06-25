import type { DashboardCashflowChart, DashboardCashflowSeries } from '@/types/dashboard'
import type { Transaction } from '@/types/transactions'

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'] as const

const COLORS = [
  '#16a34a',
  '#dc2626',
  '#2563eb',
  '#7c3aed',
  '#ea580c',
  '#0891b2',
  '#db2777',
  '#4f46e5',
  '#65a30d',
  '#c2410c',
  '#0f766e',
  '#be123c',
]

const rupiahFormatter = new Intl.NumberFormat('id-ID')

export const formatCompactAmount = (value: number): string => {
  const absoluteValue = Math.abs(value)
  const sign = value < 0 ? '-' : ''

  if (absoluteValue >= 1_000_000) {
    const millions = absoluteValue / 1_000_000
    const compactMillions = Number.isInteger(millions)
      ? String(millions)
      : millions.toFixed(1).replace(/\.0$/, '')

    return `${sign}${compactMillions}jt`
  }

  return `${sign}${rupiahFormatter.format(Math.round(absoluteValue))}`
}

export const formatTooltipAmount = (value: number): string => {
  return `Rp ${rupiahFormatter.format(Math.round(value))}`
}

export const getAvailableYears = (transactions: Transaction[]): string[] => {
  return Array.from(new Set(transactions.map((trx) => trx.date.slice(0, 4))))
    .filter(Boolean)
    .sort((a, b) => Number(b) - Number(a))
}

const getNiceMaxValue = (value: number): number => {
  if (value <= 1) return 1

  const magnitude = 10 ** Math.floor(Math.log10(value))
  const normalized = value / magnitude

  const niceNormalized =
    normalized <= 1 ? 1 : normalized <= 2 ? 2 : normalized <= 5 ? 5 : 10

  return niceNormalized * magnitude
}

type CashflowBucket = {
  categoryId: string
  categoryName: string
  type: string
  values: number[]
  total: number
}

export const buildCashflowChart = (
  transactions: Transaction[],
  year: string
): DashboardCashflowChart => {
  const filteredTransactions = year
    ? transactions.filter((trx) => trx.date.slice(0, 4) === year)
    : []

  const bucketMap = new Map<string, CashflowBucket>()

  for (const trx of filteredTransactions) {
    const monthIndex = Number(trx.date.slice(5, 7)) - 1
    if (monthIndex < 0 || monthIndex > 11) continue

    const categoryId = trx.categoryId
    const currentBucket = bucketMap.get(categoryId) ?? {
      categoryId,
      categoryName: trx.category?.name ?? 'Tanpa Nama',
      type: trx.category?.type ?? trx.type,
      values: Array.from({ length: 12 }, () => 0),
      total: 0,
    }

    const amount = Number(trx.amount)
    currentBucket.values[monthIndex] += amount
    currentBucket.total += amount
    bucketMap.set(categoryId, currentBucket)
  }

  const series = Array.from(bucketMap.values())
    .sort((a, b) => b.total - a.total || a.categoryName.localeCompare(b.categoryName, 'id-ID'))
    .map<DashboardCashflowSeries>((item, index) => ({
      categoryId: item.categoryId,
      categoryName: item.categoryName,
      type: item.type,
      color: COLORS[index % COLORS.length],
      values: item.values,
      total: item.total,
    }))

  const rawMaxValue = Math.max(1, ...series.flatMap((item) => item.values))
  const maxValue = getNiceMaxValue(rawMaxValue * 1.1)

  return {
    year,
    months: [...MONTHS],
    series,
    maxValue,
    isEmpty: series.length === 0,
  }
}