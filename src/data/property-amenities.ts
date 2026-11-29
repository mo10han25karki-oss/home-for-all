import type { PropertyAmenity } from "@/types"

import { seedAmenities } from "./amenities"
import { seedProperties } from "./properties"

export const seedPropertyAmenities: PropertyAmenity[] = seedProperties.flatMap(
  (property, index) => {
    const count = 2 + (index % 5) // 2–6 amenities per property
    return Array.from({ length: count }, (_, i) => ({
      propertyId: property.id,
      amenityId: seedAmenities[(index * 2 + i) % seedAmenities.length].id,
    }))
  }
)
