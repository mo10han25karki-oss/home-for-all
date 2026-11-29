import { delay, readDb } from "@/lib/mock-db"
import type { Amenity } from "@/types"

export async function listAmenities(): Promise<Amenity[]> {
  await delay()
  return readDb().amenities.sort((a, b) => a.name.localeCompare(b.name))
}
