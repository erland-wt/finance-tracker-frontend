'use client'
import React, { useEffect, useMemo, useState, useRef } from 'react'
import Icon from '@/components/ui/atoms/Icon'
import Loader from '@/components/ui/atoms/Loader'

export type Option = { value: string; label: string }

type Props = {
  options?: Option[]
  value?: string | null
  onChange?: (value: string | null) => void
  placeholder?: string
  filterable?: boolean
  loadOptions?: (query: string) => Promise<Option[]>
  className?: string
}

export default function Dropdown({
  options = [],
  value = null,
  onChange,
  placeholder = 'Pilih...',
  filterable = false,
  loadOptions,
  className = '',
}: Props) {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [internalOptions, setInternalOptions] = useState<Option[]>([])
  const [loading, setLoading] = useState(false)
  const [highlightIdx, setHighlightIdx] = useState(0)
  const containerRef = useRef<HTMLDivElement | null>(null)

  const filteredOptions = useMemo(() => {
    if (!query) return options
    return options.filter((o) => o.label.toLowerCase().includes(query.toLowerCase()))
  }, [options, query])

  useEffect(() => {
    if (!loadOptions) return

    let mounted = true
    const fetchOptions = async () => {
      setLoading(true)
      try {
        const res = await loadOptions(query)
        if (mounted) setInternalOptions(res)
      } finally {
        if (mounted) setLoading(false)
      }
    }

    fetchOptions()

    return () => {
      mounted = false
    }
  }, [query, loadOptions])

  const displayOptions = loadOptions ? internalOptions : filteredOptions

  const selectedLabel = useMemo(
    () => displayOptions.find((o) => o.value === value)?.label ?? '',
    [displayOptions, value]
  )

  // keyboard handling
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (!open) return
      if (e.key === 'ArrowDown') {
        setHighlightIdx((i) => Math.min(i + 1, displayOptions.length - 1))
        e.preventDefault()
      } else if (e.key === 'ArrowUp') {
        setHighlightIdx((i) => Math.max(i - 1, 0))
        e.preventDefault()
      } else if (e.key === 'Enter') {
        const opt = displayOptions[highlightIdx]
        if (opt) {
          onChange?.(opt.value)
          setOpen(false)
        }
      } else if (e.key === 'Escape') {
        setOpen(false)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, displayOptions, highlightIdx, onChange])

  // click outside close
  useEffect(() => {
    function onDoc(e: MouseEvent) {
      if (!containerRef.current) return
      if (!containerRef.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', onDoc)
    return () => document.removeEventListener('mousedown', onDoc)
  }, [])

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      <button
        type="button"
        onClick={() => {
          setOpen((s) => !s)
          setHighlightIdx(0)
        }}
        className="w-full text-left px-4 py-2 bg-white border-2 border-[#9AA17A] rounded flex items-center justify-between"
      >
        <span className={`${selectedLabel ? 'text-black' : 'text-gray-400'}`}>
          {selectedLabel || placeholder}
        </span>
        <Icon name="plus" className="transform rotate-45" />
      </button>

      {open && (
        <div className="absolute z-20 mt-2 w-full bg-white border border-[#9AA17A] rounded shadow-lg">
          {filterable && (
            <div className="p-2">
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full px-3 py-2 border-none rounded"
                placeholder="Cari..."
                autoFocus
              />
            </div>
          )}

          <div className="max-h-48 overflow-auto">
            {loading ? (
              <div className="p-4 flex justify-center">
                <Loader size={20} />
              </div>
            ) : displayOptions.length === 0 ? (
              <div className="p-3 text-sm text-gray-500">Tidak ada pilihan</div>
            ) : (
              displayOptions.map((opt, idx) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => {
                    onChange?.(opt.value)
                    setOpen(false)
                  }}
                  className={`w-full text-left px-4 py-2 hover:bg-gray-100 ${idx === highlightIdx ? 'bg-gray-100' : ''}`}
                >
                  {opt.label}
                </button>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  )
}