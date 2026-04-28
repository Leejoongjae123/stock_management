// __tests__/item-utils.test.ts
import { describe, it, expect } from 'vitest'
import { filterItems, searchItems } from '../lib/item-utils'
import type { Item } from '../lib/mock-data'

const mockItems: Item[] = [
  { id: '1', name: '레이저 커터', brand: 'Samsung', location: 'A-1', status: '보관중', uniqueCode: 'LC001', inboundDate: '2025-01-01', warehouseId: 'w1' },
  { id: '2', name: '용접기', brand: 'Lincoln', location: 'B-2', status: '출고예정', uniqueCode: 'WM002', memo: '출고 예정', inboundDate: '2025-02-01', warehouseId: 'w1' },
  { id: '3', name: '드릴', brand: 'Bosch', location: 'A-3', status: '수리중', uniqueCode: 'DR003', inboundDate: '2025-03-01', warehouseId: 'w1' },
]

describe('filterItems', () => {
  it('전체 반환 — status가 null이면 모든 아이템 반환', () => {
    expect(filterItems(mockItems, null)).toHaveLength(3)
  })

  it('보관중만 반환', () => {
    const result = filterItems(mockItems, '보관중')
    expect(result).toHaveLength(1)
    expect(result[0].id).toBe('1')
  })

  it('출고예정만 반환', () => {
    const result = filterItems(mockItems, '출고예정')
    expect(result).toHaveLength(1)
    expect(result[0].id).toBe('2')
  })

  it('수리중만 반환', () => {
    const result = filterItems(mockItems, '수리중')
    expect(result).toHaveLength(1)
    expect(result[0].id).toBe('3')
  })
})

describe('searchItems', () => {
  it('빈 쿼리 — 모든 아이템 반환', () => {
    expect(searchItems(mockItems, '')).toHaveLength(3)
  })

  it('기구명으로 검색', () => {
    const result = searchItems(mockItems, '레이저')
    expect(result).toHaveLength(1)
    expect(result[0].id).toBe('1')
  })

  it('브랜드명으로 검색', () => {
    const result = searchItems(mockItems, 'bosch')
    expect(result).toHaveLength(1)
    expect(result[0].id).toBe('3')
  })

  it('고유번호로 검색', () => {
    const result = searchItems(mockItems, 'WM002')
    expect(result).toHaveLength(1)
    expect(result[0].id).toBe('2')
  })

  it('메모로 검색', () => {
    const result = searchItems(mockItems, '출고 예정')
    expect(result).toHaveLength(1)
    expect(result[0].id).toBe('2')
  })

  it('대소문자 구분 없이 검색', () => {
    const result = searchItems(mockItems, 'samsung')
    expect(result).toHaveLength(1)
    expect(result[0].id).toBe('1')
  })
})
