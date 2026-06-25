import React from 'react'

type AvatarProps = {
  src?: string | null
  alt?: string
  size?: number
  className?: string
  suppressHydrationWarning?: boolean
}

export default function Avatar({ 
  src, 
  alt = 'avatar', 
  size = 40, 
  className = '',
  suppressHydrationWarning = false
}: AvatarProps) {
  
  const imageUrl = src?.startsWith('/uploads') 
    ? `http://localhost:5000${src}` 
    : (src || '/icons/UserDefault.svg')

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={imageUrl}
      alt={alt}
      width={size}
      height={size}
      className={`rounded-full object-cover ${className}`}
      style={{ width: size, height: size }}
      suppressHydrationWarning={suppressHydrationWarning}
    />
  )
}