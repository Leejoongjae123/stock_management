import type { ItemStatus } from '@/lib/mock-data'

const statusConfig: Record<ItemStatus, { bg: string; text: string; dot: string }> = {
  '보관중': { bg: 'bg-green-50', text: 'text-green-700', dot: 'bg-green-500' },
  '출고예정': { bg: 'bg-amber-50', text: 'text-amber-700', dot: 'bg-amber-500' },
  '수리중': { bg: 'bg-red-50', text: 'text-red-600', dot: 'bg-red-500' },
}

export default function StatusBadge({ status }: { status: ItemStatus }) {
  const { bg, text, dot } = statusConfig[status]
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 ${bg} ${text} text-[11px] font-semibold tracking-tight`}>
      <span className={`w-1.5 h-1.5 rounded-full ${dot}`} />
      {status}
    </span>
  )
}
