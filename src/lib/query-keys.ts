import type { PropertyFilters } from "@/types"

/** Central TanStack Query key factory. */
export const queryKeys = {
  properties: {
    all: ["properties"] as const,
    list: (filters: PropertyFilters) => ["properties", "list", filters] as const,
    detail: (id: string) => ["properties", "detail", id] as const,
    featured: (limit: number) => ["properties", "featured", limit] as const,
    latest: (limit: number) => ["properties", "latest", limit] as const,
    similar: (id: string) => ["properties", "similar", id] as const,
    agent: (agentId: string) => ["properties", "agent", agentId] as const,
    admin: ["properties", "admin"] as const,
    cities: ["properties", "cities"] as const,
  },
  amenities: ["amenities"] as const,
  categories: {
    all: ["categories"] as const,
    list: (activeOnly: boolean) => ["categories", { activeOnly }] as const,
  },
  inquiries: {
    all: ["inquiries"] as const,
    agent: (agentId: string) => ["inquiries", "agent", agentId] as const,
    admin: ["inquiries", "admin"] as const,
  },
  favorites: {
    all: ["favorites"] as const,
    ids: (userId: string) => ["favorites", "ids", userId] as const,
    list: (userId: string) => ["favorites", "list", userId] as const,
  },
  profiles: {
    all: ["profiles"] as const,
    detail: (id: string) => ["profiles", "detail", id] as const,
    list: ["profiles", "list"] as const,
  },
  stats: {
    all: ["stats"] as const,
    agent: (agentId: string) => ["stats", "agent", agentId] as const,
    platform: ["stats", "platform"] as const,
  },
  auth: {
    currentUser: (userId: string | null) => ["auth", "current-user", userId] as const,
  },
}
