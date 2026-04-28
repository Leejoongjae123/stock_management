'use client'

import React, { useState, useRef, useEffect } from 'react'
import type { FilterOptions } from '@/lib/item-utils'
import { getUniqueBrands, getUniqueLocations } from '@/lib/item-utils'
import type { Item } from '@/lib/mock-data'
import { SlidersHorizontal, ChevronDown, X } from 'lucide-react'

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

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setOpenDropdown(null)
      }
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  const activeFilters: { label: string; key: keyof FilterOptions; value: string | boolean | null }[] = [
    filters.status ? { label: filters.status, key: 'status', value: filters.status } : null,
    filters.brand ? { label: filters.brand, key: 'brand', value: filters.brand } : null,
    filters.location ? { label: filters.location, key: 'location', value: filters.location } : null,
    filters.hasMemo ? { label: '메모있음', key: 'hasMemo', value: filters.hasMemo } : null,
    filters.outboundOnly ? { label: '출고예정', key: 'outboundOnly', value: filters.outboundOnly } : null,
    filters.dateFrom ? { label: `${filters.dateFrom}`, key: 'dateFrom', value: filters.dateFrom } : null,
    filters.dateTo ? { label: `~ ${filters.dateTo}`, key: 'dateTo', value: filters.dateTo } : null,
  ].filter(Boolean) as { label: string; key: keyof FilterOptions; value: string | boolean | null }[]

  function removeFilter(key: keyof FilterOptions, value?: string | boolean | null) {
    const next = { ...filters }
    if (key === 'status') next.status = null
    else if (key === 'brand') next.brand = null
    else if (key === 'location') next.location = null
    else if (key === 'hasMemo') next.hasMemo = undefined
    else if (key === 'outboundOnly') next.outboundOnly = undefined
    else if (key === 'dateFrom') next.dateFrom = null
    else if (key === 'dateTo') next.dateTo = null
    onChange(next)
  }

  function setFilter(key: keyof FilterOptions, value: FilterOptions[keyof FilterOptions]) {
    onChange({ ...filters, [key]: value })
  }

  function resetAll() {
    onChange({})
  }

  // Status option display
  const statusOptions = [
    { label: '전체', value: null },
    { label: '보관중', value: '보관중' },
    { label: '출고예정', value: '출고예정' },
    { label: '수리중', value: '수리중' },
  ]

  return (
    <div className="bg-white border-b border-zinc-200">
      {/* Main filter bar — no visible scrollbar */}
      <div
        className="flex items-center gap-2 px-4 py-2.5 overflow-x-auto"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {/* Filter icon */}
        <div className="flex items-center gap-1.5 shrink-0">
          <SlidersHorizontal size={14} className="text-zinc-400" />
        </div>

        {/* Status tabs */}
        {statusOptions.map(opt => {
          const active = filters.status === opt.value
          return (
            <button
              key={opt.label}
              onClick={() => setFilter('status', opt.value as FilterOptions['status'])}
              className={`shrink-0 h-7 px-3 text-[11px] font-medium rounded-full border transition ${
                active
                  ? 'bg-zinc-900 text-white border-zinc-900'
                  : 'bg-white text-zinc-500 border-zinc-200 hover:border-zinc-400'
              }`}
            >
              {opt.label}
            </button>
          )
        })}

        <div className="w-px h-4 bg-zinc-200 shrink-0 mx-0.5" />

        {/* Brand dropdown */}
        <FilterDropdown
          label="브랜드"
          value={filters.brand}
          options={brands}
          isOpen={openDropdown === 'brand'}
          onToggle={() => setOpenDropdown(openDropdown === 'brand' ? null : 'brand')}
          onSelect={v => { setFilter('brand', v); setOpenDropdown(null) }}
          ref={openDropdown === 'brand' ? dropdownRef : undefined}
        />

        {/* Location dropdown */}
        <FilterDropdown
          label="위치"
          value={filters.location}
          options={locations}
          isOpen={openDropdown === 'location'}
          onToggle={() => setOpenDropdown(openDropdown === 'location' ? null : 'location')}
          onSelect={v => { setFilter('location', v); setOpenDropdown(null) }}
          ref={openDropdown === 'location' ? dropdownRef : undefined}
        />

        {/* More filters toggle */}
        <button
          onClick={() => setOpenDropdown(openDropdown === 'more' ? null : 'more')}
          className={`shrink-0 h-7 px-3 text-[11px] font-medium rounded-full border transition flex items-center gap-1 ${
            filters.hasMemo || filters.outboundOnly || filters.dateFrom || filters.dateTo
              ? 'bg-zinc-900 text-white border-zinc-900'
              : 'bg-white text-zinc-500 border-zinc-200 hover:border-zinc-400'
          }`}
        >
          더보기
          <ChevronDown size={11} className={openDropdown === 'more' ? 'rotate-180' : ''} />
        </button>

        {/* More filters panel */}
        {openDropdown === 'more' && (
          <div ref={dropdownRef} className="absolute top-full left-4 mt-1 w-52 bg-white border border-zinc-200 shadow-lg z-50 p-3">
            <div className="mb-3">
              <p className="text-[10px] font-semibold text-zinc-400 uppercase tracking-wider mb-2">입고일</p>
              <div className="flex items-center gap-1.5">
                <input
                  type="date"
                  value={filters.dateFrom ?? ''}
                  onChange={e => setFilter('dateFrom', e.target.value || null)}
                  className="flex-1 h-8 px-2 text-xs border border-zinc-200 text-zinc-900 outline-none focus:border-zinc-400 bg-white rounded"
                />
                <span className="text-zinc-300 text-xs">~</span>
                <input
                  type="date"
                  value={filters.dateTo ?? ''}
                  onChange={e => setFilter('dateTo', e.target.value || null)}
                  className="flex-1 h-8 px-2 text-xs border border-zinc-200 text-zinc-900 outline-none focus:border-zinc-400 bg-white rounded"
                />
              </div>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => { setFilter('hasMemo', filters.hasMemo ? undefined : true); setOpenDropdown(null) }}
                className={`flex-1 h-8 text-xs rounded border transition ${
                  filters.hasMemo
                    ? 'bg-zinc-900 text-white border-zinc-900'
                    : 'bg-white text-zinc-600 border-zinc-200 hover:border-zinc-400'
                }`}
              >
                메모있음
              </button>
              <button
                onClick={() => { setFilter('outboundOnly', filters.outboundOnly ? undefined : true); setOpenDropdown(null) }}
                className={`flex-1 h-8 text-xs rounded border transition ${
                  filters.outboundOnly
                    ? 'bg-zinc-900 text-white border-zinc-900'
                    : 'bg-white text-zinc-600 border-zinc-200 hover:border-zinc-400'
                }`}
              >
                출고예정
              </button>
            </div>
          </div>
        )}

        {/* Spacer */}
        <div className="flex-1" />

        {/* Reset */}
        {activeFilters.length > 0 && (
          <button
            onClick={resetAll}
            className="shrink-0 flex items-center gap-1 h-7 px-2 text-[11px] text-zinc-400 hover:text-zinc-900 transition"
          >
            <X size={11} />
            초기화
          </button>
        )}
      </div>

      {/* Active filter badges */}
      {activeFilters.length > 0 && (
        <div className="px-4 pb-2.5 flex flex-wrap gap-1.5">
          {activeFilters.map(af => (
            <span
              key={af.key + String(af.value)}
              className="inline-flex items-center gap-1 h-6 pl-2.5 pr-1.5 bg-zinc-100 text-zinc-600 text-[10px] font-medium rounded-full"
            >
              {af.label}
              <button
                onClick={() => removeFilter(af.key, af.value)}
                className="w-4 h-4 flex items-center justify-center text-zinc-400 hover:text-zinc-900 transition rounded-full hover:bg-zinc-200"
              >
                <X size={9} />
              </button>
            </span>
          ))}
        </div>
      )}
    </div>
  )
}

interface FilterDropdownProps {
  label: string
  value: string | null | undefined
  options: string[]
  isOpen: boolean
  onToggle: () => void
  onSelect: (v: string | null) => void
}

const FilterDropdown = React.forwardRef<HTMLDivElement, FilterDropdownProps>(
  ({ label, value, options, isOpen, onToggle, onSelect }, ref) => {
    return (
      <div className="relative shrink-0" ref={ref}>
        <button
          type="button"
          onClick={onToggle}
          className={`h-7 px-3 text-[11px] font-medium rounded-full border transition flex items-center gap-1 ${
            value
              ? 'bg-zinc-900 text-white border-zinc-900'
              : 'bg-white text-zinc-500 border-zinc-200 hover:border-zinc-400'
          }`}
        >
          {label}
          {value ? `: ${value}` : ''}
          <ChevronDown size={10} className={isOpen ? 'rotate-180' : ''} />
        </button>
        {isOpen && (
          <div className="absolute top-full left-0 mt-1 w-40 bg-white border border-zinc-200 shadow-lg z-50 overflow-hidden">
            <button
              onClick={() => onSelect(null)}
              className="w-full text-left px-3 py-2 text-[11px] text-zinc-400 hover:bg-zinc-50 hover:text-zinc-900 transition border-b border-zinc-100"
            >
              전체
            </button>
            <div className="max-h-44 overflow-y-auto py-1">
              {options.map(opt => (
                <button
                  key={opt}
                  onClick={() => onSelect(opt)}
                  className={`w-full text-left px-3 py-1.5 text-[11px] transition ${
                    value === opt
                      ? 'bg-zinc-900 text-white'
                      : 'text-zinc-600 hover:bg-zinc-50'
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    )
  }
)
FilterDropdown.displayName = 'FilterDropdown'
