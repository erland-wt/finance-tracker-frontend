'use client'

import { useState } from 'react'
import Button from '@/components/ui/atoms/Button'
import { ConfirmDialog }  from '@/components/ui/molecules/ConfirmDialog'
import type { Transaction } from '@/hooks/useTransactionsPage'

type TransactionTableProps = {
  transactions: Transaction[]
  loading?: boolean
  emptyText?: string
  className?: string
  formatRupiah?: (value: number) => string
  onEdit: (trx: Transaction) => void
  onDelete: (id: string) => void
}

export default function TransactionTable({
  transactions,
  loading = false,
  emptyText = 'Belum ada transaksi.',
  className = '',
  formatRupiah = (num: number) => new Intl.NumberFormat('id-ID').format(num),
  onEdit,
  onDelete,
}: TransactionTableProps) {
  const [deleteTarget, setDeleteTarget] = useState<Transaction | null>(null)

  const openDeleteDialog = (trx: Transaction) => {
    setDeleteTarget(trx)
  }

  const closeDeleteDialog = () => {
    setDeleteTarget(null)
  }

  const confirmDelete = () => {
    if (!deleteTarget) return
    onDelete(deleteTarget.id)
    setDeleteTarget(null)
  }

  return (
    <div className={className}>
      <div className="overflow-x-auto">
        {loading ? (
          <div className="rounded border border-gray-300 bg-white p-4 text-sm text-gray-500">
            Memuat daftar transaksi...
          </div>
        ) : transactions.length === 0 ? (
          <p className="text-sm text-gray-500">{emptyText}</p>
        ) : (
          <table className="min-w-full border-collapse border border-gray-400 bg-white">
            <thead>
              <tr className="bg-white">
                <th className="border-2 border-gray-600 px-4 py-3 text-center font-semibold text-gray-700">No.</th>
                <th className="border-2 border-gray-600 px-4 py-3 text-center font-semibold text-gray-700">Tanggal</th>
                <th className="border-2 border-gray-600 px-4 py-3 text-center font-semibold text-gray-700">Kategori</th>
                <th className="border-2 border-gray-600 px-4 py-3 text-center font-semibold text-gray-700">Nominal</th>
                <th className="border-2 border-gray-600 px-4 py-3 text-center font-semibold text-gray-700">Tipe</th>
                <th className="border-2 border-gray-600 px-4 py-3 text-center font-semibold text-gray-700">Catatan</th>
                <th className="border-2 border-gray-600 px-4 py-3 text-center font-semibold text-gray-700">Aksi</th>
              </tr>
            </thead>

            <tbody>
              {transactions.map((trx, idx) => {
                const rowBg = idx % 2 === 0 ? 'bg-[#BAC399]' : 'bg-white'

                return (
                  <tr key={trx.id} className={rowBg}>
                    <td className="border-2 border-gray-600 px-4 py-3 text-center text-sm font-medium text-gray-800">
                      {idx + 1}
                    </td>

                    <td className="border-2 border-gray-600 px-4 py-3 text-center text-sm text-gray-700">
                      {new Date(trx.date).toLocaleDateString('id-ID')}
                    </td>

                    <td className="border-2 border-gray-600 px-4 py-3 text-center text-sm font-medium text-gray-800">
                      {trx.category?.name ?? '-'}
                    </td>

                    <td className="border-2 border-gray-600 px-4 py-3 text-center text-sm font-semibold">
                      <span className={trx.type === 'INCOME' ? 'text-green-700' : 'text-red-700'}>
                        {trx.type === 'INCOME' ? '+' : '-'}Rp {formatRupiah(trx.amount)}
                      </span>
                    </td>

                    <td className="border-2 border-gray-600 px-4 py-3 text-center text-sm">
                      <span className={`font-semibold ${trx.type === 'INCOME' ? 'text-green-600' : 'text-red-600'}`}>
                        {trx.type}
                      </span>
                    </td>

                    <td className="border-2 border-gray-600 px-4 py-3 text-center text-sm text-gray-700">
                      {trx.note ?? '-'}
                    </td>

                    <td className="border-2 border-gray-600 px-4 py-3 text-center text-sm">
                      <div className="flex items-center justify-center gap-2">
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => onEdit(trx)}
                          className="rounded-sm border border-green-600 bg-green-600 text-white hover:bg-green-700"
                        >
                          Edit
                        </Button>

                        <Button
                          type="button"
                          variant="danger"
                          size="sm"
                          onClick={() => openDeleteDialog(trx)}
                          className="rounded-sm border border-red-500 bg-red-500 text-white hover:bg-red-600"
                        >
                          Hapus
                        </Button>
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        )}
      </div>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Hapus transaksi?"
        description={
          deleteTarget
            ? `Transaksi pada tanggal ${new Date(deleteTarget.date).toLocaleDateString('id-ID')} akan dihapus permanen. Tindakan ini tidak bisa dibatalkan.`
            : 'Transaksi ini akan dihapus permanen. Tindakan ini tidak bisa dibatalkan.'
        }
        confirmText="Hapus"
        cancelText="Batal"
        onCancel={closeDeleteDialog}
        onConfirm={confirmDelete}
      />
    </div>
  )
}