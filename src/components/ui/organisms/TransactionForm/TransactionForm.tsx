'use client'

import Button from '@/components/ui/atoms/Button'
import type { Category } from '@/hooks/useTransactionsPage'

type TransactionFormProps = {
  amount: string
  categoryId: string
  note: string
  date: string
  editingId: string | null
  categories: Category[]
  loadingCategories?: boolean
  isSubmitting?: boolean
  onSubmit: (e: React.FormEvent<HTMLFormElement>) => void
  onAmountChange: (value: string) => void
  onCategoryChange: (value: string) => void
  onNoteChange: (value: string) => void
  onDateChange: (value: string) => void
}

export default function TransactionForm({
  amount,
  categoryId,
  note,
  date,
  editingId,
  categories,
  loadingCategories = false,
  isSubmitting = false,
  onSubmit,
  onAmountChange,
  onCategoryChange,
  onNoteChange,
  onDateChange,
}: TransactionFormProps) {
  return (
    <form onSubmit={onSubmit} className="rounded bg-[#9AA17A] p-6 md:p-10 shadow space-y-4">
      <input
        type="number"
        placeholder="Jumlah (Rp)"
        className="w-full rounded border border-[#FEFAE0] bg-[#FEFAE0] p-4 placeholder:text-[#9AA17A]"
        value={amount}
        onChange={(e) => onAmountChange(e.target.value)}
      />

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <select
          className="w-full rounded border border-[#FEFAE0] bg-[#FEFAE0] p-4 text-[#51553f] disabled:cursor-not-allowed disabled:opacity-70"
          value={categoryId}
          onChange={(e) => onCategoryChange(e.target.value)}
          disabled={loadingCategories}
        >
          <option value="">
            {loadingCategories ? 'Loading Categories...' : 'Pilih Kategori'}
          </option>
          {categories.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {cat.name} ({cat.type})
            </option>
          ))}
        </select>

        <input
          type="date"
          className="w-full rounded border border-[#FEFAE0] bg-[#FEFAE0] p-4 text-[#51553f]"
          value={date}
          onChange={(e) => onDateChange(e.target.value)}
        />
      </div>

      <input
        type="text"
        placeholder="Catatan (optional)"
        className="w-full rounded border border-[#FEFAE0] bg-[#FEFAE0] p-4 placeholder:text-[#9AA17A]"
        value={note}
        onChange={(e) => onNoteChange(e.target.value)}
      />

      <div className="flex justify-end">
        <Button
          type="submit"
          variant="ghost"
          size="sm"
          disabled={isSubmitting}
          className="mt-10 w-full rounded bg-green-500 px-6 py-2 text-white shadow hover:bg-green-600 md:w-64"
        >
          {editingId ? 'Update Transaksi' : 'Tambah Transaksi'}
        </Button>
      </div>
    </form>
  )
}