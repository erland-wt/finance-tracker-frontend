'use client'

import { useState } from 'react'
import Button from '@/components/ui/atoms/Button'
import { ConfirmDialog } from '@/components/ui/molecules/ConfirmDialog'

type Category = {
  id: string
  name: string
  type: string
}

type CategoryTableProps = {
  categories: Category[]
  loading?: boolean
  emptyText?: string
  className?: string
  onEdit: (category: Category) => void
  onDelete: (id: string) => void
}

export default function CategoryTable({
  categories,
  loading = false,
  emptyText = 'Belum ada kategori.',
  className = '',
  onEdit,
  onDelete,
}: CategoryTableProps) {
  const [deleteTarget, setDeleteTarget] = useState<Category | null>(null)

  const openDeleteDialog = (category: Category) => {
    setDeleteTarget(category)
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
            Memuat daftar kategori...
          </div>
        ) : categories.length === 0 ? (
          <p className="text-sm text-gray-500">{emptyText}</p>
        ) : (
          <table className="min-w-full border-collapse border border-gray-400 bg-white">
            <thead>
              <tr className="bg-white">
                <th className="border-2 border-gray-600 px-4 py-3 text-center font-semibold text-gray-700">No.</th>
                <th className="border-2 border-gray-600 px-4 py-3 text-center font-semibold text-gray-700">Nama Kategori</th>
                <th className="border-2 border-gray-600 px-4 py-3 text-center font-semibold text-gray-700">Tipe</th>
                <th className="border-2 border-gray-600 px-4 py-3 text-center font-semibold text-gray-700">Aksi</th>
              </tr>
            </thead>

            <tbody>
              {categories.map((cat, idx) => {
                const rowBg = idx % 2 === 0 ? 'bg-[#BAC399]' : 'bg-white'

                return (
                  <tr key={cat.id} className={rowBg}>
                    <td className="border-2 border-gray-600 px-4 py-3 text-center text-sm font-medium text-gray-800">
                      {idx + 1}
                    </td>

                    <td className="border-2 border-gray-600 px-4 py-3 text-center text-sm font-medium text-gray-800">
                      {cat.name}
                    </td>

                    <td className="border-2 border-gray-600 px-4 py-3 text-center text-sm">
                      <span className={`font-semibold ${cat.type === 'INCOME' ? 'text-green-600' : 'text-red-600'}`}>
                        {cat.type}
                      </span>
                    </td>

                    <td className="border-2 border-gray-600 px-4 py-3 text-center text-sm">
                      <div className="flex items-center justify-center gap-2">
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => onEdit(cat)}
                          className="rounded-sm border border-green-600 bg-green-600 text-white hover:bg-green-700"
                        >
                          Edit
                        </Button>

                        <Button
                          type="button"
                          variant="danger"
                          size="sm"
                          onClick={() => openDeleteDialog(cat)}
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
        title="Hapus kategori?"
        description={
          deleteTarget
            ? `Kategori "${deleteTarget.name}" akan dihapus permanen. Tindakan ini tidak bisa dibatalkan.`
            : 'Kategori ini akan dihapus permanen. Tindakan ini tidak bisa dibatalkan.'
        }
        confirmText="Hapus"
        cancelText="Batal"
        onCancel={closeDeleteDialog}
        onConfirm={confirmDelete}
      />
    </div>
  )
}