'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React from 'react'

type Props = { href: string; children: React.ReactNode; icon?: React.ReactNode; className?: string }

export default function NavLink({ href, children, icon, className = '' }: Props) {
  const pathname = usePathname()
  const active = pathname === href
  return (
    <Link href={href} className={`flex items-center gap-2 px-4 py-2 rounded ${active ? 'bg-[#8a9b6c] text-white' : 'text-[#333] hover:bg-[#f3f5ee]'} ${className}`}>
      {icon}
      <span>{children}</span>
    </Link>
  )
}