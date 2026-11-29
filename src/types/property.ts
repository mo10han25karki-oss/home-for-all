import type { Profile } from "./user"

export type ListingType = "sale" | "rent"

export type PropertyType = "house" | "apartment" | "condo" | "land" | "commercial"

export type PropertyStatus =
  | "draft"
  | "pending"
  | "active"
  | "rejected"
  | "sold"
  | "rented"

export interface Property {
  id: string
  title: string
  description: string
  /** Price in Thai baht (THB). For rentals this is the monthly rent. */
  price: number
  listingType: ListingType
  propertyType: PropertyType
  address: string
  city: string
  district: string
  bedrooms: number
  bathrooms: number
  areaSqm: number
  status: PropertyStatus
  isFeatured: boolean
  agentId: string
  /** ISO date string */
  createdAt: string
  /** ISO date string */
  updatedAt: string
}

export interface PropertyImage {
  id: string
  propertyId: string
  /** Remote URL or a data URL from a file upload */
  url: string
  alt: string
  isPrimary: boolean
  sortOrder: number
}

export interface Amenity {
  id: string
  name: string
  /** Lucide icon name, e.g. "Car" */
  icon: string
}

export interface PropertyAmenity {
  propertyId: string
  amenityId: string
}

export interface Category {
  id: PropertyType
  label: string
  description: string
  isActive: boolean
}

export type PropertyWithDetails = Property & {
  images: PropertyImage[]
  amenities: Amenity[]
  agent: Profile | null
  primaryImage: PropertyImage | null
}

export type PropertySort = "newest" | "price_asc" | "price_desc"

export interface PropertyFilters {
  search?: string
  city?: string
  propertyType?: PropertyType
  listingType?: ListingType
  minPrice?: number
  maxPrice?: number
  minBedrooms?: number
  minBathrooms?: number
  minArea?: number
  maxArea?: number
  sort?: PropertySort
  page?: number
  pageSize?: number
}
