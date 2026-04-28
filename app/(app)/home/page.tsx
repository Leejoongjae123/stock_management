// app/(app)/home/page.tsx
import CompanyCard from '@/components/company/CompanyCard'
import { companies, getWarehousesByCompany, getItemsByWarehouse } from '@/lib/mock-data'

export default function HomePage() {
  return (
    <div className="px-4 py-5">
      <div className="mb-5">
        <h2 className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-0.5">내 회사 목록</h2>
        <p className="text-xl font-bold text-slate-900">창고 관리</p>
      </div>
      <div className="flex flex-col gap-3">
        {companies.map(company => {
          const warehouses = getWarehousesByCompany(company.id)
          const itemCount = warehouses.reduce(
            (sum, w) => sum + getItemsByWarehouse(w.id).length,
            0
          )
          return (
            <CompanyCard
              key={company.id}
              company={company}
              warehouseCount={warehouses.length}
              itemCount={itemCount}
            />
          )
        })}
      </div>
    </div>
  )
}
