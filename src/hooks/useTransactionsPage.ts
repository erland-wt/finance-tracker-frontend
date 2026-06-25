'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import {
  createTransaction,
  deleteTransaction,
  getCategories,
  getTransactions,
  updateTransaction,
} from '@/services/api'
import { dashboardEmitter } from '@/utils/eventEmitter'
import toast from 'react-hot-toast'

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

type TransactionPayload = {
  amount: number
  categoryId: string
  date: string
  note?: string
}

type CreatedTransaction = {
  id: string
  amount: number
  type: string
  note?: string | null
  date: string
  categoryId: string
}

type LoadResult = {
  transactions: Transaction[]
  categories: Category[]
}

const readStoredValue = (key: string, fallback: string) => {
  if (typeof window === 'undefined') return fallback
  return localStorage.getItem(key) ?? fallback
}

const normalizeNote = (value: string) => {
  const trimmed = value.trim()
  return trimmed.length > 0 ? trimmed : undefined
}

export function useTransactionsPage() {
  const searchParams = useSearchParams()

  const initialEditId = searchParams.get('id')
  const initialAmount = searchParams.get('amount') ?? ''
  const initialCategoryId = searchParams.get('categoryId') ?? ''
  const initialDate = searchParams.get('date') ?? ''
  const initialNote = searchParams.get('note') ?? ''

  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState('')

  const [userName] = useState(() => readStoredValue('userName', 'User'))
  const [userEmail] = useState(() => readStoredValue('userEmail', ''))

  const [amount, setAmount] = useState(initialAmount)
  const [categoryId, setCategoryId] = useState(initialCategoryId)
  const [note, setNote] = useState(initialNote)
  const [date, setDate] = useState(initialDate)
  const [editingId, setEditingId] = useState<string | null>(initialEditId)

  const mountedRef = useRef(true)

  const fetchDataBundle = useCallback(async (): Promise<LoadResult> => {
    const [trx, cat] = await Promise.all([getTransactions(), getCategories()])

    return {
      transactions: trx.data,
      categories: cat.data,
    }
  }, [])

  const syncLoadedData = useCallback((data: LoadResult) => {
    setTransactions(data.transactions)
    setCategories(data.categories)
  }, [])

  const refreshData = useCallback(async () => {
    setError('')

    try {
      const data = await fetchDataBundle()
      if (!mountedRef.current) return
      syncLoadedData(data)
    } catch (err: unknown) {
      if (!mountedRef.current) return
      setError(err instanceof Error ? err.message : 'Failed to load transactions')
      console.error(err)
    }
  }, [fetchDataBundle, syncLoadedData])

  useEffect(() => {
    return () => {
      mountedRef.current = false
    }
  }, [])

  useEffect(() => {
    let cancelled = false

    const loadInitialData = async () => {
      setError('')

      try {
        const data = await fetchDataBundle()
        if (cancelled) return

        syncLoadedData(data)
      } catch (err: unknown) {
        if (cancelled) return
        setError(err instanceof Error ? err.message : 'Failed to load transactions')
        console.error(err)
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    void loadInitialData()

    return () => {
      cancelled = true
    }
  }, [fetchDataBundle, syncLoadedData])

  useEffect(() => {
    const unsubscribe = dashboardEmitter.on('transaction-changed', () => {
      void refreshData()
    })

    return () => unsubscribe()
  }, [refreshData])

  const resetForm = useCallback(() => {
    setEditingId(null)
    setAmount('')
    setCategoryId('')
    setNote('')
    setDate('')
  }, [])

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    const amountValue = Number(amount)
    const noteValue = normalizeNote(note)

    if (!Number.isFinite(amountValue) || amountValue <= 0) {
      toast.error('Amount harus lebih dari 0')
      return
    }

    if (!categoryId) {
      toast.error('Category wajib dipilih')
      return
    }

    if (!date) {
      toast.error('Date wajib diisi')
      return
    }

    setIsSubmitting(true)
    setError('')

    try {
      const payload: TransactionPayload = {
        amount: amountValue,
        categoryId,
        date,
        note: noteValue,
      }

      if (editingId) {
        await updateTransaction(editingId, payload)

        const selectedCategory = categories.find((cat) => cat.id === categoryId)

        setTransactions((current) =>
          current.map((trx) =>
            trx.id === editingId
              ? {
                  ...trx,
                  amount: amountValue,
                  categoryId,
                  date,
                  note: noteValue ?? null,
                  type: selectedCategory?.type ?? trx.type,
                  category: selectedCategory ?? trx.category,
                }
              : trx
          )
        )
      } else {
        const result = (await createTransaction(payload)) as { data: CreatedTransaction }
        const selectedCategory = categories.find((cat) => cat.id === result.data.categoryId)

        if (selectedCategory) {
          setTransactions((current) => [
            {
              ...result.data,
              note: result.data.note ?? null,
              category: selectedCategory,
            },
            ...current,
          ])
        } else {
          await refreshData()
        }
      }

      resetForm()

      toast.success(editingId ? 'Transaksi berhasil diperbarui' : 'Transaksi berhasil ditambahkan')

      dashboardEmitter.emit('transaction-changed')
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : 'Gagal menyimpan transaksi')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleDelete = async (id: string) => {
    setError('')

    try {
      await deleteTransaction(id)

      if (editingId === id) {
        resetForm()
      }

      setTransactions((current) => current.filter((trx) => trx.id !== id))

      toast.success('Transaksi berhasil dihapus')

      dashboardEmitter.emit('transaction-changed')
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : 'Gagal menghapus transaksi')
    }
  }

  const handleEdit = (trx: Transaction) => {
    setEditingId(trx.id)
    setAmount(String(trx.amount))
    setCategoryId(trx.categoryId)
    setNote(trx.note ?? '')
    setDate(trx.date.split('T')[0] ?? '')
  }

  return {
    userName,
    userEmail,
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
  }
}