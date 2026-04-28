// app/(app)/search/page.tsx
'use client'

import { useState } from 'react'
import { Search } from 'lucide-react'
import ItemRow from '@/components/item/ItemRow'
import { items, getWarehouseById } from '@/lib/mock-data'
import { searchItems } from '@/lib/item-utils'

export default function SearchPage() {
  const [query, setQuery] = useState('')
  const results = query.trim() ? searchItems(items, query) : []

  return (
    <div className="flex flex-col min-h-full">
      {/* 검색 헤더 */}
      <div className="sticky top-0 z-40 bg-white border-b border-slate-100 px-4 pt-3 pb-3">
        <p className="text-xl font-bold text-slate-900 mb-3">검색</p>
        <div className="flex items-center gap-2 bg-slate-100 rounded-xl px-3 py-2.5">
          <Search size={16} className="text-slate-400 shrink-0" />
          <input
            type="search"
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="기구명, 브랜드, 고유번호 검색"
            className="flex-1 bg-transparent text-sm outline-none text-slate-900 placeholder:text-slate-400"
            autoFocus
          />
        </div>
      </div>

      {/* 결과 목록 */}
      <div className="px-4 py-3 flex flex-col gap-2">
        {query.trim() === '' && (
          <p className="text-center text-sm text-slate-400 py-16">검색어를 입력하세요</p>
        )}
        {query.trim() !== '' && results.length === 0 && (
          <p className="text-center text-sm text-slate-400 py-16">검색 결과가 없습니다</p>
        )}
        {results.map(item => {
          const warehouse = getWarehouseById(item.warehouseId)
          return (
            <div key={item.id} className="flex flex-col gap-0.5">
              <p className="text-[11px] text-slate-400 px-1">
                {warehouse?.name ?? ''}
              </p>
              <ItemRow item={item} />
            </div>
          )
        })}
      </div>
    </div>
  )
}
