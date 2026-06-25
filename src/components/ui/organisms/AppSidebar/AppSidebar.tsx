'use client'

import toast from 'react-hot-toast'
import { useState } from 'react'
import { useRouter, usePathname } from 'next/navigation'
import { NavIcon, type NavIconType } from '@/components/ui/atoms/Icon'
import Icon from '@/components/ui/atoms/Icon'
import Avatar from '@/components/ui/atoms/Avatar'
import Button from '@/components/ui/atoms/Button'

type NavLink = {
  href: string
  label: string
  icon: NavIconType
}

type AppSidebarProps = {
  userName?: string
  userEmail?: string
  userAvatar?: string | null
}

const navLinks: NavLink[] = [
  { href: '/dashboard', label: 'Dashboard', icon: 'dashboard' },
  { href: '/transactions', label: 'Transaksi', icon: 'transactions' },
  { href: '/kategori', label: 'Kategori', icon: 'categories' },
  { href: '/prediction', label: 'Prediksi', icon: 'prediction' },
]

export default function AppSidebar({ userName = 'User', userEmail = '', userAvatar = null }: AppSidebarProps) {
  const router = useRouter()
  const pathname = usePathname()
  const [minimized, setMinimized] = useState(false)

  const [showLogoutPopup, setShowLogoutPopup] = useState(false)

  const isActive = (href: string) => pathname === href

  const executeLogout = () => {
    localStorage.removeItem('token')    
    localStorage.removeItem('userName')
    localStorage.removeItem('userEmail')

    setShowLogoutPopup(false)
    toast.success('Berhasil keluar. Sampai jumpa!')
    router.replace('/login')
  }

  return (
    <>
      <aside
        className={`
          fixed bottom-0 left-0 z-50 flex w-full flex-row items-center justify-around bg-[#A9B388] pb-safe shadow-[0_-4px_20px_rgba(0,0,0,0.08)] transition-all duration-300
          md:sticky md:top-0 md:h-screen md:flex-col md:justify-start md:pb-0 md:shadow-lg
          ${minimized ? 'md:w-20' : 'md:w-64'}
        `}
      >
        {/* Tombol Minimize */}
        <div className="hidden p-4 md:flex md:justify-end">
          <Button
            onClick={() => setMinimized(!minimized)}
            className="rounded p-2 transition bg-transparent hover:bg-[#9AA17A]"
            title={minimized ? 'Perluas' : 'Perkecil'}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              width={24}
              height={24}
              className={`text-white hover:text-[#9AA17A] transition-transform duration-300 ${
                minimized ? 'rotate-0' : 'rotate-180'
              }`}
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </Button>
        </div>

        {/* Profil Pengguna */}
        <div className="hidden border-b border-[#9AA17A] px-4 py-6 md:block">
          <div
            onClick={() => router.push('/profile')}
            className={`flex cursor-pointer items-center gap-3 rounded-lg p-3 transition hover:bg-[#9AA17A] ${
              isActive('/profile') ? 'bg-[#9AA17A]' : ''
            }`}
          >
            <Avatar size={40} alt={userName} src={userAvatar} suppressHydrationWarning />
            {!minimized && (
              <div className="min-w-0 flex-1">
                <p className="truncate font-semibold text-[#FEFAE0]" suppressHydrationWarning>
                  {userName}
                </p>
                <p className="truncate text-xs text-[#FEFAE0]">{userEmail}</p>
              </div>
            )}
          </div>
        </div>

        {/* Navigasi Utama */}
        <nav className="flex w-full flex-row justify-around px-2 py-2 md:flex-col md:space-y-4 md:px-4 md:py-8">
          {navLinks.map((link) => (
            <button
              key={link.href}
              onClick={() => router.push(link.href)}
              className={`group flex flex-col items-center gap-1 rounded-xl px-2 py-2 transition md:flex-row md:gap-4 md:rounded-none md:px-3 md:py-4 ${
                isActive(link.href)
                  ? 'bg-[#9AA17A] text-[#FEFAE0] md:border-b-4 md:border-[#FEFAE0] md:bg-transparent'
                  : 'text-[#FEFAE0]/70 hover:bg-[#9AA17A] hover:text-[#FEFAE0]'
              }`}
            >
              <div className={`${isActive(link.href) ? 'scale-110' : 'scale-100'} transition-transform duration-200`}>
                <NavIcon name={link.icon} size={24} alt={link.label} className="size-4 md:size-5" />
              </div>
              <span
                className={`text-[10px] font-medium tracking-wide transition-all md:text-sm ${
                  minimized ? 'md:hidden' : 'md:block'
                }`}
              >
                {link.label}
              </span>
            </button>
          ))}

          {/* Navigasi Profil Khusus Mobile */}
          <button
            onClick={() => router.push('/profile')}
            className={`flex flex-col items-center gap-1 rounded-xl px-2 py-2 transition md:hidden ${
              isActive('/profile')
                ? 'bg-[#9AA17A] text-[#FEFAE0]'
                : 'text-[#FEFAE0]/70 hover:bg-[#9AA17A] hover:text-[#FEFAE0]'
            }`}
          >
            <div className={`${isActive('/profile') ? 'scale-110 border-2 border-[#FEFAE0] rounded-full' : 'scale-100'} transition-transform duration-200`}>
              <Avatar size={24} alt={userName} src={userAvatar} suppressHydrationWarning />
            </div>
            <span className="text-[10px] font-medium tracking-wide">Profil</span>
          </button>
        </nav>

        {/* Area Bawah (Logout & Social Links) */}
        <div className="hidden md:flex md:flex-colpx-4 py-3">
          <Button
            onClick={() => setShowLogoutPopup(true)}
            className="hidden md:flex w-full cursor-pointer items-center gap-4 rounded-lg bg-[#FF6F65] px-4 py-3 text-white shadow-sm transition hover:bg-[#d0443a]"
            title="Keluar"
          >
            <div className="transition-transform duration-200 group-hover:scale-110">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="size-5"
              >
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                <polyline points="16 17 21 12 16 7" />
                <line x1="21" y1="12" x2="9" y2="12" />
              </svg>
            </div>
            {!minimized && <span className="text-sm font-bold tracking-wide">Keluar</span>}
          </Button>
        </div>

        <div className="mt-auto hidden flex-col md:flex">
          {/* Social Links */}
          <div className="flex justify-center gap-4 border-t border-[#9AA17A] px-4 py-6">
            <a href="https://www.linkedin.com/in/erland-widyatamaka" target="_blank" rel="noreferrer" className="rounded p-2 transition hover:bg-[#9AA17A]" title="LinkedIn">
              <Icon name="linkedin" size={20} className="opacity-90 transition hover:opacity-100" />
            </a>
            <a href="https://www.instagram.com/erlaand" target="_blank" rel="noreferrer" className="rounded p-2 transition hover:bg-[#9AA17A]" title="Instagram">
              <Icon name="instagram" size={20} className="opacity-90 transition hover:opacity-100" />
            </a>
            <a href="https://github.com/erland-wt" target="_blank" rel="noreferrer" className="rounded p-2 transition hover:bg-[#9AA17A] " title="GitHub">
              <Icon name="github" size={20} className="opacity-90 transition hover:opacity-100" />
            </a>
          </div>
        </div>
      </aside>

      {/* Modal Popup Logout */}
      {showLogoutPopup && (
        <div className="fixed inset-0 z-100 flex items-center justify-center bg-black/50 backdrop-blur-sm">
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
                onClick={executeLogout}
                className="bg-red-500 hover:bg-red-600 text-white rounded"
              >
                Ya, Keluar
              </Button>
            </div>
          </div>
        </div>
      )}

    </>
  )
}