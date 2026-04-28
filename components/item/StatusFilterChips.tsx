// components/item/StatusFilterChips.tsx
'use client'

import type { ItemStatus } from '@/lib/mock-data'

interface StatusFilterChipsProps {
  total: number
  counts: { 출고예정: number; 수리중: number }
  selected: ItemStatus | null
  onChange: (status: ItemStatus | null) => void
}

export default function StatusFilterChips({ total, counts, selected, onChange }: StatusFilterChipsProps) {
  const chips: { label: string; value: ItemStatus | null; count: number }[] = [
    { label: '전체', value: null, count: total },
    { label: '출고예정', value: '출고예정', count: counts.출고예정 },
    { label: '수리중', value: '수리중', count: counts.수리중 },
  ]

  return (
    <div className="flex gap-1.5 overflow-x-auto no-scrollbar">
      {chips.map(chip => {
        const active = selected === chip.value
        return (
          <button
            key={chip.label}
            onClick={() => onChange(chip.value)}
            className={`flex-shrink-0 flex items-center gap-1 px-3 py-1.5 text-xs font-semibold tracking-tight border transition ${
              active
                ? 'bg-zinc-900 text-white border-zinc-900'
                : 'bg-white text-zinc-600 border-zinc-300 hover:border-zinc-900'
            }`}
          >
            {chip.label}
            <span className={`text-[10px] font-normal ${active ? 'text-zinc-400' : 'text-zinc-400'}`}>
              {chip.count}
            </span>
          </button>
        )
      })}
    </div>
  )
}
