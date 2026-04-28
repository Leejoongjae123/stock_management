// app/(app)/company/[id]/page.tsx
import { notFound } from 'next/navigation'
import PageHeader from '@/components/layout/PageHeader'
import WarehouseCard from '@/components/warehouse/WarehouseCard'
import { getCompanyById, getWarehousesByCompany, getItemCountByStatus } from '@/lib/mock-data'

export default async function CompanyPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const company = getCompanyById(id)
  if (!company) notFound()

  const warehouses = getWarehousesByCompany(id)

  return (
    <div>
      <PageHeader title="창고 목록" breadcrumb={company.name} />
      <div className="px-4 py-4 flex flex-col gap-3">
        {warehouses.map(warehouse => (
          <WarehouseCard
            key={warehouse.id}
            warehouse={warehouse}
            counts={getItemCountByStatus(warehouse.id)}
          />
        ))}
      </div>
    </div>
  )
}
