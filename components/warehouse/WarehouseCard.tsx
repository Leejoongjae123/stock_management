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
      <div className="bg-white border border-slate-100 rounded-2xl p-4 active:bg-slate-50 transition">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-green-50 rounded-xl flex items-center justify-center shrink-0">
              <Warehouse size={18} className="text-green-600" />
            </div>
            <div>
              <p className="font-semibold text-slate-900 text-sm">{warehouse.name}</p>
              <p className="text-xs text-slate-400">물건 {counts.total}개</p>
            </div>
          </div>
          <ChevronRight size={18} className="text-slate-300" />
        </div>
        <div className="flex gap-1.5 flex-wrap">
          {counts.보관중 > 0 && (
            <span className="text-[11px] px-2 py-0.5 rounded-full bg-green-100 text-green-700 font-medium">
              보관중 {counts.보관중}
            </span>
          )}
          {counts.출고예정 > 0 && (
            <span className="text-[11px] px-2 py-0.5 rounded-full bg-amber-100 text-amber-700 font-medium">
              출고예정 {counts.출고예정}
            </span>
          )}
          {counts.수리중 > 0 && (
            <span className="text-[11px] px-2 py-0.5 rounded-full bg-red-100 text-red-600 font-medium">
              수리중 {counts.수리중}
            </span>
          )}
        </div>
      </div>
    </Link>
  )
}
