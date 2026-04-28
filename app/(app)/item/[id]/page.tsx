// app/(app)/item/[id]/page.tsx
import { notFound } from 'next/navigation'
import { Camera } from 'lucide-react'
import PageHeader from '@/components/layout/PageHeader'
import StatusBadge from '@/components/item/StatusBadge'
import { getItemById, getWarehouseById, getCompanyById } from '@/lib/mock-data'

const rowBg: Record<string, string> = {
  '보관중': 'border-green-200 bg-green-50',
  '출고예정': 'border-amber-200 bg-amber-50',
  '수리중': 'border-red-200 bg-red-50',
}

const memoColor: Record<string, string> = {
  '보관중': 'border-l-green-400 bg-green-50 text-green-800',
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
        <div className="w-full aspect-video bg-slate-100 rounded-2xl flex flex-col items-center justify-center gap-2 border border-slate-200">
          <Camera size={32} className="text-slate-300" />
          <p className="text-xs text-slate-400">사진 없음</p>
        </div>

        {/* 기구명 + 상태 */}
        <div className="flex items-start justify-between gap-3">
          <h2 className="text-xl font-bold text-slate-900 leading-tight">{item.name}</h2>
          <div className="shrink-0 mt-0.5">
            <StatusBadge status={item.status} />
          </div>
        </div>

        {/* 정보 카드 */}
        <div className={`rounded-2xl border p-4 flex flex-col gap-3 ${rowBg[item.status]}`}>
          {infoRows.map(row => (
            <div key={row.label} className="flex justify-between items-center">
              <span className="text-xs text-slate-500">{row.label}</span>
              <span className="text-sm font-semibold text-slate-900">{row.value}</span>
            </div>
          ))}
        </div>

        {/* 메모 */}
        {item.memo && (
          <div className={`border-l-4 rounded-r-xl px-4 py-3 text-sm ${memoColor[item.status]}`}>
            <p className="text-[11px] font-semibold uppercase tracking-wider mb-1 opacity-60">메모</p>
            {item.memo}
          </div>
        )}
      </div>
    </div>
  )
}
