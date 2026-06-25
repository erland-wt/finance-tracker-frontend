"use client"

import Image from 'next/image'
import { useRouter } from 'next/navigation'
import Button from '../../atoms/Button'
import Icon from '../../atoms/Icon'

type SidebarProps = {
  ctaLabel?: string
  ctaHref?: string
}

export default function Sidebar({
  ctaLabel = 'Buat Akun',
  ctaHref = '/register',
}: SidebarProps) {
  const router = useRouter()

  return (
    <nav className="fixed bottom-0 left-0 z-50 flex w-full flex-row items-center justify-between bg-[#A9B388] px-6 py-4 shadow-[0_-4px_20px_rgba(0,0,0,0.08)] md:relative md:min-h-screen md:w-[30%] md:flex-col md:items-stretch md:p-10 md:shadow-none lg:w-[25%]">
      
      {/* Logo */}
      <div className="flex justify-start md:justify-center">
        <Image 
          src="/icons/logo.svg" 
          alt="Logo" 
          width={150} 
          height={100} 
          className="h-auto w-24 md:w-36 lg:w-37.5" 
        />
      </div>

      {/* Tombol CTA */}
      <div className="flex-none flex items-center justify-end md:mt-10 md:flex-1 md:justify-center">
        <Button
          variant="primary"
          className="w-auto rounded-full px-6 py-2 text-sm shadow-lg md:w-full md:max-w-70 md:py-3 md:text-base"
          onClick={() => router.push(ctaHref)}
        >
          {ctaLabel}
        </Button>
      </div>

      {/* Social Icons */}
      <div className="hidden items-center justify-center gap-8 md:flex">
        <a href="https://www.linkedin.com/in/erland-widyatamaka" target="_blank" rel="noreferrer">
          <Icon name="linkedin" size={24} className="opacity-90 transition hover:opacity-100" />
        </a>
        <a href="https://www.instagram.com/erlaand" target="_blank" rel="noreferrer">
          <Icon name="instagram" size={24} className="opacity-90 transition hover:opacity-100" />
        </a>
        <a href="https://github.com/erland-wt" target="_blank" rel="noreferrer">
          <Icon name="github" size={24} className="opacity-90 transition hover:opacity-100" />
        </a>
      </div>
    </nav>
  )
}