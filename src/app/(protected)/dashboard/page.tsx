'use client'

import { AppSidebar } from '@/components/ui/organisms/AppSidebar'
import {
  DashboardStatsCards,
  CashflowList,
  RecentTransactionsList,
  PredictionCard,
} from '@/components/ui/organisms'
import ExpensePieChart from '@/components/ui/organisms/ExpensePieChart/ExpensePieChart'
import { useDashboard } from '@/hooks/useDashboard'
import { useState, useEffect } from 'react'

export default function DashboardPage() {
  const {
    loading,
    error,
    data,
    prediction,
    allTransactions,
    pagedTransactions,
    monthOptions,
    selectedMonth,
    setSelectedMonth,
    currentPage,
    totalPages,
    setCurrentPage,
    formatRupiah,
    handleDelete,
  } = useDashboard()

  const [userName, setUserName] = useState('User')
  const [userEmail, setUserEmail] = useState('')
  const [userAvatar, setUserAvatar] = useState('')

  useEffect(() => {
    const timer = setTimeout(() => {
      if (typeof window !== 'undefined') {
        setUserName(localStorage.getItem('userName') || 'User')
        setUserEmail(localStorage.getItem('userEmail') || '')
        setUserAvatar(localStorage.getItem('userAvatar') || '')
      }
    }, 0)

    return () => clearTimeout(timer)
  }, [])

  if (loading)
    return (
      <div className="flex min-h-screen flex-col bg-[#FEFAE0] md:flex-row">
        <AppSidebar userName={userName} userEmail={userEmail} userAvatar={userAvatar} />
        <div className="flex flex-1 items-center justify-center p-6 pb-28 md:p-10">
          <p className="text-[#9AA17A]">Memuat dashboard...</p>
        </div>
      </div>
    )

  if (error)
    return (
      <div className="flex min-h-screen flex-col bg-[#FEFAE0] md:flex-row">
        <AppSidebar userName={userName} userEmail={userEmail} userAvatar={userAvatar} />
        <div className="flex flex-1 items-center justify-center p-6 pb-28 md:p-10">
          <p className="text-red-500">{error}</p>
        </div>
      </div>
    )

  if (!data)
    return (
      <div className="flex min-h-screen flex-col bg-[#FEFAE0] md:flex-row">
        <AppSidebar userName={userName} userEmail={userEmail} userAvatar={userAvatar} />
        <div className="flex flex-1 items-center justify-center p-6 pb-28 md:p-10">
          <p className="text-[#9AA17A]">Tidak ada data dashboard.</p>
        </div>
      </div>
    )

  return (
    <div className="flex min-h-screen flex-col bg-[#FEFAE0] md:flex-row">
      <AppSidebar userName={userName} userEmail={userEmail} userAvatar={userAvatar} />

      <div className="flex-1 space-y-6 overflow-auto p-6 pb-28 md:p-10">
        <h1 className="text-xl font-medium tracking-wide text-[#9AA17A] md:text-2xl">
          Selamat datang kembali, <span className="font-bold uppercase">{userName}</span>!
        </h1>

        <DashboardStatsCards
          totalIncome={data.totalIncome}
          totalExpense={data.totalExpense}
          balance={data.balance}
          formatRupiah={formatRupiah}
          className="py-2"
        />

        <div className="space-y-6">
          <RecentTransactionsList
            transactions={pagedTransactions}
            selectedMonth={selectedMonth}
            onMonthChange={setSelectedMonth}
            monthOptions={monthOptions}
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
            formatRupiah={formatRupiah}
            onDelete={handleDelete}
            emptyText="Tidak ada transaksi untuk filter bulan ini."
          />

          <CashflowList transactions={allTransactions} />

          <ExpensePieChart transactions={allTransactions} formatRupiah={formatRupiah} />

          <PredictionCard prediction={prediction} formatRupiah={formatRupiah} />
        </div>

      </div>
    </div>
  )
}