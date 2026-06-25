'use client'

type DashboardStatsCardsProps = {
  totalIncome: number
  totalExpense: number
  balance: number
  formatRupiah?: (value: number) => string
  className?: string
}

export default function DashboardStatsCards({
  totalIncome,
  totalExpense,
  balance,
  formatRupiah = (num: number) => new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(num),
  className = '',
}: DashboardStatsCardsProps) {
  const stats = [
    { label: 'Pemasukan', value: totalIncome, color: 'bg-[#5AA15D]' },
    { label: 'Pengeluaran', value: totalExpense, color: 'bg-[#FF6F65]' },
    { label: 'Saldo', value: balance, color: 'bg-[#3B82F6]' },
  ]

  return (
    <div className={`grid grid-cols-3 gap-2 md:gap-4 max-w-5xl mx-auto w-full ${className}`}>
      {stats.map((stat, index) => (
        <div 
          key={index} 
          className={`rounded flex flex-col text-white items-center p-6 shadow-md transition-transform hover:scale-[1.02] ${stat.color}`}
        >
          <p className="text-[10px] md:text-xs text-white font-semibolduppercase tracking-wider text-center">
            {stat.label}
          </p>
          <h2 className={`text-xs md:text-sm font-bold mt-1 ${stat.color} truncate w-full text-center`}>
            {formatRupiah(stat.value)}
          </h2>
        </div>
      ))}
    </div>
  )
}