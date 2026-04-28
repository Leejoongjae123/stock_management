// components/company/CompanyCard.tsx
import Link from 'next/link'
import { Building2, ChevronRight } from 'lucide-react'
import type { Company } from '@/lib/mock-data'

interface CompanyCardProps {
  company: Company
  warehouseCount: number
  itemCount: number
}

export default function CompanyCard({ company, warehouseCount, itemCount }: CompanyCardProps) {
  return (
    <Link href={`/company/${company.id}`}>
      <div className="flex items-center gap-3 bg-white px-4 py-3 border-b border-zinc-200 last:border-b-0 active:bg-zinc-50 transition">
        <div className="w-9 h-9 bg-zinc-100 rounded-lg flex items-center justify-center shrink-0">
          <Building2 size={17} className="text-zinc-600" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold text-zinc-900 truncate tracking-tight">{company.name}</p>
          <p className="text-xs text-zinc-500 mt-0.5">창고 {warehouseCount}개 · 물건 {itemCount}개</p>
        </div>
        <ChevronRight size={16} className="text-zinc-400 shrink-0" />
      </div>
    </Link>
  )
}
