import React from 'react'
import Label from '@/components/ui/atoms/Label'
import Input from '@/components/ui/atoms/Input'

type Props = {
  label?: React.ReactNode
  name?: string
  value?: string
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void
  type?: 'text' | 'email' | 'password' | 'number' | 'date' | 'search'
  placeholder?: string
  error?: string
  hint?: React.ReactNode
  required?: boolean
  className?: string
  labelClassName?: string
}

export default function FormField({
  label,
  name,
  value,
  onChange,
  type = 'text',
  placeholder,
  error,
  hint,
  required = false,
  className = '',
  labelClassName = '',
}: Props) {
  return (
    <div className={`w-full ${className}`}>
      {label && <Label className={`mb-2 ${labelClassName}`} htmlFor={name}>{label}{required ? ' *' : ''}</Label>}
      <Input
        id={name}
        name={name}
        type={type}
        placeholder={placeholder}
        value={value ?? ''}
        onChange={onChange ?? (() => {})}
      />
      {hint && !error && <p className="text-sm text-gray-400 mt-1">{hint}</p>}
      {error && <p className="bg-red-400 text-sm text-white mt-1 p-3 rounded">{error}</p>}
    </div>
  )
}