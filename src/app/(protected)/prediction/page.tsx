'use client'

import { useState, useEffect, useCallback } from 'react'
import { AppSidebar } from '@/components/ui/organisms'
import { getPrediction } from '@/services/api'

type PredictionData = {
  averageIncome: number
  averageExpense: number
  healthStatus: string
  insightMessage: string
  colorCode: 'green' | 'yellow' | 'red' | 'gray'
}

export default function PredictionPage() {
  const [userName, setUserName] = useState('User')
  const [userEmail, setUserEmail] = useState('')
  const [userAvatar, setUserAvatar] = useState('')
  
  const [loading, setLoading] = useState(true)
  const [prediction, setPrediction] = useState<PredictionData | null>(null)

  const formatRupiah = (num: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(num)
  }

  const fetchPrediction = useCallback(async () => {
    try {
      const response = await getPrediction()
      if (response.data) {
        setPrediction(response.data)
      }
    } catch (error) {
      console.error('Gagal mengambil data prediksi', error)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    const timer = setTimeout(() => {
      if (typeof window !== 'undefined') {
        setUserName(localStorage.getItem('userName') || 'User')
        setUserEmail(localStorage.getItem('userEmail') || '')
        setUserAvatar(localStorage.getItem('userAvatar') || '')
      }
      fetchPrediction()
    }, 0)

    return () => clearTimeout(timer)
  }, [fetchPrediction])

  // Hitung persentase untuk progress bar
  const calculatePercentage = () => {
    if (!prediction || prediction.averageIncome === 0) return 0
    const ratio = (prediction.averageExpense / prediction.averageIncome) * 100
    return Math.min(ratio, 100) // Maksimal 100% untuk tampilan bar
  }

  // Tentukan warna berdasarkan colorCode dari backend
  const getStatusColors = (code: string) => {
    switch (code) {
      case 'red': return { bg: 'bg-red-100', text: 'text-red-700', bar: 'bg-red-500', border: 'border-red-200' }
      case 'yellow': return { bg: 'bg-yellow-100', text: 'text-yellow-700', bar: 'bg-yellow-500', border: 'border-yellow-200' }
      case 'green': return { bg: 'bg-green-100', text: 'text-green-700', bar: 'bg-green-500', border: 'border-green-200' }
      default: return { bg: 'bg-gray-100', text: 'text-gray-700', bar: 'bg-gray-400', border: 'border-gray-200' }
    }
  }

  const colors = getStatusColors(prediction?.colorCode || 'gray')
  const percentage = calculatePercentage()

  return (
    <div className="flex min-h-screen bg-[#FEFAE0]">
      <AppSidebar userName={userName} userEmail={userEmail} userAvatar={userAvatar} />

      <div className="flex-1 space-y-8 overflow-auto p-6 pb-28 md:p-10">
        <div>
          <h1 className="text-2xl font-bold text-[#A9B388]">Analisis & Prediksi Keuangan</h1>
          <p className="mt-1 text-sm text-gray-600">Berdasarkan rata-rata transaksimu dalam 3 bulan terakhir.</p>
        </div>

        {loading ? (
          <div className="rounded-xl bg-white p-8 shadow-sm">
            <p className="text-gray-500">Menganalisis data keuanganmu...</p>
          </div>
        ) : prediction ? (
          <div className="max-w-4xl space-y-6">
            
            {/* Kartu Status Kesehatan */}
            <div className={`rounded-xl border-2 ${colors.border} ${colors.bg} p-6 shadow-sm transition-all`}>
              <div className="flex items-center gap-4 mb-4">
                <div className={`flex h-12 w-12 items-center justify-center rounded-full ${colors.bar} text-white shadow`}>
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h2 className={`text-lg font-bold uppercase tracking-wider ${colors.text}`}>
                    Status: {prediction.healthStatus}
                  </h2>
                </div>
              </div>
              <p className={`text-base font-medium ${colors.text}`}>
                {prediction.insightMessage}
              </p>
            </div>

            {/* Visualisasi Data Angka */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="rounded-xl bg-white p-6 shadow-sm border border-gray-100">
                <p className="text-sm font-medium text-gray-500 mb-1">Rata-rata Pemasukan Bulanan</p>
                <p className="text-3xl font-bold text-green-600">{formatRupiah(prediction.averageIncome)}</p>
              </div>
              <div className="rounded-xl bg-white p-6 shadow-sm border border-gray-100">
                <p className="text-sm font-medium text-gray-500 mb-1">Rata-rata Pengeluaran Bulanan</p>
                <p className="text-3xl font-bold text-red-500">{formatRupiah(prediction.averageExpense)}</p>
              </div>
            </div>

            {/* Progress Bar Rasio Pengeluaran */}
            {prediction.averageIncome > 0 && (
              <div className="rounded-xl bg-white p-8 shadow-sm border border-gray-100">
                <h3 className="text-lg font-semibold text-gray-700 mb-4">Rasio Pengeluaran terhadap Pemasukan</h3>
                
                <div className="relative pt-1">
                  <div className="flex mb-2 items-center justify-between">
                    <div>
                      <span className={`text-xs font-semibold inline-block py-1 px-2 uppercase rounded-full ${colors.bg} ${colors.text}`}>
                        Terpakai {percentage.toFixed(1)}%
                      </span>
                    </div>
                  </div>
                  <div className="overflow-hidden h-4 mb-4 text-xs flex rounded-full bg-gray-200">
                    <div 
                      style={{ width: `${percentage}%` }} 
                      className={`shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center transition-all duration-1000 ${colors.bar}`}
                    ></div>
                  </div>
                </div>
                <p className="text-sm text-gray-500 text-center mt-2">
                  Grafik ini menunjukkan seberapa besar porsi pemasukan yang habis digunakan untuk pengeluaran.
                </p>
              </div>
            )}

          </div>
        ) : (
          <div className="rounded-xl bg-white p-8 shadow-sm">
            <p className="text-gray-500">Belum ada data yang cukup untuk memunculkan prediksi.</p>
          </div>
        )}
      </div>
    </div>
  )
}