type ButtonProps = {
  children: React.ReactNode
  type?: 'button' | 'submit' | 'reset'
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  onClick?: () => void
  disabled?: boolean
  className?: string
  isLoading?: boolean
  title?: string
}

export default function Button({
  children,
  type = 'button',
  variant = 'primary',
  size = 'md',
  onClick,
  disabled = false,
  className = '',
  isLoading = false,
  title = '',
}: ButtonProps) {
  const base = 'transition-colors font-medium disabled:opacity-50 cursor-pointer disabled:cursor-not-allowed text-center'
  
  const sizes = {
    sm: 'px-3 py-1 text-sm',
    md: 'px-4 py-2',
    lg: 'px-6 py-3 text-lg',
  }

  const variants = {
    primary: 'bg-[#FEFAE0] text-[#A9B388] hover:bg-[#FEFAE0]/80',
    secondary: 'bg-[#A9B388] text-[#FEFAE0] hover:bg-[#A9B370]/80',
    danger: 'bg-red-500 text-white hover:bg-red-600',
    ghost: 'text-[#A9B388]',
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || isLoading}
      className={`${base} ${sizes[size]} ${variants[variant]} ${className}`}
      title={title}
    >
      {isLoading ? 'Loading...' : children}
    </button>
  )
}