// lib/mock-data.ts

export type ItemStatus = '보관중' | '출고예정' | '수리중'

export interface Item {
  id: string
  name: string
  brand: string
  location: string
  status: ItemStatus
  uniqueCode: string
  memo?: string
  photoUrl?: string
  inboundDate: string
  warehouseId: string
}

export interface Warehouse {
  id: string
  name: string
  companyId: string
}

export interface Company {
  id: string
  name: string
}

export const companies: Company[] = [
  { id: 'c1', name: '삼성전자 물류센터' },
  { id: 'c2', name: 'LG 서비스센터' },
  { id: 'c3', name: '현대중공업' },
]

// Mutable — managed in-memory for mock
let warehouses: Warehouse[] = [
  { id: 'w1', name: 'A동 창고', companyId: 'c1' },
  { id: 'w2', name: 'B동 창고', companyId: 'c1' },
  { id: 'w3', name: '외부 야적장', companyId: 'c1' },
  { id: 'w4', name: '1호 창고', companyId: 'c2' },
  { id: 'w5', name: '2호 창고', companyId: 'c2' },
  { id: 'w6', name: '메인 창고', companyId: 'c3' },
]

export const items: Item[] = [
  { id: 'i1', name: '레이저 커터', brand: 'Samsung', location: 'A-1', status: '보관중', uniqueCode: 'LC001', inboundDate: '2025-03-12', warehouseId: 'w1' },
  { id: 'i2', name: '용접기 MIG-500', brand: 'Lincoln Electric', location: 'B-3', status: '출고예정', uniqueCode: 'WM002', memo: '2026년 4월 말 출고 예정. 현장 담당자 확인 필요.', inboundDate: '2025-01-08', warehouseId: 'w1' },
  { id: 'i3', name: '드릴 프레스', brand: 'Bosch', location: 'A-4', status: '수리중', uniqueCode: 'DR003', memo: '모터 과열 수리 중', inboundDate: '2024-11-20', warehouseId: 'w1' },
  { id: 'i4', name: '에어 컴프레서', brand: 'Atlas Copco', location: 'A-2', status: '보관중', uniqueCode: 'AC004', inboundDate: '2025-02-14', warehouseId: 'w1' },
  { id: 'i5', name: 'CNC 밀링머신', brand: 'Haas', location: 'C-1', status: '보관중', uniqueCode: 'CM005', inboundDate: '2025-04-01', warehouseId: 'w1' },
  { id: 'i6', name: '유압 프레스', brand: 'Parker', location: 'D-2', status: '출고예정', uniqueCode: 'HP006', memo: '다음 주 A현장 출고', inboundDate: '2024-09-15', warehouseId: 'w2' },
  { id: 'i7', name: '산소 절단기', brand: 'Victor', location: 'A-1', status: '보관중', uniqueCode: 'OC007', inboundDate: '2025-01-22', warehouseId: 'w2' },
  { id: 'i8', name: '전동 지게차', brand: 'Toyota', location: 'E-1', status: '수리중', uniqueCode: 'FL008', memo: '배터리 교체 대기', inboundDate: '2024-06-10', warehouseId: 'w2' },
  { id: 'i9', name: '발전기 30kW', brand: 'Cummins', location: 'F-1', status: '보관중', uniqueCode: 'GN009', inboundDate: '2025-03-30', warehouseId: 'w3' },
  { id: 'i10', name: '이동식 크레인', brand: 'Liebherr', location: 'F-2', status: '보관중', uniqueCode: 'CR010', inboundDate: '2025-02-05', warehouseId: 'w3' },
  { id: 'i11', name: '레이저 레벨기', brand: 'Leica', location: 'A-1', status: '보관중', uniqueCode: 'LL011', inboundDate: '2025-04-10', warehouseId: 'w4' },
  { id: 'i12', name: '전동 공구세트', brand: 'DeWalt', location: 'B-1', status: '출고예정', uniqueCode: 'PT012', memo: '부산 현장 출고 예정', inboundDate: '2025-03-01', warehouseId: 'w4' },
]

export function getCompanyById(id: string): Company | undefined {
  return companies.find(c => c.id === id)
}

export function getWarehouseById(id: string): Warehouse | undefined {
  return warehouses.find(w => w.id === id)
}

export function getWarehousesByCompany(companyId: string): Warehouse[] {
  return warehouses.filter(w => w.companyId === companyId)
}

export function getItemsByWarehouse(warehouseId: string): Item[] {
  return items.filter(i => i.warehouseId === warehouseId)
}

export function getItemById(id: string): Item | undefined {
  return items.find(i => i.id === id)
}

export function getItemCountByStatus(warehouseId: string) {
  const warehouseItems = getItemsByWarehouse(warehouseId)
  return {
    total: warehouseItems.length,
    보관중: warehouseItems.filter(i => i.status === '보관중').length,
    출고예정: warehouseItems.filter(i => i.status === '출고예정').length,
    수리중: warehouseItems.filter(i => i.status === '수리중').length,
  }
}

// Mutations — for mock UI demo only
let nextWarehouseId = 7
export function addWarehouse(name: string, companyId: string): Warehouse {
  const warehouse: Warehouse = {
    id: `w${nextWarehouseId++}`,
    name,
    companyId,
  }
  warehouses = [...warehouses, warehouse]
  return warehouse
}
