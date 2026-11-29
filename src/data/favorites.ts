import type { Favorite } from "@/types"

import { daysAgo } from "./seed-utils"

export const seedFavorites: Favorite[] = [
  { userId: "user-1", propertyId: "prop-01", createdAt: daysAgo(2) },
  { userId: "user-1", propertyId: "prop-03", createdAt: daysAgo(5) },
  { userId: "user-1", propertyId: "prop-09", createdAt: daysAgo(7) },
  { userId: "user-2", propertyId: "prop-02", createdAt: daysAgo(4) },
  { userId: "user-2", propertyId: "prop-04", createdAt: daysAgo(6) },
]
