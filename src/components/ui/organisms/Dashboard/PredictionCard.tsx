import React from 'react'
import type { PredictionData } from '@/types/transactions.ts'

type PredictionCardProps = {
  prediction: PredictionData | null
  formatRupiah: (num: number) => string
}

export default function PredictionCard({ prediction, formatRupiah }: PredictionCardProps) {
  if (!prediction) {
    return (
      <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
        <h3 className="mb-2 text-lg font-semibold text-gray-700">Analisis Keuangan Singkat</h3>
        <p className="text-sm text-gray-500">Belum ada data yang cukup untuk memunculkan prediksi.</p>
      </div>
    )
  }

  const getStatusColors = (code: string) => {
    switch (code) {
      case 'red': return { bg: 'bg-red-50', text: 'text-red-700', dot: 'bg-red-500' }
      case 'yellow': return { bg: 'bg-yellow-50', text: 'text-yellow-700', dot: 'bg-yellow-500' }
      case 'green': return { bg: 'bg-green-50', text: 'text-green-700', dot: 'bg-green-500' }
      default: return { bg: 'bg-gray-50', text: 'text-gray-700', dot: 'bg-gray-400' }
    }
  }

  const colors = getStatusColors(prediction.colorCode)

  return (
    <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
      <h3 className="mb-4 text-lg font-semibold text-gray-700">Analisis Keuangan Singkat</h3>
      
      <div className={`mb-5 rounded-lg p-4 ${colors.bg}`}>
        <div className="mb-2 flex items-center gap-2">
          <div className={`h-3 w-3 rounded-full ${colors.dot} animate-pulse`}></div>
          <p className={`text-sm font-bold uppercase tracking-wide ${colors.text}`}>
            Status: {prediction.healthStatus}
          </p>
        </div>
        <p className={`text-sm leading-relaxed ${colors.text}`}>
          {prediction.insightMessage}
        </p>
      </div>

      <div className="flex items-center justify-between rounded-lg border border-gray-100 bg-gray-50 p-4">
        <div>
          <p className="text-xs font-medium text-gray-500">Rata-rata Pemasukan</p>
          <p className="font-bold text-green-600">{formatRupiah(prediction.averageIncome)}</p>
        </div>
        <div className="text-right">
          <p className="text-xs font-medium text-gray-500">Rata-rata Pengeluaran</p>
          <p className="font-bold text-red-500">{formatRupiah(prediction.averageExpense)}</p>
        </div>
      </div>
    </div>
  )
}