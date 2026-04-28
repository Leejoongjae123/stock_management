// app/(app)/warehouse/[id]/page.tsx
'use client'

import { use, useState } from 'react'
import { notFound } from 'next/navigation'
import PageHeader from '@/components/layout/PageHeader'
import StatusFilterChips from '@/components/item/StatusFilterChips'
import ItemRow from '@/components/item/ItemRow'
import { getWarehouseById, getCompanyById, getItemsByWarehouse, getItemCountByStatus } from '@/lib/mock-data'
import { filterItems } from '@/lib/item-utils'
import type { ItemStatus } from '@/lib/mock-data'

export default function WarehousePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const warehouse = getWarehouseById(id)
  if (!warehouse) notFound()

  const company = getCompanyById(warehouse.companyId)
  const allItems = getItemsByWarehouse(id)
  const counts = getItemCountByStatus(id)
  const [filter, setFilter] = useState<ItemStatus | null>(null)
  const visibleItems = filterItems(allItems, filter)

  return (
    <div>
      <PageHeader
        title={warehouse.name}
        breadcrumb={company?.name}
      />
      <div className="px-4 py-3">
        <StatusFilterChips
          total={counts.total}
          counts={{ 출고예정: counts.출고예정, 수리중: counts.수리중 }}
          selected={filter}
          onChange={setFilter}
        />
      </div>
      <div className="px-4 flex flex-col gap-2 pb-4">
        {visibleItems.length === 0 ? (
          <p className="text-center text-sm text-slate-400 py-10">해당 상태의 물건이 없습니다</p>
        ) : (
          visibleItems.map(item => <ItemRow key={item.id} item={item} />)
        )}
      </div>
    </div>
  )
}
