import React from 'react'

type Props = { checked: boolean; onChange: (v: boolean) => void; className?: string }

export default function Toggle({ checked, onChange, className = '' }: Props) {
  return (
    <button
      aria-pressed={checked}
      onClick={() => onChange(!checked)}
      className={`w-12 h-6 rounded-full p-1 ${checked ? 'bg-[#A9B388]' : 'bg-gray-300'} ${className}`}
    >
      <span className={`block bg-white w-4 h-4 rounded-full transform ${checked ? 'translate-x-6' : 'translate-x-0'} transition`} />
    </button>
  )
}