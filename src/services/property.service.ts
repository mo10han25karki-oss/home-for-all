import { ApiError } from "@/lib/errors"
import { createId, delay, nowIso, readDb, writeDb, type Database } from "@/lib/mock-db"
import {
  canApproveProperty,
  canChangePropertyStatus,
  canCreateProperty,
  canManageProperty,
  isAdmin,
} from "@/lib/permissions"
import {
  newImagesSchema,
  propertyFormSchema,
  propertyStatusSchema,
  type PropertyFormValues,
} from "@/schemas/property.schema"
import { validate } from "@/schemas/validate"
import type {
  Paginated,
  Property,
  PropertyFilters,
  PropertyImage,
  PropertyStatus,
  PropertyWithDetails,
} from "@/types"

import { byNewest, findPropertyOrThrow, paginate, requireActor, withDetails } from "./shared"

export const DEFAULT_PAGE_SIZE = 9

export interface NewPropertyImage {
  /** Remote URL or data URL */
  url: string
  alt: string
}

// ---------------------------------------------------------------------------
// Pure helpers (exported for tests)
// ---------------------------------------------------------------------------

/** Filters and sorts properties. Does not check status. */
export function applyPropertyFilters(properties: Property[], filters: PropertyFilters): Property[] {
  const search = filters.search?.trim().toLowerCase()
  const city = filters.city?.trim().toLowerCase()

  const result = properties.filter((property) => {
    if (search) {
      const haystack = [property.title, property.address, property.city, property.district]
        .join(" ")
        .toLowerCase()
      if (!haystack.includes(search)) return false
    }
    if (city && property.city.toLowerCase() !== city) return false
    if (filters.propertyType && property.propertyType !== filters.propertyType) return false
    if (filters.listingType && property.listingType !== filters.listingType) return false
    if (filters.minPrice !== undefined && property.price < filters.minPrice) return false
    if (filters.maxPrice !== undefined && property.price > filters.maxPrice) return false
    if (filters.minBedrooms !== undefined && property.bedrooms < filters.minBedrooms) return false
    if (filters.minBathrooms !== undefined && property.bathrooms < filters.minBathrooms) return false
    if (filters.minArea !== undefined && property.areaSqm < filters.minArea) return false
    if (filters.maxArea !== undefined && property.areaSqm > filters.maxArea) return false
    return true
  })

  switch (filters.sort ?? "newest") {
    case "price_asc":
      return result.sort((a, b) => a.price - b.price)
    case "price_desc":
      return result.sort((a, b) => b.price - a.price)
    default:
      return result.sort(byNewest)
  }
}

function activeOnly(db: Database): Property[] {
  return db.properties.filter((property) => property.status === "active")
}

function setAmenities(db: Database, propertyId: string, amenityIds: string[]): void {
  const valid = new Set(db.amenities.map((amenity) => amenity.id))
  db.propertyAmenities = db.propertyAmenities.filter((link) => link.propertyId !== propertyId)
  for (const amenityId of new Set(amenityIds)) {
    if (!valid.has(amenityId)) throw new ApiError("VALIDATION", "Unknown amenity selected.")
    db.propertyAmenities.push({ propertyId, amenityId })
  }
}

function appendImages(db: Database, propertyId: string, images: NewPropertyImage[]): void {
  const existing = db.propertyImages.filter((image) => image.propertyId === propertyId)
  let sortOrder = existing.reduce((max, image) => Math.max(max, image.sortOrder), -1) + 1
  let hasPrimary = existing.some((image) => image.isPrimary)
  for (const image of images) {
    db.propertyImages.push({
      id: createId(),
      propertyId,
      url: image.url,
      alt: image.alt,
      isPrimary: !hasPrimary,
      sortOrder: sortOrder++,
    })
    hasPrimary = true
  }
}

function requireManage(db: Database, actorId: string, propertyId: string): Property {
  const actor = requireActor(db, actorId)
  const property = findPropertyOrThrow(db, propertyId)
  if (!canManageProperty(actor, property)) {
    throw new ApiError("FORBIDDEN", "You can only manage your own listings.")
  }
  return property
}

// ---------------------------------------------------------------------------
// Public queries
// ---------------------------------------------------------------------------

/** Public search: only active listings. */
export async function listProperties(
  filters: PropertyFilters = {}
): Promise<Paginated<PropertyWithDetails>> {
  await delay()
  const db = readDb()
  const filtered = applyPropertyFilters(activeOnly(db), filters)
  const page = paginate(filtered, filters.page ?? 1, filters.pageSize ?? DEFAULT_PAGE_SIZE)
  return { ...page, items: page.items.map((property) => withDetails(db, property)) }
}

/**
 * Returns a property by id. Non-active listings are only visible to their
 * owning agent or an admin.
 */
export async function getPropertyById(
  id: string,
  viewerId?: string | null
): Promise<PropertyWithDetails> {
  await delay()
  const db = readDb()
  const property = findPropertyOrThrow(db, id)
  if (property.status !== "active") {
    const viewer = viewerId ? db.profiles.find((profile) => profile.id === viewerId) : undefined
    if (!canManageProperty(viewer ?? null, property)) {
      throw new ApiError("NOT_FOUND", "Property not found.")
    }
  }
  return withDetails(db, property)
}

export async function getFeaturedProperties(limit = 6): Promise<PropertyWithDetails[]> {
  await delay()
  const db = readDb()
  return activeOnly(db)
    .filter((property) => property.isFeatured)
    .sort(byNewest)
    .slice(0, limit)
    .map((property) => withDetails(db, property))
}

export async function getLatestProperties(limit = 6): Promise<PropertyWithDetails[]> {
  await delay()
  const db = readDb()
  return activeOnly(db)
    .sort(byNewest)
    .slice(0, limit)
    .map((property) => withDetails(db, property))
}

export async function getSimilarProperties(
  property: Pick<Property, "id" | "city" | "propertyType">,
  limit = 3
): Promise<PropertyWithDetails[]> {
  await delay()
  const db = readDb()
  return activeOnly(db)
    .filter(
      (item) =>
        item.id !== property.id &&
        (item.city === property.city || item.propertyType === property.propertyType)
    )
    // Same city and same type first, then newest.
    .sort((a, b) => {
      const score = (item: Property) =>
        (item.city === property.city ? 1 : 0) + (item.propertyType === property.propertyType ? 1 : 0)
      return score(b) - score(a) || byNewest(a, b)
    })
    .slice(0, limit)
    .map((item) => withDetails(db, item))
}

/** All listings of one agent, any status. */
export async function listAgentProperties(agentId: string): Promise<PropertyWithDetails[]> {
  await delay()
  const db = readDb()
  return db.properties
    .filter((property) => property.agentId === agentId)
    .sort(byNewest)
    .map((property) => withDetails(db, property))
}

/** Admin only: every listing, any status. */
export async function listAllProperties(actorId: string): Promise<PropertyWithDetails[]> {
  await delay()
  const db = readDb()
  const actor = requireActor(db, actorId)
  if (!isAdmin(actor)) throw new ApiError("FORBIDDEN", "Only admins can view all listings.")
  return [...db.properties].sort(byNewest).map((property) => withDetails(db, property))
}

/** Distinct cities of active listings, for filters. */
export async function listCities(): Promise<string[]> {
  await delay(150)
  const db = readDb()
  return [...new Set(activeOnly(db).map((property) => property.city))].sort()
}

// ---------------------------------------------------------------------------
// Mutations
// ---------------------------------------------------------------------------

export async function createProperty(
  actorId: string,
  input: PropertyFormValues,
  images: NewPropertyImage[] = []
): Promise<PropertyWithDetails> {
  await delay()
  const values = validate(propertyFormSchema, input)
  const newImages = validate(newImagesSchema, images)
  const db = readDb()
  const actor = requireActor(db, actorId)
  if (!canCreateProperty(actor)) {
    throw new ApiError("FORBIDDEN", "Only agents and admins can create listings.")
  }
  const { amenityIds, ...fields } = values
  const now = nowIso()
  const property: Property = {
    ...fields,
    id: createId(),
    // Agent listings need admin approval; admin listings go live directly.
    status: isAdmin(actor) ? "active" : "pending",
    isFeatured: false,
    agentId: actor.id,
    createdAt: now,
    updatedAt: now,
  }
  db.properties.push(property)
  setAmenities(db, property.id, amenityIds)
  appendImages(db, property.id, newImages)
  writeDb(db)
  return withDetails(db, property)
}

export async function updateProperty(
  actorId: string,
  id: string,
  input: PropertyFormValues
): Promise<PropertyWithDetails> {
  await delay()
  const values = validate(propertyFormSchema, input)
  const db = readDb()
  const property = requireManage(db, actorId, id)
  const { amenityIds, ...fields } = values
  Object.assign(property, fields, { updatedAt: nowIso() })
  setAmenities(db, property.id, amenityIds)
  writeDb(db)
  return withDetails(db, property)
}

/** Deletes a listing with its images, amenity links, favorites and inquiries. */
export async function deleteProperty(actorId: string, id: string): Promise<void> {
  await delay()
  const db = readDb()
  requireManage(db, actorId, id)
  db.properties = db.properties.filter((property) => property.id !== id)
  db.propertyImages = db.propertyImages.filter((image) => image.propertyId !== id)
  db.propertyAmenities = db.propertyAmenities.filter((link) => link.propertyId !== id)
  db.favorites = db.favorites.filter((favorite) => favorite.propertyId !== id)
  db.inquiries = db.inquiries.filter((inquiry) => inquiry.propertyId !== id)
  writeDb(db)
}

export async function changePropertyStatus(
  actorId: string,
  id: string,
  status: PropertyStatus
): Promise<PropertyWithDetails> {
  await delay()
  const nextStatus = validate(propertyStatusSchema, status)
  const db = readDb()
  const actor = requireActor(db, actorId)
  const property = findPropertyOrThrow(db, id)
  if (!canManageProperty(actor, property)) {
    throw new ApiError("FORBIDDEN", "You can only manage your own listings.")
  }
  if (property.status === "pending" && !canApproveProperty(actor)) {
    throw new ApiError("FORBIDDEN", "This listing is waiting for admin approval.")
  }
  if (!canChangePropertyStatus(actor, property, nextStatus)) {
    throw new ApiError(
      "FORBIDDEN",
      `You can't change this listing from "${property.status}" to "${nextStatus}".`
    )
  }
  property.status = nextStatus
  property.updatedAt = nowIso()
  writeDb(db)
  return withDetails(db, property)
}

export async function addPropertyImages(
  actorId: string,
  propertyId: string,
  images: NewPropertyImage[]
): Promise<PropertyImage[]> {
  await delay()
  const newImages = validate(newImagesSchema, images)
  const db = readDb()
  requireManage(db, actorId, propertyId)
  appendImages(db, propertyId, newImages)
  touch(db, propertyId)
  writeDb(db)
  return withDetails(db, findPropertyOrThrow(db, propertyId)).images
}

export async function removePropertyImage(
  actorId: string,
  propertyId: string,
  imageId: string
): Promise<PropertyImage[]> {
  await delay()
  const db = readDb()
  requireManage(db, actorId, propertyId)
  const image = db.propertyImages.find(
    (item) => item.id === imageId && item.propertyId === propertyId
  )
  if (!image) throw new ApiError("NOT_FOUND", "Image not found.")
  db.propertyImages = db.propertyImages.filter((item) => item.id !== imageId)
  if (image.isPrimary) {
    const next = db.propertyImages
      .filter((item) => item.propertyId === propertyId)
      .sort((a, b) => a.sortOrder - b.sortOrder)[0]
    if (next) next.isPrimary = true
  }
  touch(db, propertyId)
  writeDb(db)
  return withDetails(db, findPropertyOrThrow(db, propertyId)).images
}

export async function setPrimaryImage(
  actorId: string,
  propertyId: string,
  imageId: string
): Promise<PropertyImage[]> {
  await delay()
  const db = readDb()
  requireManage(db, actorId, propertyId)
  const images = db.propertyImages.filter((item) => item.propertyId === propertyId)
  if (!images.some((item) => item.id === imageId)) {
    throw new ApiError("NOT_FOUND", "Image not found.")
  }
  for (const image of images) image.isPrimary = image.id === imageId
  touch(db, propertyId)
  writeDb(db)
  return withDetails(db, findPropertyOrThrow(db, propertyId)).images
}

/** Admin only: feature / unfeature a listing on the homepage. */
export async function setPropertyFeatured(
  actorId: string,
  id: string,
  isFeatured: boolean
): Promise<PropertyWithDetails> {
  await delay()
  const db = readDb()
  const actor = requireActor(db, actorId)
  if (!isAdmin(actor)) throw new ApiError("FORBIDDEN", "Only admins can feature listings.")
  const property = findPropertyOrThrow(db, id)
  property.isFeatured = isFeatured
  property.updatedAt = nowIso()
  writeDb(db)
  return withDetails(db, property)
}

function touch(db: Database, propertyId: string): void {
  const property = db.properties.find((item) => item.id === propertyId)
  if (property) property.updatedAt = nowIso()
}
