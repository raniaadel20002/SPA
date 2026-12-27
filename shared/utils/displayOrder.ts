export interface OrderableItem {
  displayOrder?: number | null
}

/**
 * Sorts items ascending by displayOrder while preserving backend order for ties.
 */
export function sortByDisplayOrder<T extends OrderableItem>(
  items: ReadonlyArray<T>
): T[] {
  return [...items].sort((a, b) => {
    const aOrder =
      typeof a.displayOrder === 'number' && Number.isFinite(a.displayOrder)
        ? a.displayOrder
        : Number.MAX_SAFE_INTEGER
    const bOrder =
      typeof b.displayOrder === 'number' && Number.isFinite(b.displayOrder)
        ? b.displayOrder
        : Number.MAX_SAFE_INTEGER
    return aOrder - bOrder
  })
}

export function getNextDisplayOrder(
  items: ReadonlyArray<OrderableItem>
): number {
  const maxOrder = items.reduce((max, item) => {
    if (typeof item.displayOrder === 'number' && item.displayOrder > max) {
      return item.displayOrder
    }
    return max
  }, 0)

  return maxOrder + 1
}

export function parseDisplayOrderInput(raw: string): number | null {
  const trimmed = raw.trim()
  if (!trimmed) return null
  const parsed = Number(trimmed)
  if (!Number.isInteger(parsed) || parsed < 0) {
    return null
  }
  return parsed
}

export function formatDisplayOrderOrdinal(order?: number | null): string {
  if (typeof order !== 'number' || !Number.isInteger(order) || order < 0) {
    return '—'
  }
  if (order === 0) {
    return '#0'
  }

  const mod100 = order % 100
  if (mod100 >= 11 && mod100 <= 13) {
    return `${order}th`
  }

  switch (order % 10) {
    case 1:
      return `${order}st`
    case 2:
      return `${order}nd`
    case 3:
      return `${order}rd`
    default:
      return `${order}th`
  }
}
