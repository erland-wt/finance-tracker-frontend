import React from 'react'
import Image from 'next/image'

type IconName = 'trash' | 'edit' | 'plus' | 'github' | 'linkedin' | 'instagram'
type IconProps = {
  name: IconName
  size?: number
  className?: string
}

// Untuk icon eksternal dari public folder
export type NavIconType = 'dashboard' | 'transactions' | 'categories' | 'prediction'

export type NavIconProps = {
  name: NavIconType
  size?: number
  className?: string
  alt?: string
}

export default function Icon({ name, size = 20, className = '' }: IconProps) {
  if (name === 'github' || name === 'linkedin' || name === 'instagram') {
    const fileNameMap: Record<string, string> = {
      github: 'Github',
      linkedin: 'LinkedIn',
      instagram: 'Instagram'
    }

    return (
      <img
        src={`/icons/socialMediaIcons/${fileNameMap[name]}.svg`}
        alt={name}
        width={size}
        height={size}
        className={className}
      />
    )
  }

  if (name === 'trash') {
    return (
      <svg
        viewBox="0 0 24 24"
        width={size}
        height={size}
        className={className}
        aria-hidden
      >
        <path d="M3 6h18" />
        <path d="M8 6v12" />
        <path d="M16 6v12" />
      </svg>
    )
  }

  if (name === 'edit') {
    return (
      <svg
        viewBox="0 0 24 24"
        width={size}
        height={size}
        className={className}
        aria-hidden
      >
        <path d="M3 21v-3l11-11 3 3L6 21H3z" />
      </svg>
    )
  }

  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      className={className}
      aria-hidden
    >
      <path d="M12 5v14M5 12h14" />
    </svg>
  )
}

// Komponen khusus untuk nav icon eksternal dari public folder
export function NavIcon({ name, size = 20, className = '', alt = '' }: NavIconProps) {
  const iconMap: Record<NavIconType, string> = {
    dashboard: '/icons/appListLinkIcons/Dashboard.svg',
    transactions: '/icons/appListLinkIcons/Transaksi.svg',
    categories: '/icons/appListLinkIcons/Kategori.svg',
    prediction: '/icons/appListLinkIcons/Prediksi.svg',
  }

  return (
    <img
      src={iconMap[name]}
      alt={alt || name}
      width={size}
      height={size}
      className={className}
    />
  )
}