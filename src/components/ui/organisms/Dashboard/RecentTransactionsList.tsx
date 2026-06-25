'use client'

import * as XLSX from 'xlsx'
import toast from 'react-hot-toast'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Button from '@/components/ui/atoms/Button'
import { ConfirmDialog, Dropdown } from '@/components/ui/molecules'

type Category = {
  id: string
  name: string
  type: string
}

type Transaction = {
  id: string
  amount: number
  type: string
  note?: string | null
  date: string
  categoryId: string
  category: Category
}

type MonthOption = {
  value: string
  label: string
}

type RecentTransactionsListProps = {
  transactions: Transaction[]
  selectedMonth: string
  onMonthChange: (value: string) => void
  monthOptions: MonthOption[]
  currentPage: number
  totalPages: number
  onPageChange: (page: number) => void
  formatRupiah?: (value: number) => string
  emptyText?: string
  className?: string
  onEdit?: (trx: Transaction) => void
  onDelete: (id: string) => void
}

export default function RecentTransactionsList({
  transactions,
  selectedMonth,
  onMonthChange,
  monthOptions,
  currentPage,
  totalPages,
  onPageChange,
  formatRupiah = (num: number) => new Intl.NumberFormat('id-ID').format(num),
  emptyText = 'Belum ada transaksi.',
  className = '',
  onEdit,
  onDelete,
}: RecentTransactionsListProps) {
  const router = useRouter()
  const [deleteTarget, setDeleteTarget] = useState<Transaction | null>(null)
  const pageNumbers = Array.from({ length: totalPages }, (_, i) => i + 1)

  const handleEdit = (trx: Transaction) => {
    if (onEdit) {
      onEdit(trx)
      return
    }

    const params = new URLSearchParams({
      id: trx.id,
      amount: String(trx.amount),
      categoryId: trx.categoryId,
      date: trx.date.slice(0, 10),
      note: trx.note ?? '',
    })

    router.push(`/transactions?${params.toString()}`)
  }

  const confirmDelete = () => {
    if (!deleteTarget) return
    onDelete(deleteTarget.id)
    setDeleteTarget(null)
  }

  const handleExportExcel = () => {
    if (transactions.length === 0) {
      toast.error('Tidak ada data transaksi untuk diekspor.')
      return
    }

    // Format data transaksi agar rapi saat masuk ke Excel
    const dataToExport = transactions.map((trx, index) => ({
      'No.': index + 1,
      'Tanggal': new Date(trx.date).toLocaleDateString('id-ID'),
      'Kategori': trx.category?.name ?? 'Tanpa Kategori',
      'Nominal (Rp)': trx.amount,
      'Tipe': trx.type === 'INCOME' ? 'Pemasukan' : 'Pengeluaran',
      'Catatan': trx.note ?? '-'
    }))

    // Buat Worksheet dan Workbook baru
    const worksheet = XLSX.utils.json_to_sheet(dataToExport)
    const workbook = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Data Transaksi')

    // Download file Excel
    const fileName = `Laporan_Transaksi_${selectedMonth !== 'all' ? selectedMonth : 'Semua'}.xlsx`
    XLSX.writeFile(workbook, fileName)

    toast.success('Berhasil mengunduh data Excel!')
  }

  return (
    <div className={className}>
      <div className="mb-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="w-full md:w-64">
          <Dropdown
            options={monthOptions}
            value={selectedMonth}
            onChange={(value) => onMonthChange(value ?? 'all')}
            placeholder="Filter bulan"
            className="w-full border-[#9AA17A] bg-white text-gray-700 hover:bg-gray-100"
          />
        </div>

        <div className="flex flex-row justify-around items-center gap-3 md:ml-4">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={handleExportExcel}
            className="rounded-md border-0 bg-[#3B82F6] px-4 py-2 font-semibold text-white hover:bg-[#2563EB]"
          >
            Export Excel
          </Button>

          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => router.push('/kategori')}
            className="text-md rounded-md border-0 bg-[#FFC107] px-4 py-2 font-semibold text-white hover:bg-[#e0a800]"
          >
            Buat Kategori Baru
          </Button>

          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => router.push('/transactions')}
            className="text-md rounded-md border-0 bg-[#5AA15D] px-4 py-2 font-semibold text-white hover:bg-[#4f9652]"
          >
            Buat Transaksi Baru
          </Button>
        </div>
      </div>

      {transactions.length === 0 ? (
        <p className="text-sm text-gray-500">{emptyText}</p>
      ) : (
        <>
          <div className="overflow-x-auto">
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
                            onClick={() => handleEdit(trx)}
                            className="rounded-sm border border-green-600 bg-green-600 text-white hover:bg-green-700"
                          >
                            Edit
                          </Button>

                          <Button
                            type="button"
                            variant="danger"
                            size="sm"
                            onClick={() => setDeleteTarget(trx)}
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
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-end gap-2">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => onPageChange(Math.max(1, currentPage - 1))}
              disabled={currentPage === 1}
            >
              Sebelumnya
            </Button>

            {pageNumbers.map((page) => (
              <Button
                key={page}
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => onPageChange(page)}
                className={
                  page === currentPage
                    ? 'border-[#9AA17A] bg-[#9AA17A] text-white hover:bg-[#9AA17A]/90'
                    : 'bg-white text-gray-700 hover:bg-gray-100'
                }
              >
                {page}
              </Button>
            ))}

            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
              disabled={currentPage === totalPages}
            >
              Berikutnya
            </Button>
          </div>
        </>
      )}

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
        onCancel={() => setDeleteTarget(null)}
        onConfirm={confirmDelete}
      />
    </div>
  )
}