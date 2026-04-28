// components/warehouse/WarehouseCard.tsx
import Link from 'next/link'
import { Warehouse, ChevronRight } from 'lucide-react'
import type { Warehouse as WarehouseType } from '@/lib/mock-data'

interface WarehouseCardProps {
  warehouse: WarehouseType
  counts: { total: number; 보관중: number; 출고예정: number; 수리중: number }
}

export default function WarehouseCard({ warehouse, counts }: WarehouseCardProps) {
  return (
    <Link href={`/warehouse/${warehouse.id}`}>
      <div className="bg-white px-4 py-3.5 border-b border-zinc-200 last:border-b-0 active:bg-zinc-50 transition">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-zinc-100 rounded-lg flex items-center justify-center shrink-0">
              <Warehouse size={16} className="text-zinc-600" />
            </div>
            <div>
              <p className="font-semibold text-zinc-900 text-sm tracking-tight">{warehouse.name}</p>
              <p className="text-xs text-zinc-500">물건 {counts.total}개</p>
            </div>
          </div>
          <ChevronRight size={16} className="text-zinc-400" />
        </div>
        <div className="flex gap-2 mt-2.5 pl-12">
          {counts.보관중 > 0 && (
            <span className="text-[10px] px-2 py-0.5 bg-green-100 text-green-700 font-semibold">
              보관 {counts.보관중}
            </span>
          )}
          {counts.출고예정 > 0 && (
            <span className="text-[10px] px-2 py-0.5 bg-amber-100 text-amber-700 font-semibold">
              출고 {counts.출고예정}
            </span>
          )}
          {counts.수리중 > 0 && (
            <span className="text-[10px] px-2 py-0.5 bg-red-100 text-red-600 font-semibold">
              수리 {counts.수리중}
            </span>
          )}
        </div>
      </div>
    </Link>
  )
}
