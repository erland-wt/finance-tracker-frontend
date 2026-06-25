'use client'

import { useSearchParams } from 'next/navigation'
import { AppSidebar, TransactionForm, TransactionTable, ReceiptScanner } from '@/components/ui/organisms'
import { useTransactionsPage } from '@/hooks/useTransactionsPage'
import { useEffect, useState } from 'react'

function TransactionsPageView() {
  const {
    transactions,
    categories,
    loading,
    isSubmitting,
    error,
    amount,
    categoryId,
    note,
    date,
    editingId,
    setAmount,
    setCategoryId,
    setNote,
    setDate,
    handleSubmit,
    handleDelete,
    handleEdit,
  } = useTransactionsPage()

  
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

  return (
    <div className="flex min-h-screen bg-[#FEFAE0]">
      <AppSidebar userName={userName} userEmail={userEmail} userAvatar={userAvatar} />

      <div className="flex-1 space-y-6 overflow-auto p-6 pb-28 md:p-10">
        <h1 className="text-2xl font-bold text-[#9AA17A]">Transaksi</h1>

        {error && (
          <p className="rounded bg-red-100 p-3 text-red-600">
            {error}
          </p>
        )}

        {editingId && <p className="text-blue-500">Mengedit transaksi...</p>}

        <TransactionForm
          amount={amount}
          categoryId={categoryId}
          note={note}
          date={date}
          editingId={editingId}
          categories={categories}
          loadingCategories={loading}
          isSubmitting={isSubmitting}
          onSubmit={handleSubmit}
          onAmountChange={setAmount}
          onCategoryChange={setCategoryId}
          onNoteChange={setNote}
          onDateChange={setDate}
        />

        <ReceiptScanner 
          onScanSuccess={(scannedAmount, scannedNote) => {
            if (scannedAmount) setAmount(scannedAmount)
            if (scannedNote) setNote(scannedNote)
          }} 
        />

        <TransactionTable
          transactions={transactions}
          loading={loading}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      </div>
    </div>
  )
}

export default function TransactionsPage() {
  const searchParams = useSearchParams()

  return <TransactionsPageView key={searchParams.toString()} />
}