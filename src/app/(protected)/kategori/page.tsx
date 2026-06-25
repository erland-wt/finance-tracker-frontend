'use client'

import { useMemo, useState, useEffect } from 'react'
import Button from '@/components/ui/atoms/Button'
import { FormField, Dropdown } from '@/components/ui/molecules'
import { createCategory, getCategories, updateCategory, deleteCategory } from '@/services/api'
import { AppSidebar } from '@/components/ui/organisms'
import CategoryTable from '@/components/ui/organisms/CategoryTable'

type CategoryType = 'EXPENSE' | 'INCOME'
type Option = { value: string; label: string }

type Category = {
  id: string
  name: string
  type: string
}

export default function KategoriPage() {
  const [categories, setCategories] = useState<Category[]>([])
  const [loadingData, setLoadingData] = useState(true)

  const [editingId, setEditingId] = useState<string | null>(null)
  const [name, setName] = useState('')
  const [type, setType] = useState<CategoryType | ''>('')
  
  const [loadingForm, setLoadingForm] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const [userName, setUserName] = useState('User')
  const [userEmail, setUserEmail] = useState('')
  const [userAvatar, setUserAvatar] = useState('')

  const typeOptions: Option[] = useMemo(
    () => [
      { value: 'EXPENSE', label: 'EXPENSE' },
      { value: 'INCOME', label: 'INCOME' },
    ],
    []
  )

  const refreshCategories = async () => {
    try {
      const response = await getCategories()
      setCategories(response.data || [])
    } catch (err) {
      console.error('Gagal me-refresh data kategori', err)
    }
  }

  useEffect(() => {
    const initFetch = async () => {
      try {
        const response = await getCategories()
        setCategories(response.data || [])
      } catch (err) {
        console.error('Gagal mengambil data kategori', err)
      } finally {
        setLoadingData(false)
      }
    }

    initFetch()
  }, [])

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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setSuccess('')

    if (!name.trim()) {
      setError('Nama kategori wajib diisi')
      return
    }
    if (!type) {
      setError('Tipe kategori wajib dipilih')
      return
    }

    setLoadingForm(true)
    try {
      if (editingId) {
        await updateCategory(editingId, { name: name.trim() })
        setSuccess('Kategori berhasil diperbarui')
        setEditingId(null)
      } else {
        await createCategory({ name: name.trim(), type })
        setSuccess('Kategori berhasil ditambahkan')
      }
      
      setName('')
      setType('')
      await refreshCategories()
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Gagal memproses kategori')
    } finally {
      setLoadingForm(false)
    }
  }

  const handleEditClick = (category: Category) => {
    setEditingId(category.id)
    setName(category.name)
    setType(category.type as CategoryType)
    setError('')
    setSuccess('')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleDeleteClick = async (id: string) => {
    try {
      await deleteCategory(id)
      await refreshCategories()
      
      if (editingId === id) {
        setEditingId(null)
        setName('')
        setType('')
      }
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (err) {
      alert('Gagal menghapus kategori. Pastikan tidak ada transaksi yang terhubung.')
    }
  }

  const cancelEdit = () => {
    setEditingId(null)
    setName('')
    setType('')
    setError('')
    setSuccess('')
  }

  return (
    <div className="flex min-h-screen bg-[#FEFAE0]">
      <AppSidebar 
        userName={userName}
        userEmail={userEmail}
        userAvatar={userAvatar}
      />

      <div className="flex-1 space-y-8 overflow-auto p-6 pb-28 md:p-10">
        <h1 className="text-2xl font-bold text-[#A9B388]">Kategori</h1>

        {/* --- FORM SECTION --- */}
        <form onSubmit={handleSubmit} className="max-w-xl rounded bg-[#A9B388] p-6 shadow space-y-4">
          <h2 className="text-lg font-semibold text-[#FEFAE0]">
            {editingId ? 'Edit Kategori' : 'Tambah Kategori'}
          </h2>

          {error && <p className="rounded bg-red-100 p-3 text-red-600">{error}</p>}
          {success && <p className="rounded bg-green-100 p-3 text-green-700">{success}</p>}

          <FormField
            label="Nama Kategori"
            name="categoryName"
            placeholder="Contoh: Makan, Gaji, Transport"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="w-full"
            labelClassName="!text-[#FEFAE0] font-medium text-sm"
          />

          <div>
            <p className="mb-2 text-sm font-medium text-[#FEFAE0]">Tipe Kategori *</p>
            {editingId ? (
              <div className="w-full rounded border border-gray-300 bg-[#FEFAE0] px-3 py-2 text-gray-500 cursor-not-allowed">
                {type}
              </div>
            ) : (
              <Dropdown
                options={typeOptions}
                value={type || null}
                onChange={(value) => setType((value as CategoryType) || '')}
                placeholder="Pilih tipe kategori"
              />
            )}
          </div>

          <div className="flex gap-2 pt-2">
            <Button type="submit" variant="secondary" className="flex-1 bg-green-600 !text-[#FEFAE0] hover:bg-green-700 rounded" isLoading={loadingForm} disabled={loadingForm}>
              {editingId ? 'Simpan Perubahan' : 'Tambah Kategori'}
            </Button>
            
            {editingId && (
              <Button type="button" onClick={cancelEdit} variant="danger" className="flex-1" disabled={loadingForm}>
                Batal Edit
              </Button>
            )}
          </div>
        </form>

        {/* --- TABLE SECTION --- */}
        <div className="max-w-4xl">
          <h2 className="mb-4 text-xl font-bold text-[#A9B388]">Daftar Kategori</h2>
          <CategoryTable
            categories={categories}
            loading={loadingData}
            onEdit={handleEditClick}
            onDelete={handleDeleteClick}
          />
        </div>
      </div>
    </div>
  )
}