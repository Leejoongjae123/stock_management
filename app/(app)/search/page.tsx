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
      <div className="sticky top-0 z-40 bg-white border-b border-zinc-200 px-4 h-12 flex items-center">
        <div className="flex items-center gap-2 flex-1 bg-zinc-100 px-3 py-2">
          <Search size={15} className="text-zinc-500 shrink-0" />
          <input
            type="search"
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="검색"
            className="flex-1 bg-transparent text-sm text-zinc-900 placeholder:text-zinc-400 outline-none"
            autoFocus
          />
        </div>
      </div>

      {/* 결과 목록 */}
      <div className="bg-white border-b border-zinc-200">
        {query.trim() === '' && (
          <p className="text-center text-sm text-zinc-400 py-20">검색어를 입력하세요</p>
        )}
        {query.trim() !== '' && results.length === 0 && (
          <p className="text-center text-sm text-zinc-400 py-20">검색 결과가 없습니다</p>
        )}
        {results.map(item => {
          const warehouse = getWarehouseById(item.warehouseId)
          return (
            <div key={item.id}>
              <p className="text-[10px] text-zinc-500 px-4 pt-3 pb-1 tracking-tight">
                {warehouse?.name ?? ''}
              </p>
              <ItemRow item={item} />
            </div>
          )
        })}
        {results.length > 0 && <div className="h-4" />}
      </div>
    </div>
  )
}
