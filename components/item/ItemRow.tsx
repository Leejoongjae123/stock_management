// components/item/ItemRow.tsx
import Link from 'next/link'
import StatusBadge from './StatusBadge'
import type { Item } from '@/lib/mock-data'

const rowBg: Record<string, string> = {
  '보관중': 'bg-white',
  '출고예정': 'bg-amber-50/70',
  '수리중': 'bg-red-50/70',
}

export default function ItemRow({ item }: { item: Item }) {
  return (
    <Link href={`/item/${item.id}`}>
      <div className={`flex items-center justify-between px-4 py-3.5 border-b border-zinc-200 last:border-b-0 ${rowBg[item.status]} active:opacity-60 transition`}>
        <div className="min-w-0 mr-3">
          <p className="text-sm font-semibold text-zinc-900 truncate tracking-tight">
            {item.name}
          </p>
          <p className="text-xs text-zinc-500 truncate mt-0.5">
            {item.brand} · {item.location} · #{item.uniqueCode}
          </p>
        </div>
        <div className="shrink-0 ml-2">
          <StatusBadge status={item.status} />
        </div>
      </div>
    </Link>
  )
}
