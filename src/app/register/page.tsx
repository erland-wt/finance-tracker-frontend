'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { registerApi } from '@/services/api'
import Sidebar from '@/components/ui/organisms/Sidebar'
import Button from '@/components/ui/atoms/Button'
import Loader from '@/components/ui/atoms/Loader'
import { FormField } from '@/components/ui/molecules'
import toast from 'react-hot-toast'

export default function RegisterPage() {
  const router = useRouter()

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState<{
    name?: string
    email?: string
    password?: string
    confirmPassword?: string
  }>({})
  const [serverError, setServerError] = useState('')

  const validateForm = () => {
    const newErrors: typeof errors = {}

    if (!name.trim()) {
      newErrors.name = 'Nama lengkap harus diisi'
    }

    if (!email.trim()) {
      newErrors.email = 'Email harus diisi'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = 'Format email tidak valid'
    }

    if (!password) {
      newErrors.password = 'Password harus diisi'
    } else if (password.length < 6) {
      newErrors.password = 'Password minimal 6 karakter'
    }

    if (!confirmPassword) {
      newErrors.confirmPassword = 'Konfirmasi password harus diisi'
    } else if (confirmPassword !== password) {
      newErrors.confirmPassword = 'Konfirmasi password tidak cocok'
    }

    return newErrors
  }

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault()

    const formErrors = validateForm()
    if (Object.keys(formErrors).length > 0) {
      setErrors(formErrors)
      return
    }

    setLoading(true)
    setServerError('')
    setErrors({})

    try {
      await registerApi({
        name: name.trim(),
        email: email.trim(),
        password,
      })
      
      toast.success('Registrasi berhasil! Silakan masuk ke akun Anda.')

      router.push('/login')
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : 'Register gagal, coba lagi')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-[#FEFAE0]">
      <Sidebar ctaLabel="Masuk ke akun Anda" ctaHref="/login"/>

      <div className="flex flex-col flex-1 items-center justify-center p-6 pb-28 md:p-10">
        
        {/* Teks dibatasi lebarnya agar tidak terlalu panjang di Desktop, dan ukurannya responsif */}
        <h1 className="text-2xl md:text-3xl lg:text-4xl mb-8 text-[#A9B388] text-center max-w-2xl leading-snug">
          Mulai perjalanan finansialmu dengan <span className="text-[#9AA17A] font-extrabold block sm:inline mt-1 sm:mt-0">Personal Finance Tracker</span>
        </h1>

        <form
          onSubmit={handleRegister}
          className="w-full max-w-lg bg-[#BAC399] p-6 md:p-10 rounded-2xl shadow-lg space-y-5"
        >
          {serverError && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg text-sm">
              {serverError}
            </div>
          )}

          <FormField
            label="Nama Lengkap"
            name="name"
            type="text"
            placeholder="Masukkan nama lengkap Anda"
            value={name}
            onChange={(e) => {
              setName(e.target.value)
              setErrors({ ...errors, name: '' })
            }}
            error={errors.name}
          />

          <FormField
            label="Email"
            name="email"
            type="email"
            placeholder="Masukkan email Anda"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value)
              setErrors({ ...errors, email: '' })
            }}
            error={errors.email}
          />

          <FormField
            label="Password"
            name="password"
            type="password"
            placeholder="Masukkan password Anda"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value)
              setErrors({ ...errors, password: '' })
            }}
            error={errors.password}
          />

          <FormField
            label="Konfirmasi Password"
            name="confirmPassword"
            type="password"
            placeholder="Ulangi password Anda"
            value={confirmPassword}
            onChange={(e) => {
              setConfirmPassword(e.target.value)
              setErrors({ ...errors, confirmPassword: '' })
            }}
            error={errors.confirmPassword}
          />

          <div className="flex justify-end pt-4">
            <Button
              type="submit"
              variant="primary"
              size="md"
              disabled={loading}
              isLoading={loading}
              className="w-full md:w-auto min-w-35 rounded-lg shadow-md"
            >
              {loading ? <Loader size={16} /> : 'Daftar'}
            </Button>
          </div>
        </form>

        <div className="w-full max-w-lg flex items-center justify-center sm:justify-start mt-6 px-2">
          <p className="text-[#9AA17A] font-medium text-sm">
            Sudah punya akun?{' '}
            <Button
              type="button"
              onClick={() => router.push('/login')}
              size="sm"
              className="text-[#D4A373] font-bold hover:underline ml-1 p-0 bg-transparent"
            >
              Masuk
            </Button>
          </p>
        </div>

        {loading && <Loader size={32} className="mt-6 text-[#A9B388]" />}
      </div>
    </div>
  )
}