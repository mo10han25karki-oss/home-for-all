import { LISTING_TYPES, PROPERTY_TYPES } from "@/schemas/property.schema"
import type { ListingType, PropertyFilters, PropertySort, PropertyType } from "@/types"

const SORTS: PropertySort[] = ["newest", "price_asc", "price_desc"]

const NUMBER_KEYS = [
  "minPrice",
  "maxPrice",
  "minBedrooms",
  "minBathrooms",
  "minArea",
  "maxArea",
] as const satisfies readonly (keyof PropertyFilters)[]

type NumberKey = (typeof NUMBER_KEYS)[number]

function readNumber(params: URLSearchParams, key: string): number | undefined {
  const raw = params.get(key)
  if (raw === null || raw.trim() === "") return undefined
  const value = Number(raw)
  return Number.isFinite(value) && value >= 0 ? value : undefined
}

function isOneOf<T extends string>(list: readonly T[], value: string | null): value is T {
  return value !== null && (list as readonly string[]).includes(value)
}

/** Reads filters from the URL, ignoring anything invalid. */
export function parseFilterParams(params: URLSearchParams): PropertyFilters {
  const filters: PropertyFilters = {}
  const search = params.get("search")?.trim()
  if (search) filters.search = search
  const city = params.get("city")?.trim()
  if (city) filters.city = city
  const propertyType = params.get("propertyType")
  if (isOneOf<PropertyType>(PROPERTY_TYPES, propertyType)) filters.propertyType = propertyType
  const listingType = params.get("listingType")
  if (isOneOf<ListingType>(LISTING_TYPES, listingType)) filters.listingType = listingType
  for (const key of NUMBER_KEYS) {
    const value = readNumber(params, key)
    if (value !== undefined) filters[key] = value
  }
  const sort = params.get("sort")
  if (isOneOf(SORTS, sort)) filters.sort = sort
  const page = readNumber(params, "page")
  if (page !== undefined && page >= 1) filters.page = Math.floor(page)
  return filters
}

/** Writes filters to URL params, omitting empty values and defaults. */
export function filtersToParams(filters: PropertyFilters): URLSearchParams {
  const params = new URLSearchParams()
  if (filters.search) params.set("search", filters.search)
  if (filters.city) params.set("city", filters.city)
  if (filters.propertyType) params.set("propertyType", filters.propertyType)
  if (filters.listingType) params.set("listingType", filters.listingType)
  for (const key of NUMBER_KEYS) {
    const value = filters[key as NumberKey]
    if (value !== undefined) params.set(key, String(value))
  }
  if (filters.sort && filters.sort !== "newest") params.set("sort", filters.sort)
  if (filters.page && filters.page > 1) params.set("page", String(filters.page))
  return params
}

/** Number of active filters (excluding sort and page). */
export function countActiveFilters(filters: PropertyFilters): number {
  const { sort: _sort, page: _page, pageSize: _pageSize, ...rest } = filters
  return Object.values(rest).filter((value) => value !== undefined && value !== "").length
}
