import type { Category } from "@/types"

export const seedCategories: Category[] = [
  { id: "house", label: "Houses", description: "Standalone family homes and bungalows.", isActive: true },
  { id: "apartment", label: "Apartments", description: "Flats in apartment buildings and housing complexes.", isActive: true },
  { id: "condo", label: "Condos", description: "Modern condominium units with shared facilities.", isActive: true },
  { id: "land", label: "Land", description: "Residential and investment plots (rai / ngan / wah).", isActive: true },
  { id: "commercial", label: "Commercial", description: "Shops, offices and business spaces.", isActive: true },
]
