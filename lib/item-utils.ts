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
