'use client'

import { useState, useRef, useEffect } from 'react'
import type { ItemStatus } from '@/lib/mock-data'
import type { FilterOptions } from '@/lib/item-utils'
import { getUniqueBrands, getUniqueLocations } from '@/lib/item-utils'
import type { Item } from '@/lib/mock-data'
import { ChevronDown, X, Filter } from 'lucide-react'

interface ItemFiltersProps {
  items: Item[]
  filters: FilterOptions
  onChange: (filters: FilterOptions) => void
}

export default function ItemFilters({ items, filters, onChange }: ItemFiltersProps) {
  const brands = getUniqueBrands(items)
  const locations = getUniqueLocations(items)
  const [openDropdown, setOpenDropdown] = useState<string | null>(null)
  const dropdownRef = useRef<HTMLDivElement>(null)

  // Close dropdown on outside click
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setOpenDropdown(null)
      }
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  const hasActiveFilters = !!(
    filters.brand || filters.location || filters.dateFrom || filters.dateTo || filters.hasMemo || filters.outboundOnly
  )

  function setFilter(key: keyof FilterOptions, value: FilterOptions[keyof FilterOptions]) {
    onChange({ ...filters, [key]: value })
  }

  function reset() {
    onChange({ status: filters.status, query: filters.query })
  }

  function Dropdown({ label, value, options, paramKey }: {
    label: string
    value: string | null | undefined
    options: string[]
    paramKey: 'brand' | 'location'
  }) {
    const isOpen = openDropdown === paramKey
    return (
      <div className="relative" ref={isOpen ? dropdownRef : undefined}>
        <button
          type="button"
          onClick={() => setOpenDropdown(isOpen ? null : paramKey)}
          className={`flex items-center gap-1 px-3 py-1.5 text-xs font-medium border transition ${
            value
              ? 'bg-zinc-900 text-white border-zinc-900'
              : 'bg-white text-zinc-600 border-zinc-300 hover:border-zinc-900'
          }`}
        >
          {label}: {value || '전체'}
          <ChevronDown size={12} className={isOpen ? 'rotate-180' : ''} />
        </button>
        {isOpen && (
          <div className="absolute top-full left-0 mt-1 w-44 bg-white border border-zinc-200 z-50 max-h-48 overflow-y-auto">
            <button
              onClick={() => { setFilter(paramKey, null); setOpenDropdown(null) }}
              className="w-full text-left px-3 py-2 text-xs text-zinc-500 hover:bg-zinc-50 hover:text-zinc-900"
            >
              전체
            </button>
            {options.map(opt => (
              <button
                key={opt}
                onClick={() => { setFilter(paramKey, opt); setOpenDropdown(null) }}
                className={`w-full text-left px-3 py-2 text-xs hover:bg-zinc-50 ${value === opt ? 'text-zinc-900 font-semibold' : 'text-zinc-600'}`}
              >
                {opt}
              </button>
            ))}
          </div>
        )}
      </div>
    )
  }

  return (
    <div className="bg-white border-b border-zinc-200">
      {/* Filter bar */}
      <div className="px-4 py-2.5 flex items-center gap-2 overflow-x-auto no-scrollbar">
        {/* Status filters */}
        {(['전체', '보관중', '출고예정', '수리중'] as const).map(label => {
          const val = label === '전체' ? null : label
          const active = filters.status === val
          return (
            <button
              key={label}
              onClick={() => setFilter('status', val)}
              className={`flex-shrink-0 px-3 py-1.5 text-xs font-semibold border transition ${
                active
                  ? 'bg-zinc-900 text-white border-zinc-900'
                  : 'bg-white text-zinc-600 border-zinc-300 hover:border-zinc-900'
              }`}
            >
              {label}
            </button>
          )
        })}

        <div className="w-px h-5 bg-zinc-300 mx-1 shrink-0" />

        <Dropdown label="브랜드" value={filters.brand} options={brands} paramKey="brand" />
        <Dropdown label="위치" value={filters.location} options={locations} paramKey="location" />

        <div className="w-px h-5 bg-zinc-300 mx-1 shrink-0" />

        {/* Memo toggle */}
        <button
          onClick={() => setFilter('hasMemo', filters.hasMemo ? undefined : true)}
          className={`flex-shrink-0 px-3 py-1.5 text-xs font-medium border transition ${
            filters.hasMemo
              ? 'bg-zinc-900 text-white border-zinc-900'
              : 'bg-white text-zinc-600 border-zinc-300 hover:border-zinc-900'
          }`}
        >
          메모있음
        </button>

        {/* Outbound toggle */}
        <button
          onClick={() => setFilter('outboundOnly', filters.outboundOnly ? undefined : true)}
          className={`flex-shrink-0 px-3 py-1.5 text-xs font-medium border transition ${
            filters.outboundOnly
              ? 'bg-zinc-900 text-white border-zinc-900'
              : 'bg-white text-zinc-600 border-zinc-300 hover:border-zinc-900'
          }`}
        >
          출고예정
        </button>

        {/* Reset */}
        {hasActiveFilters && (
          <button
            onClick={reset}
            className="flex-shrink-0 flex items-center gap-1 px-2 py-1.5 text-xs text-zinc-400 hover:text-zinc-900 transition ml-auto"
          >
            <X size={12} />
            초기화
          </button>
        )}
      </div>

      {/* Date range row */}
      {(filters.dateFrom || filters.dateTo || hasActiveFilters) && (
        <div className="px-4 pb-2.5 flex items-center gap-2">
          <span className="text-[10px] text-zinc-500 shrink-0">입고일</span>
          <input
            type="date"
            value={filters.dateFrom ?? ''}
            onChange={e => setFilter('dateFrom', e.target.value || null)}
            className="flex-1 h-7 px-2 text-xs border border-zinc-300 text-zinc-900 outline-none focus:border-zinc-900 bg-white"
          />
          <span className="text-zinc-400">~</span>
          <input
            type="date"
            value={filters.dateTo ?? ''}
            onChange={e => setFilter('dateTo', e.target.value || null)}
            className="flex-1 h-7 px-2 text-xs border border-zinc-300 text-zinc-900 outline-none focus:border-zinc-900 bg-white"
          />
          {(filters.dateFrom || filters.dateTo) && (
            <button
              onClick={() => { setFilter('dateFrom', null); setFilter('dateTo', null) }}
              className="p-1 text-zinc-400 hover:text-zinc-900"
            >
              <X size={12} />
            </button>
          )}
        </div>
      )}
    </div>
  )
}
