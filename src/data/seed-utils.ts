const DAY_MS = 24 * 60 * 60 * 1000

/** ISO date string for `days` days (plus optional hours) before now. */
export function daysAgo(days: number, hours = 0): string {
  return new Date(Date.now() - days * DAY_MS - hours * 60 * 60 * 1000).toISOString()
}

export function unsplash(id: string): string {
  return `https://images.unsplash.com/photo-${id}?w=1200&q=80`
}
