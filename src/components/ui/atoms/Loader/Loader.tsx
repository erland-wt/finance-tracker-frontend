import React from 'react'

type LoaderProps = {
  size?: number
  className?: string
}

export default function Loader({ size = 20, className = '' }: LoaderProps) {
  return (
    <div
      className={`animate-spin rounded-full border-4 border-t-transparent border-[#A9B388] ${className}`}
      style={{ width: size, height: size }}
      aria-label="Loading"
      role="status"
    />
  )
}