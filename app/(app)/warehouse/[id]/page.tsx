// app/(app)/warehouse/[id]/page.tsx
'use client'

import { use, useState, useMemo } from 'react'
import { notFound } from 'next/navigation'
import PageHeader from '@/components/layout/PageHeader'
import ItemFilters from '@/components/item/ItemFilters'
import ItemRow from '@/components/item/ItemRow'
import { getWarehouseById, getCompanyById, getItemsByWarehouse } from '@/lib/mock-data'
import { filterItemsAdvanced, type FilterOptions } from '@/lib/item-utils'

export default function WarehousePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const warehouse = getWarehouseById(id)
  if (!warehouse) notFound()

  const company = getCompanyById(warehouse.companyId)
  const allItems = getItemsByWarehouse(id)
  const [filters, setFilters] = useState<FilterOptions>({})

  const visibleItems = useMemo(() => {
    return filterItemsAdvanced(allItems, filters)
  }, [allItems, filters])

  return (
    <div>
      <PageHeader
        title={warehouse.name}
        breadcrumb={company?.name}
      />
      <ItemFilters
        items={allItems}
        filters={filters}
        onChange={setFilters}
      />
      <div className="bg-white">
        <div className="px-4 py-2 border-b border-zinc-200">
          <p className="text-[11px] text-zinc-500">
            {visibleItems.length > 0 ? `${visibleItems.length}개 물건` : '결과 없음'}
          </p>
        </div>
        {visibleItems.length === 0 ? (
          <p className="text-center text-sm text-zinc-400 py-16">조건에 맞는 물건이 없습니다</p>
        ) : (
          visibleItems.map(item => <ItemRow key={item.id} item={item} />)
        )}
        {visibleItems.length > 0 && <div className="h-4" />}
      </div>
    </div>
  )
}
