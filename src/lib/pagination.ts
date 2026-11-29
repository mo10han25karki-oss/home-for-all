/** Page numbers to show, with "ellipsis" gaps, e.g. [1, "ellipsis", 4, 5, 6, "ellipsis", 10]. */
export function getPageItems(current: number, total: number): (number | "ellipsis")[] {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1)
  const pages = new Set([1, total, current - 1, current, current + 1])
  const sorted = [...pages].filter((page) => page >= 1 && page <= total).sort((a, b) => a - b)
  const items: (number | "ellipsis")[] = []
  sorted.forEach((page, index) => {
    if (index > 0 && page - sorted[index - 1] > 1) items.push("ellipsis")
    items.push(page)
  })
  return items
}
