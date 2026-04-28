// app/(app)/search/page.tsx
'use client'

import { useState, useMemo } from 'react'
import { Search } from 'lucide-react'
import ItemRow from '@/components/item/ItemRow'
import ItemFilters from '@/components/item/ItemFilters'
import { items, getWarehouseById } from '@/lib/mock-data'
import { filterItemsAdvanced, type FilterOptions } from '@/lib/item-utils'

export default function SearchPage() {
  const [query, setQuery] = useState('')
  const [filters, setFilters] = useState<FilterOptions>({})

  const filtered = useMemo(() => {
    return filterItemsAdvanced(items, { ...filters, query: query || undefined })
  }, [query, filters])

  const warehouseMap = useMemo(() => {
    const map: Record<string, string> = {}
    for (const item of items) {
      const wh = getWarehouseById(item.warehouseId)
      if (wh && !map[item.id]) map[item.id] = wh.name
    }
    return map
  }, [])

  return (
    <div className="flex flex-col min-h-full">
      {/* 검색바 */}
      <div className="sticky top-0 z-40 bg-white border-b border-zinc-200 px-4 h-12 flex items-center">
        <div className="flex items-center gap-2 flex-1 bg-zinc-100 px-3 py-2">
          <Search size={15} className="text-zinc-500 shrink-0" />
          <input
            type="search"
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="검색: 고유번호, 기구명, 브랜드, 메모"
            className="flex-1 bg-transparent text-sm text-zinc-900 placeholder:text-zinc-400 outline-none"
            autoFocus
          />
          {query && (
            <button onClick={() => setQuery('')} className="text-zinc-400 hover:text-zinc-900">
              ×
            </button>
          )}
        </div>
      </div>

      {/* 필터 */}
      <ItemFilters items={items} filters={filters} onChange={setFilters} />

      {/* 결과 */}
      <div className="bg-white border-b border-zinc-200">
        <div className="px-4 py-2 border-b border-zinc-200">
          <p className="text-[11px] text-zinc-500">
            {filtered.length > 0 ? `${filtered.length}개 물건` : '결과 없음'}
          </p>
        </div>
        {filtered.length === 0 ? (
          <p className="text-center text-sm text-zinc-400 py-20">검색 결과가 없습니다</p>
        ) : (
          filtered.map(item => (
            <div key={item.id}>
              <p className="text-[10px] text-zinc-500 px-4 pt-3 pb-1 tracking-tight">
                {warehouseMap[item.id] ?? ''}
              </p>
              <ItemRow item={item} />
            </div>
          ))
        )}
        {filtered.length > 0 && <div className="h-4" />}
      </div>
    </div>
  )
}
