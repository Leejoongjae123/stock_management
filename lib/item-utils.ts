// lib/item-utils.ts
import type { Item, ItemStatus } from './mock-data'

export function filterItems(items: Item[], status: ItemStatus | null): Item[] {
  if (!status) return items
  return items.filter(item => item.status === status)
}

export function searchItems(items: Item[], query: string): Item[] {
  const q = query.trim().toLowerCase()
  if (!q) return items
  return items.filter(item =>
    item.name.toLowerCase().includes(q) ||
    item.brand.toLowerCase().includes(q) ||
    item.uniqueCode.toLowerCase().includes(q) ||
    (item.memo?.toLowerCase().includes(q) ?? false)
  )
}

export interface FilterOptions {
  query?: string
  status?: ItemStatus | null
  brand?: string | null
  location?: string | null
  dateFrom?: string | null
  dateTo?: string | null
  hasMemo?: boolean
  outboundOnly?: boolean
}

export function filterItemsAdvanced(items: Item[], options: FilterOptions): Item[] {
  let result = [...items]

  // Keyword search
  if (options.query?.trim()) {
    const q = options.query.trim().toLowerCase()
    result = result.filter(item =>
      item.name.toLowerCase().includes(q) ||
      item.brand.toLowerCase().includes(q) ||
      item.uniqueCode.toLowerCase().includes(q) ||
      (item.memo?.toLowerCase().includes(q) ?? false)
    )
  }

  // Status filter (보관중 / 출고예정 / 수리중)
  if (options.status) {
    result = result.filter(item => item.status === options.status)
  }

  // Brand filter
  if (options.brand) {
    result = result.filter(item => item.brand === options.brand)
  }

  // Location filter
  if (options.location) {
    result = result.filter(item => item.location === options.location)
  }

  // Date range filter
  if (options.dateFrom) {
    result = result.filter(item => item.inboundDate >= options.dateFrom!)
  }
  if (options.dateTo) {
    result = result.filter(item => item.inboundDate <= options.dateTo!)
  }

  // Memo filter
  if (options.hasMemo) {
    result = result.filter(item => !!item.memo && item.memo.trim().length > 0)
  }

  // Outbound this month (items with 출고예정 status)
  if (options.outboundOnly) {
    result = result.filter(item => item.status === '출고예정')
  }

  return result
}

export function getUniqueBrands(items: Item[]): string[] {
  return [...new Set(items.map(i => i.brand))].sort()
}

export function getUniqueLocations(items: Item[]): string[] {
  return [...new Set(items.map(i => i.location))].sort()
}

export function getDateRange(items: Item[]): { min: string; max: string } {
  if (items.length === 0) return { min: '', max: '' }
  const dates = items.map(i => i.inboundDate)
  return { min: dates.reduce((a, b) => a < b ? a : b), max: dates.reduce((a, b) => a > b ? a : b) }
}
