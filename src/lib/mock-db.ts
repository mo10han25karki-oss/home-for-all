/**
 * A tiny fake database that lives in the browser's localStorage.
 *
 * Every service in src/services reads from and writes to this module, so the
 * rest of the app never touches localStorage directly. To move to a real
 * backend later, replace the service implementations — the UI and hooks can
 * stay as they are.
 */
import {
  seedAmenities,
  seedCategories,
  seedCredentials,
  seedFavorites,
  seedInquiries,
  seedProfiles,
  seedProperties,
  seedPropertyAmenities,
  seedPropertyImages,
} from "@/data"
import { ApiError } from "@/lib/errors"
import type {
  Amenity,
  Category,
  Favorite,
  Inquiry,
  MockCredential,
  Profile,
  Property,
  PropertyAmenity,
  PropertyImage,
} from "@/types"

export interface Database {
  profiles: Profile[]
  credentials: MockCredential[]
  properties: Property[]
  propertyImages: PropertyImage[]
  amenities: Amenity[]
  propertyAmenities: PropertyAmenity[]
  categories: Category[]
  inquiries: Inquiry[]
  favorites: Favorite[]
}

export const DB_STORAGE_KEY = "hfa-db-v3"

const TABLES: (keyof Database)[] = [
  "profiles",
  "credentials",
  "properties",
  "propertyImages",
  "amenities",
  "propertyAmenities",
  "categories",
  "inquiries",
  "favorites",
]

function createSeedDb(): Database {
  return structuredClone({
    profiles: seedProfiles,
    credentials: seedCredentials,
    properties: seedProperties,
    propertyImages: seedPropertyImages,
    amenities: seedAmenities,
    propertyAmenities: seedPropertyAmenities,
    categories: seedCategories,
    inquiries: seedInquiries,
    favorites: seedFavorites,
  })
}

function isDatabase(value: unknown): value is Database {
  if (typeof value !== "object" || value === null) return false
  const record = value as Record<string, unknown>
  return TABLES.every((table) => Array.isArray(record[table]))
}

function isQuotaError(error: unknown): boolean {
  return (
    error instanceof DOMException &&
    (error.name === "QuotaExceededError" ||
      error.name === "NS_ERROR_DOM_QUOTA_REACHED")
  )
}

function persist(db: Database): void {
  try {
    localStorage.setItem(DB_STORAGE_KEY, JSON.stringify(db))
  } catch (error) {
    if (isQuotaError(error)) {
      throw new ApiError(
        "STORAGE_FULL",
        "Browser storage is full. Try smaller or fewer images, or reset the demo data."
      )
    }
    throw error
  }
}

/**
 * Returns a fresh deep copy of the whole database. Callers may mutate the
 * copy freely and save it with writeDb().
 */
export function readDb(): Database {
  const raw = localStorage.getItem(DB_STORAGE_KEY)
  if (raw) {
    try {
      const parsed: unknown = JSON.parse(raw)
      if (isDatabase(parsed)) return parsed
    } catch {
      // Corrupted data: fall through and re-seed.
    }
  }
  const seeded = createSeedDb()
  persist(seeded)
  return seeded
}

/** Saves the whole database. Call after every change. */
export function writeDb(db: Database): void {
  persist(db)
}

/** Restores the original demo data. */
export function resetDb(): Database {
  const seeded = createSeedDb()
  persist(seeded)
  return seeded
}

/** Simulated network latency (random 250–600 ms by default). */
export function delay(ms: number = 250 + Math.floor(Math.random() * 350)): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

export function createId(): string {
  return crypto.randomUUID()
}

export function nowIso(): string {
  return new Date().toISOString()
}
