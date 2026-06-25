'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { loginApi } from '@/services/api'
import Sidebar from '@/components/ui/organisms/Sidebar'
import Button from '@/components/ui/atoms/Button'
import Checkbox from '@/components/ui/atoms/Checkbox'
import Loader from '@/components/ui/atoms/Loader'
import { FormField } from '@/components/ui/molecules'
import toast from 'react-hot-toast'

export default function LoginPage() {
  const router = useRouter()

  const [remember, setRemember] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({})
  const [serverError, setServerError] = useState('')

  useEffect(() => {
    const timer = setTimeout(() => {
      if (typeof window !== 'undefined') {
        const isRemembered = localStorage.getItem('rememberMe') === 'true'
        setRemember(isRemembered)
        if (isRemembered) {
          setEmail(localStorage.getItem('rememberedEmail') || '')
        }
      }
    }, 0)

    return () => clearTimeout(timer)
  }, [])

  const validateForm = () => {
    if (!email) {
      return { email: 'Email harus diisi' }
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return { email: 'Format email tidak valid' }
    }

    if (!password) {
      return { password: 'Password harus diisi' }
    } else if (password.length < 6) {
      return { password: 'Password minimal 6 karakter' }
    }

    return {}
  }

  const handleLogin = async (e: React.FormEvent) => {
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
      const res = await loginApi({ email, password, remember })

      localStorage.setItem('token', res.data.token)
      localStorage.setItem('userName', res.data.user.name)
      localStorage.setItem('userEmail', res.data.user.email) 

      if (remember) {
        localStorage.setItem('rememberMe', 'true')
        localStorage.setItem('rememberedEmail', email)
      } else {
        localStorage.removeItem('rememberMe')
        localStorage.removeItem('rememberedEmail')
      }

      toast.success(`Selamat datang kembali, ${res.data.user.name}!`)

      router.push('/dashboard')
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : 'Login gagal, coba lagi')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-[#FEFAE0]">
      <Sidebar ctaLabel="Buat Akun" ctaHref="/register"/>
      
      <div className="flex flex-col flex-1 items-center justify-center p-6 pb-28 md:p-10">
        
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-8 tracking-wide text-[#A9B388] text-center">
          Selamat Datang Kembali
        </h1>

        <form onSubmit={handleLogin} className="w-full max-w-lg bg-[#BAC399] p-6 md:p-10 rounded-2xl shadow-lg space-y-6">
          {serverError && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg text-sm">
              {serverError}
            </div>
          )}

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

          <div className="flex justify-end pt-4">
            <Button
              type="submit"
              variant="primary"
              size="md"
              disabled={loading}
              isLoading={loading}
              className="w-full md:w-auto min-w-35 rounded-lg shadow-md"
            >
              {loading ? <Loader size={16} /> : 'Lanjutkan'}
            </Button>
          </div>
        </form>

        <div className="w-full max-w-lg flex flex-col sm:flex-row items-center justify-between mt-6 gap-4 px-2">
          <Checkbox
            checked={remember}
            onChange={setRemember}
            label="Ingat info login"
            name="rememberMe"
            className="text-[#9AA17A] font-medium text-sm"
          />

          <p className="text-[#9AA17A] font-medium text-sm text-center sm:text-left">
            Belum punya akun?{' '}
            <Button
              type="button"
              onClick={() => router.push('/register')}
              size="sm"
              className="text-[#D4A373] font-bold hover:underline ml-1 p-0 bg-transparent"
            >
              Buat Akun
            </Button>
          </p>
        </div>

        {loading && <Loader size={32} className="mt-6 text-[#A9B388]" />}
      </div>
    </div>
  )
}