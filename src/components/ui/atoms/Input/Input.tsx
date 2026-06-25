type InputProps = {
  id?: string
  type?: 'text' | 'email' | 'password' | 'number' | 'date' | 'search'
  placeholder?: string
  value: string
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
  disabled?: boolean
  error?: string
  className?: string
  name?: string
}

export default function Input({
  id,
  type = 'text',
  placeholder,
  value,
  onChange,
  disabled = false,
  error,
  className = '',
  name,
}: InputProps) {
  const base =
    'w-full px-4 py-2 border bg-[#FAFAE0] rounded transition-colors focus:outline-none focus:ring-2'

  const states = {
    default: 'border-[#FAFAE0] focus:border-[#A9B388] focus:ring-[#A9B388]',
    error: 'border-red-500 focus:border-red-500 focus:ring-red-500',
    disabled: 'bg-gray-100 border-gray-200 text-gray-500 cursor-not-allowed',
  }

  const getState = () => {
    if (disabled) return states.disabled
    if (error) return states.error
    return states.default
  }

  return (
    <div className="w-full">
      <input
        id={id}
        type={type}
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        disabled={disabled}
        className={`${base} ${getState()} ${className}`}
      />
      {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
    </div>
  )
}