// components/item/ItemRow.tsx
import Link from 'next/link'
import StatusBadge from './StatusBadge'
import type { Item } from '@/lib/mock-data'

const rowBg: Record<string, string> = {
  '보관중': 'bg-white border-slate-100',
  '출고예정': 'bg-amber-50 border-amber-200',
  '수리중': 'bg-red-50 border-red-200',
}

export default function ItemRow({ item }: { item: Item }) {
  return (
    <Link href={`/item/${item.id}`}>
      <div className={`flex items-center justify-between px-4 py-3.5 rounded-2xl border ${rowBg[item.status]} active:opacity-70 transition`}>
        <div className="min-w-0 mr-3">
          <p className={`font-semibold text-sm truncate ${item.status !== '보관중' ? 'text-slate-800' : 'text-slate-900'}`}>
            {item.name}
          </p>
          <p className="text-xs text-slate-400 truncate mt-0.5">
            {item.brand} · {item.location} · #{item.uniqueCode}
          </p>
        </div>
        <StatusBadge status={item.status} />
      </div>
    </Link>
  )
}
