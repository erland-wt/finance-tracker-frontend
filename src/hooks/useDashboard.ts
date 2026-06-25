'use client'

import { useCallback, useEffect, useMemo, useState } from 'react'
import { useRouter } from 'next/navigation'
import { getDashboard, getPrediction, getTransactions, deleteTransaction } from '@/services/api'
import { dashboardEmitter } from '@/utils/eventEmitter'
import type { DashboardData, PredictionData, Transaction } from '@/types/transactions'

const PAGE_SIZE = 5

export function useDashboard() {
  const router = useRouter()

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [data, setData] = useState<DashboardData | null>(null)
  const [prediction, setPrediction] = useState<PredictionData | null>(null)
  const [allTransactions, setAllTransactions] = useState<Transaction[]>([])
  const [selectedMonth, setSelectedMonth] = useState('all')
  const [currentPage, setCurrentPage] = useState(1)

  const fetchDashboard = useCallback(async () => {
    const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null
    if (!token) {
      router.replace('/login')
      return
    }

    try {
      const [dashResp, predResp, trxResp] = await Promise.all([
        getDashboard(),
        getPrediction(),
        getTransactions(),
      ])

      setData(dashResp.data)
      setPrediction(predResp.data ?? null)

      const sorted = (trxResp.data ?? []).slice().sort((a, b) => +new Date(b.date) - +new Date(a.date))
      setAllTransactions(sorted)
      setError('')
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to fetch dashboard')
    } finally {
      setLoading(false)
    }
  }, [router])

  useEffect(() => {
    let mounted = true
    ;(async () => {
      await Promise.resolve()
      if (!mounted) return
      await fetchDashboard()
    })()
    return () => {
      mounted = false
    }
  }, [fetchDashboard])

  const refresh = useCallback(() => {
    setLoading(true)
    void fetchDashboard()
  }, [fetchDashboard])

  useEffect(() => {
    const unsubscribe = dashboardEmitter.on('transaction-changed', () => {
      void refresh()
    })
    return () => unsubscribe()
  }, [refresh])

  const monthOptions = useMemo(() => {
    const uniqueMonths = Array.from(new Set(allTransactions.map((trx) => trx.date.slice(0, 7)))).sort((a, b) => b.localeCompare(a))

    return [
      { value: 'all', label: 'Semua Bulan' },
      ...uniqueMonths.map((monthKey) => ({
        value: monthKey,
        label: new Date(`${monthKey}-01`).toLocaleDateString('id-ID', {
          month: 'long',
          year: 'numeric',
        }),
      })),
    ]
  }, [allTransactions])

  const filteredTransactions = useMemo(() => {
    if (selectedMonth === 'all') return allTransactions
    return allTransactions.filter((trx) => trx.date.slice(0, 7) === selectedMonth)
  }, [allTransactions, selectedMonth])

  const totalPages = Math.max(1, Math.ceil(filteredTransactions.length / PAGE_SIZE))
  const safeCurrentPage = Math.min(currentPage, totalPages)

  const pagedTransactions = useMemo(() => {
    const start = (safeCurrentPage - 1) * PAGE_SIZE
    return filteredTransactions.slice(start, start + PAGE_SIZE)
  }, [filteredTransactions, safeCurrentPage])

  const handleMonthChange = (month: string) => {
    setSelectedMonth(month)
    setCurrentPage(1)
  }

  const handlePageChange = (page: number) => {
    const nextPage = Math.max(1, Math.min(page, totalPages))
    setCurrentPage(nextPage)
  }

  const handleDelete = useCallback(async (id: string) => {
    setError('')

    try {
      await deleteTransaction(id)
      dashboardEmitter.emit('transaction-changed')
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to delete transaction')
    }
  }, [])

  return {
    loading,
    error,
    data,
    prediction,
    allTransactions,
    pagedTransactions,
    monthOptions,
    selectedMonth,
    setSelectedMonth: handleMonthChange,
    currentPage: safeCurrentPage,
    totalPages,
    setCurrentPage: handlePageChange,
    refresh,
    formatRupiah: (num: number) => new Intl.NumberFormat('id-ID').format(num),
    handleDelete,
  }
}