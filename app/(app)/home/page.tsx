// app/(app)/home/page.tsx
import CompanyCard from '@/components/company/CompanyCard'
import { companies, getWarehousesByCompany, getItemsByWarehouse } from '@/lib/mock-data'

export default function HomePage() {
  return (
    <div>
      <div className="bg-white border-b border-zinc-200 px-4 pt-6 pb-4">
        <p className="text-[10px] font-semibold text-zinc-500 uppercase tracking-wider">내 회사 목록</p>
        <h1 className="text-xl font-bold text-zinc-900 mt-1 tracking-tight">창고 관리</h1>
      </div>
      <div className="bg-white">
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
