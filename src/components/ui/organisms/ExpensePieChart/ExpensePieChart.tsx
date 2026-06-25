'use client'

import { useMemo } from 'react'
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import type { Transaction } from '@/types/transactions'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const CustomTooltip = ({ active, payload, formatRupiah }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="rounded-lg border border-gray-100 bg-white p-3 shadow-lg">
        <p className="font-semibold text-gray-700">{payload[0].name}</p>
        <p className="text-sm font-bold text-red-500">
          {formatRupiah(payload[0].value)}
        </p>
      </div>
    )
  }
  return null
}

type ExpensePieChartProps = {
  transactions: Transaction[]
  formatRupiah: (value: number) => string
}

const COLORS = ['#FF6F65', '#FFC107', '#5AA15D', '#3B82F6', '#A9B388', '#D4A373']

export default function ExpensePieChart({ transactions, formatRupiah }: ExpensePieChartProps) {
  const chartData = useMemo(() => {
    const expenses = transactions.filter((trx) => trx.type === 'EXPENSE')

    const grouped = expenses.reduce((acc, curr) => {
      const categoryName = curr.category?.name || 'Tanpa Kategori'
      acc[categoryName] = (acc[categoryName] || 0) + Number(curr.amount)
      return acc
    }, {} as Record<string, number>)

    return Object.keys(grouped)
      .map((key) => ({
        name: key,
        value: grouped[key],
      }))
      .sort((a, b) => b.value - a.value)
  }, [transactions])

  if (chartData.length === 0) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
        <h2 className="mb-2 text-lg font-bold uppercase tracking-widest text-[#9AA17A]">
          Distribusi Pengeluaran
        </h2>
        <p className="text-sm text-gray-500">Belum ada data pengeluaran.</p>
      </div>
    )
  }

  return (
    <div className="flex h-full w-full flex-col rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
      <h2 className="mb-4 text-lg font-bold uppercase tracking-widest text-[#9AA17A]">
        Distribusi Pengeluaran
      </h2>
      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={chartData}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={100}
              paddingAngle={5}
              dataKey="value"
            >
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            
            <Tooltip content={<CustomTooltip formatRupiah={formatRupiah} />} />
            
            <Legend verticalAlign="bottom" height={40} iconType="circle" />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}