'use client'

import { useState, useCallback, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { AppSidebar } from '@/components/ui/organisms'
import Avatar from '@/components/ui/atoms/Avatar'
import Button from '@/components/ui/atoms/Button'
import { getDashboard, updateProfile } from '@/services/api'
import FormField from '@/components/ui/molecules/FormField/FormField'

export default function ProfilePage() {
    const router = useRouter()
    
    const [userName, setUserName] = useState('User')
    const [userEmail, setUserEmail] = useState('')
    const [userAvatar, setUserAvatar] = useState('')
    const [totalIncome, setTotalIncome] = useState(0)
    const [totalExpense, setTotalExpense] = useState(0)
    const [loading, setLoading] = useState(true)
    const [showLogoutPopup, setShowLogoutPopup] = useState(false)

    const [showEditPopup, setShowEditPopup] = useState(false)
    const [editName, setEditName] = useState('')
    const [editEmail, setEditEmail] = useState('')
    const [editFile, setEditFile] = useState<File | null>(null)
    const [isUpdating, setIsUpdating] = useState(false)
    const [updateError, setUpdateError] = useState('')

    const formatRupiah = (num: number) => {
        return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0,
        }).format(num)
    }

    const fetchProfileData = useCallback(async () => {
        try {
        const response = await getDashboard()

        if (typeof window !== 'undefined') {
            setUserName(localStorage.getItem('userName') || 'User')
            setUserEmail(localStorage.getItem('userEmail') || '')
            setUserAvatar(localStorage.getItem('userAvatar') || '')
        }

        if (response.data) {
            setTotalIncome(response.data.totalIncome)
            setTotalExpense(response.data.totalExpense)
        }
        } catch (error) {
        console.error('Gagal mengambil data profil', error)
        } finally {
        setLoading(false)
        }
    }, [])

    useEffect(() => {
        const timer = setTimeout(() => {
            fetchProfileData()
        }, 0)

        return () => clearTimeout(timer)
    }, [fetchProfileData])

    const handleEditSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setUpdateError('')
        setIsUpdating(true)

        try {
            const formData = new FormData()
            formData.append('name', editName)
            formData.append('email', editEmail)
            if (editFile) {
                formData.append('avatar', editFile)
            }
            const result = await updateProfile(formData)
            
            await updateProfile(formData)

            localStorage.setItem('userName', editName)
            localStorage.setItem('userEmail', editEmail)
            setUserName(editName)
            setUserEmail(editEmail)

            if (result.data && result.data.avatarURL) {
                localStorage.setItem('userAvatar', result.data.avatarURL)
                setUserAvatar(result.data.avatarURL)
            }

            setUserName(editName)
            setUserEmail(editEmail)
            
            setShowEditPopup(false)
            fetchProfileData() 
        } catch (err: unknown) {
            setUpdateError(err instanceof Error ? err.message : 'Gagal memperbarui profil')
        } finally {
            setIsUpdating(false)
        }
        }

    const handleLogout = () => {
        localStorage.removeItem('token')
        localStorage.removeItem('rememberMe')
        localStorage.removeItem('rememberedEmail')
        localStorage.removeItem('userName')
        localStorage.removeItem('userEmail')
        setShowLogoutPopup(false)
        router.push('/login')
    }

    const openEditProfile = () => {
        setEditName(userName)
        setEditEmail(userEmail)
        setEditFile(null)
        setUpdateError('')
        setShowEditPopup(true)
    }

    return (
        <div className="flex min-h-screen bg-[#FEFAE0]">
            <AppSidebar userName={userName} userEmail={userEmail} userAvatar={userAvatar} />

            <div className="flex-1 space-y-8 overflow-auto p-6 pb-28 md:p-10">
                <h1 className="text-2xl font-bold text-[#A9B388]">Profil Pengguna</h1>

                <div className="max-w-2xl overflow-hidden rounded-xl bg-white shadow">
                <div className="flex flex-col items-center bg-[#BAC399] p-8 text-center">
                    <div className="mb-4 rounded-full bg-white p-2 shadow-sm">
                    <Avatar size={80} alt={userName} src={userAvatar} suppressHydrationWarning />
                    </div>
                    <h2 className="text-xl font-bold text-gray-800">{userName}</h2>
                    <p className="te    xt-gray-600">{userEmail}</p>
                </div>

                <div className="p-8">
                    <h3 className="mb-6 text-lg font-semibold text-gray-700 border-b pb-2">Ringkasan Keuangan</h3>
                    
                    {loading ? (
                    <p className="text-sm text-gray-500">Memuat data keuangan...</p>
                    ) : (
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                        <div className="rounded-lg border border-gray-200 bg-green-50 p-5">
                        <p className="mb-1 text-sm font-medium text-green-600">Total Pemasukan</p>
                        <p className="text-2xl font-bold text-green-700">{formatRupiah(totalIncome)}</p>
                        </div>
                        
                        <div className="rounded-lg border border-gray-200 bg-red-50 p-5">
                        <p className="mb-1 text-sm font-medium text-red-600">Total Pengeluaran</p>
                        <p className="text-2xl font-bold text-red-700">{formatRupiah(totalExpense)}</p>
                        </div>
                    </div>
                    )}

                    {/* Tombol Edit & Logout */}
                    <div className="mt-10 pt-6 border-t gap-4 border-gray-100 flex justify-end">
                        <Button
                            type="button"
                            onClick={openEditProfile}
                            variant="secondary"
                            className="rounded px-6 text-xs md:text-sm"
                        >
                            Edit Profil
                        </Button>
                        <Button
                            type="button"
                            onClick={() => setShowLogoutPopup(true)}
                            variant="danger"
                            className="bg-red-500 hover:bg-red-600 text-white rounded px-6 text-xs md:text-sm"
                        >
                            Keluar
                        </Button>
                    </div>
                </div>
                </div>
            </div>

            {/* Modal Edit Profile */}
            {showEditPopup && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
                <div className="mx-4 w-full max-w-md rounded-lg bg-white p-8 shadow-lg">
                    <h2 className="mb-4 text-xl font-bold text-[#A9B388]">Edit Profil</h2>
                    
                    {updateError && <p className="mb-4 rounded bg-red-100 p-3 text-sm text-red-600">{updateError}</p>}

                    <form onSubmit={handleEditSubmit} className="space-y-4">
                    <FormField
                        label="Nama Pengguna"
                        name="name"
                        value={editName}
                        onChange={(e) => setEditName(e.target.value)}
                        required
                        labelClassName="!text-[#A9B388] font-medium text-sm"
                    />
                    <FormField
                        label="Email"
                        type="email"
                        name="email"
                        value={editEmail}
                        onChange={(e) => setEditEmail(e.target.value)}
                        required
                        labelClassName="!text-[#A9B388] font-medium text-sm"
                    />
                    
                    <div>
                        <label className="mb-2 block text-sm font-medium text-gray-700">Foto Profil</label>
                        <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => setEditFile(e.target.files ? e.target.files[0] : null)}
                        className="block w-full text-sm text-gray-500 file:mr-4 file:rounded file:border-0 file:bg-[#BAC399] file:px-4 file:py-2 file:text-sm file:font-semibold file:text-white hover:file:bg-[#A9B388]"
                        />
                    </div>

                    <div className="mt-8 flex justify-end gap-3 pt-4 border-t border-gray-100">
                        <Button
                        type="button"
                        onClick={() => setShowEditPopup(false)}
                        disabled={isUpdating}
                        className="bg-red-500 text-white hover:bg-red-600 rounded"
                        >
                        Batal
                        </Button>
                        <Button
                        type="submit"
                        className="rounded bg-green-500 text-white hover:bg-green-600"
                        isLoading={isUpdating}
                        disabled={isUpdating}
                        >
                        Simpan
                        </Button>
                    </div>
                    </form>
                </div>
                </div>
            )}

            {/* Modal Popup Logout */}
            {showLogoutPopup && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
                <div className="mx-4 max-w-md rounded-lg bg-white p-10 shadow-lg">
                    <p className="mb-10 text-gray-600">Apakah Anda yakin ingin keluar dari aplikasi?</p>

                    <div className="flex justify-between max-w-sm gap-3">
                    <Button
                        type="button"
                        variant="secondary"
                        className="rounded"
                        size="sm"
                        onClick={() => setShowLogoutPopup(false)}
                    >
                        Batal
                    </Button>
                    <Button
                        type="button"
                        variant="primary"
                        size="sm"
                        onClick={handleLogout}
                        className="bg-red-500 hover:bg-red-600 text-white rounded"
                    >
                        Ya, Keluar
                    </Button>
                    </div>
                </div>
                </div>
            )}
        </div>
    )
}