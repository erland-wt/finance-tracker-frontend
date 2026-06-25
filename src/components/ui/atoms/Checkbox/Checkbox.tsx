import React from 'react'

type CheckboxProps = {
  checked: boolean
  onChange: (checked: boolean) => void
  label?: React.ReactNode
  name?: string
  disabled?: boolean
  className?: string
}

export default function Checkbox({
  checked,
  onChange,
  label,
  name,
  disabled = false,
  className = '',
}: CheckboxProps) {
  return (
    <label className={`inline-flex items-center gap-2 ${disabled ? 'opacity-60 cursor-not-allowed' : 'cursor-pointer'} ${className}`}>
      <input
        type="checkbox"
        name={name}
        checked={checked}
        disabled={disabled}
        onChange={(e) => onChange(e.target.checked)}
        className="h-4 w-4 accent-[#A9B388]"
      />
      {label && <span>{label}</span>}
    </label>
  )
}