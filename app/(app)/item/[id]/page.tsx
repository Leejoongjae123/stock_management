// app/(app)/item/[id]/page.tsx
import { notFound } from 'next/navigation'
import { Camera } from 'lucide-react'
import PageHeader from '@/components/layout/PageHeader'
import StatusBadge from '@/components/item/StatusBadge'
import { getItemById, getWarehouseById, getCompanyById } from '@/lib/mock-data'

const rowBg: Record<string, string> = {
  '보관중': 'border-zinc-200 bg-white',
  '출고예정': 'border-amber-200 bg-amber-50/50',
  '수리중': 'border-red-200 bg-red-50/50',
}

const memoColor: Record<string, string> = {
  '보관중': 'border-l-zinc-400 bg-zinc-50 text-zinc-800',
  '출고예정': 'border-l-amber-400 bg-amber-50 text-amber-800',
  '수리중': 'border-l-red-400 bg-red-50 text-red-800',
}

export default async function ItemDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const item = getItemById(id)
  if (!item) notFound()

  const warehouse = getWarehouseById(item.warehouseId)
  const company = getCompanyById(warehouse?.companyId ?? '')

  const infoRows = [
    { label: '고유번호', value: `#${item.uniqueCode}` },
    { label: '브랜드', value: item.brand },
    { label: '위치', value: `${warehouse?.name ?? ''} · ${item.location}` },
    { label: '소속 회사', value: company?.name ?? '-' },
    { label: '입고일', value: item.inboundDate },
  ]

  return (
    <div>
      <PageHeader title="물건 상세" breadcrumb={warehouse?.name} />
      <div className="px-4 py-4 flex flex-col gap-4">
        {/* 사진 영역 */}
        <div className="w-full aspect-video bg-zinc-100 border border-zinc-200 flex flex-col items-center justify-center gap-2">
          <Camera size={28} className="text-zinc-300" />
          <p className="text-xs text-zinc-400">사진 없음</p>
        </div>

        {/* 기구명 + 상태 */}
        <div className="flex items-start justify-between gap-3">
          <h2 className="text-lg font-bold text-zinc-900 leading-tight tracking-tight">{item.name}</h2>
          <div className="shrink-0 mt-0.5">
            <StatusBadge status={item.status} />
          </div>
        </div>

        {/* 정보 카드 */}
        <div className={`border border-zinc-200 ${rowBg[item.status]}`}>
          {infoRows.map((row, i) => (
            <div key={row.label} className={`flex justify-between items-center px-4 py-2.5 ${i > 0 ? 'border-t border-zinc-200' : ''}`}>
              <span className="text-xs text-zinc-500">{row.label}</span>
              <span className="text-sm font-semibold text-zinc-900">{row.value}</span>
            </div>
          ))}
        </div>

        {/* 메모 */}
        {item.memo && (
          <div className={`border-l-4 px-4 py-3 text-sm ${memoColor[item.status]}`}>
            <p className="text-[10px] font-semibold uppercase tracking-wider mb-1 opacity-60">메모</p>
            {item.memo}
          </div>
        )}
      </div>
    </div>
  )
}
