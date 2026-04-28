import type { ItemStatus } from '@/lib/mock-data'

const statusConfig: Record<ItemStatus, { bg: string; text: string; label: string }> = {
  '보관중': { bg: 'bg-green-100', text: 'text-green-700', label: '보관중' },
  '출고예정': { bg: 'bg-amber-100', text: 'text-amber-700', label: '출고예정' },
  '수리중': { bg: 'bg-red-100', text: 'text-red-600', label: '수리중' },
}

export default function StatusBadge({ status }: { status: ItemStatus }) {
  const { bg, text, label } = statusConfig[status]
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${bg} ${text}`}>
      {label}
    </span>
  )
}
