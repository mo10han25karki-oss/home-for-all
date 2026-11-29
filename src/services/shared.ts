import { ApiError } from "@/lib/errors"
import type { Database } from "@/lib/mock-db"
import type { Paginated, Profile, Property, PropertyWithDetails } from "@/types"

/** Loads the acting user from the stored profiles. Throws if missing. */
export function requireActor(db: Database, actorId: string | null | undefined): Profile {
  if (!actorId) throw new ApiError("UNAUTHENTICATED", "Please log in to continue.")
  const actor = db.profiles.find((profile) => profile.id === actorId)
  if (!actor) throw new ApiError("UNAUTHENTICATED", "Your session is no longer valid. Please log in again.")
  return actor
}

export function findPropertyOrThrow(db: Database, id: string): Property {
  const property = db.properties.find((item) => item.id === id)
  if (!property) throw new ApiError("NOT_FOUND", "Property not found.")
  return property
}

/** Joins images, amenities and agent. Returns new objects (safe to mutate). */
export function withDetails(db: Database, property: Property): PropertyWithDetails {
  const images = db.propertyImages
    .filter((image) => image.propertyId === property.id)
    .sort((a, b) => a.sortOrder - b.sortOrder)
    .map((image) => ({ ...image }))
  const amenityIds = new Set(
    db.propertyAmenities
      .filter((link) => link.propertyId === property.id)
      .map((link) => link.amenityId)
  )
  const amenities = db.amenities
    .filter((amenity) => amenityIds.has(amenity.id))
    .map((amenity) => ({ ...amenity }))
  const agent = db.profiles.find((profile) => profile.id === property.agentId)
  return {
    ...property,
    images,
    amenities,
    agent: agent ? { ...agent } : null,
    primaryImage: images.find((image) => image.isPrimary) ?? images[0] ?? null,
  }
}

export function paginate<T>(items: T[], page: number, pageSize: number): Paginated<T> {
  const safeSize = Math.max(1, Math.floor(pageSize))
  const totalPages = Math.max(1, Math.ceil(items.length / safeSize))
  const safePage = Math.min(Math.max(1, Math.floor(page)), totalPages)
  const start = (safePage - 1) * safeSize
  return {
    items: items.slice(start, start + safeSize),
    total: items.length,
    page: safePage,
    pageSize: safeSize,
    totalPages,
  }
}

export function byNewest<T extends { createdAt: string }>(a: T, b: T): number {
  return b.createdAt.localeCompare(a.createdAt)
}
