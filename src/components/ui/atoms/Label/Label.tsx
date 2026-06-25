type LabelProps = {
  htmlFor?: string
  children: React.ReactNode
  className?: string
}

export default function Label({ htmlFor, children, className = '' }: LabelProps) {
  return (
    <label
      htmlFor={htmlFor}
      className={`block text-[#FEFAE0] font-medium ${className}`}
    >
      {children}
    </label>
  )
}