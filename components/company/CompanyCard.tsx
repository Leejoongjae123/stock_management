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
      <div className="flex items-center gap-3 bg-white border border-slate-100 rounded-2xl p-4 active:bg-slate-50 transition">
        <div className="w-11 h-11 bg-green-50 rounded-xl flex items-center justify-center shrink-0">
          <Building2 size={20} className="text-green-600" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="font-semibold text-slate-900 text-sm truncate">{company.name}</p>
          <p className="text-xs text-slate-400 mt-0.5">창고 {warehouseCount}개 · 물건 {itemCount}개</p>
        </div>
        <ChevronRight size={18} className="text-slate-300 shrink-0" />
      </div>
    </Link>
  )
}
