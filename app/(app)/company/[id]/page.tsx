// app/(app)/company/[id]/page.tsx
import { notFound } from 'next/navigation'
import Link from 'next/link'
import PageHeader from '@/components/layout/PageHeader'
import WarehouseCard from '@/components/warehouse/WarehouseCard'
import { getCompanyById, getWarehousesByCompany, getItemCountByStatus } from '@/lib/mock-data'
import { Plus } from 'lucide-react'

export default async function CompanyPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const company = getCompanyById(id)
  if (!company) notFound()

  const warehouses = getWarehousesByCompany(id)

  return (
    <div>
      <PageHeader
        title="창고 목록"
        breadcrumb={company.name}
        rightElement={
          <Link
            href={`/company/${id}/add`}
            className="flex items-center justify-center w-8 h-8 bg-zinc-900 text-white rounded-lg active:bg-zinc-700 transition"
          >
            <Plus size={16} strokeWidth={2.5} />
          </Link>
        }
      />
      <div className="bg-white">
        {warehouses.map(warehouse => (
          <WarehouseCard
            key={warehouse.id}
            warehouse={warehouse}
            counts={getItemCountByStatus(warehouse.id)}
          />
        ))}
        {warehouses.length === 0 && (
          <div className="py-16 text-center">
            <p className="text-sm text-zinc-400">등록된 창고가 없습니다</p>
          </div>
        )}
      </div>
    </div>
  )
}
