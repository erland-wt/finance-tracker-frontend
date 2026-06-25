'use client'

import { useMemo, useState, useRef } from 'react'
import type { MouseEvent } from 'react'
import type { Transaction } from '@/types/transactions'
import { buildCashflowChart, formatCompactAmount, formatTooltipAmount, getAvailableYears } from '@/utils/cashflow'

type CashflowListProps = {
  transactions: Transaction[]
  className?: string
}

const SVG_WIDTH = 1000
const SVG_HEIGHT = 360
const PADDING = {
  top: 24,
  right: 24,
  bottom: 56,
  left: 72,
}

export default function CashflowList({ transactions, className = '' }: CashflowListProps) {
  const years = useMemo(() => getAvailableYears(transactions), [transactions])
  const [selectedYear, setSelectedYear] = useState('')
  const containerRef = useRef<HTMLDivElement | null>(null)

  const activeYear = selectedYear && years.includes(selectedYear) ? selectedYear : years[0] ?? ''
  const chart = useMemo(() => buildCashflowChart(transactions, activeYear), [transactions, activeYear])

  const innerWidth = SVG_WIDTH - PADDING.left - PADDING.right
  const innerHeight = SVG_HEIGHT - PADDING.top - PADDING.bottom
  const xStep = chart.months.length > 1 ? innerWidth / (chart.months.length - 1) : 0

  const scaleX = (index: number) => PADDING.left + index * xStep
  const scaleY = (value: number) => {
    if (chart.maxValue <= 0) return SVG_HEIGHT - PADDING.bottom
    return PADDING.top + innerHeight - (value / chart.maxValue) * innerHeight
  }

  const yTicks = Array.from({ length: 5 }, (_, index) => {
    const ratio = index / 4
    const value = chart.maxValue * ratio
    const y = PADDING.top + innerHeight - innerHeight * ratio
    return { value, y }
  })

  const [tooltip, setTooltip] = useState<{ visible: boolean; x: number; y: number; content: string }>({
    visible: false,
    x: 0,
    y: 0,
    content: '',
  })

  const showTooltip = (e: MouseEvent, content: string) => {
    const rect = containerRef.current?.getBoundingClientRect()
    if (!rect) return
    const x = e.clientX - rect.left + 8
    const y = e.clientY - rect.top - 36
    setTooltip({ visible: true, x, y, content })
  }

  const moveTooltip = (e: MouseEvent) => {
    const rect = containerRef.current?.getBoundingClientRect()
    if (!rect) return
    const x = e.clientX - rect.left + 8
    const y = e.clientY - rect.top - 36
    setTooltip((t) => ({ ...t, x, y }))
  }

  const hideTooltip = () => setTooltip((t) => ({ ...t, visible: false }))

  return (
    <section className={`mt-17.5 rounded-2xl border border-[#D6D9C5] bg-white p-6 shadow-sm ${className}`}>
      <div className="mb-5 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-sm md:text-lg font-semibold text-[#9AA17A] uppercase mb-4 tracking-widest">Cashflow per Kategori</h2>
          <p className="text-xs md:text-sm text-gray-500">Linechart bulanan berdasarkan kategori transaksi.</p>
        </div>

        <label className="flex items-center gap-3 text-sm font-medium text-gray-700">
          <span>Tahun</span>
          <select
            value={activeYear}
            onChange={(event) => setSelectedYear(event.target.value)}
            disabled={years.length === 0}
            className="rounded-md border border-[#9AA17A] bg-white px-3 py-2 text-sm text-gray-700 outline-none transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {years.length === 0 ? (
              <option value="">Tidak ada data</option>
            ) : (
              years.map((year) => (
                <option key={year} value={year}>
                  {year}
                </option>
              ))
            )}
          </select>
        </label>
      </div>

      {years.length === 0 || chart.isEmpty ? (
        <div className="rounded-xl border border-dashed border-[#D6D9C5] bg-[#FEFAE0] px-4 py-8 text-sm text-gray-500">
          Belum ada data cashflow untuk ditampilkan.
        </div>
      ) : (
        <div className="space-y-6">
          <div ref={containerRef} className="overflow-x-auto relative">
            <svg
              viewBox={`0 0 ${SVG_WIDTH} ${SVG_HEIGHT}`}
              className="h-fit md:h-90 w-full md:min-w-180"
              role="img"
              aria-label={`Cashflow chart tahun ${activeYear}`}
            >
              <defs>
                {chart.series.map((series) => (
                  <linearGradient
                    key={series.categoryId}
                    id={`grad-${series.categoryId}`}
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop offset="0%" stopColor={series.color} stopOpacity="0.35" />
                    <stop offset="100%" stopColor={series.color} stopOpacity="0.02" />
                  </linearGradient>
                ))}
              </defs>

              {yTicks.map((tick) => (
                <g key={tick.value}>
                  <line
                    x1={PADDING.left}
                    y1={tick.y}
                    x2={SVG_WIDTH - PADDING.right}
                    y2={tick.y}
                    stroke="#E5E7EB"
                    strokeDasharray="4 6"
                  />
                  <text x={PADDING.left - 12} y={tick.y + 4} textAnchor="end" className="fill-gray-500" fontSize="12">
                    {formatCompactAmount(Math.round(tick.value))}
                  </text>
                </g>
              ))}

              {chart.months.map((month, index) => {
                const x = scaleX(index)
                return (
                  <g key={month}>
                    <line x1={x} y1={PADDING.top} x2={x} y2={SVG_HEIGHT - PADDING.bottom} stroke="#F3F4F6" />
                    <text
                      x={x}
                      y={SVG_HEIGHT - PADDING.bottom + 24}
                      textAnchor="middle"
                      className="fill-gray-600"
                      fontSize="12"
                    >
                      {month}
                    </text>
                  </g>
                )
              })}

              {chart.series.map((series) => {
                const path = series.values
                  .map((value, index) => {
                    const x = scaleX(index)
                    const y = scaleY(value)
                    return `${index === 0 ? 'M' : 'L'} ${x} ${y}`
                  })
                  .join(' ')

                return (
                  <g key={series.categoryId}>
                    <path d={path} fill="none" stroke={series.color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                    {series.values.map((value, index) => {
                      const x = scaleX(index)
                      const y = scaleY(value)
                      const content = `${series.categoryName} - ${chart.months[index]} ${activeYear}: ${formatTooltipAmount(value)}`
                      return (
                        <circle
                          key={`${series.categoryId}-${index}`}
                          cx={x}
                          cy={y}
                          r="5"
                          fill={series.color}
                          stroke="#ffffff"
                          strokeWidth="2"
                          onMouseEnter={(e) => showTooltip(e as MouseEvent, content)}
                          onMouseMove={(e) => moveTooltip(e as MouseEvent)}
                          onMouseLeave={hideTooltip}
                          style={{ cursor: 'pointer' }}
                        />
                      )
                    })}
                  </g>
                )
              })}
            </svg>

            {tooltip.visible && (
              <div
                className="pointer-events-none absolute z-50 rounded bg-black px-2 py-1 text-xs text-white"
                style={{ left: tooltip.x, top: tooltip.y, transform: 'translate(-6px, -6px)' }}
              >
                {tooltip.content}
              </div>
            )}
          </div>

          <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
            {chart.series.map((series) => (
              <div
                key={series.categoryId}
                className="flex items-start justify-between rounded-xl border border-gray-100 bg-[#FAFAF7] px-4 py-3"
              >
                <div className="flex items-center gap-3">
                  <span className="h-3 w-3 rounded-full" style={{ backgroundColor: series.color }} />
                  <div>
                    <p className="font-medium text-gray-800">{series.categoryName}</p>
                    <p className="text-xs text-gray-500">{series.type}</p>
                  </div>
                </div>

                <p className="text-sm font-semibold text-gray-700">Rp {formatCompactAmount(series.total)}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  )
}