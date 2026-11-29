import { cn } from "@/lib/utils"
import type { PropertyWithDetails } from "@/types"

import { PropertyCard } from "./property-card"

interface PropertyGridProps {
  properties: PropertyWithDetails[]
  className?: string
}

/** Responsive 1 / 2 / 3 column grid. */
export function PropertyGrid({ properties, className }: PropertyGridProps) {
  return (
    <ul className={cn("grid gap-6 sm:grid-cols-2 lg:grid-cols-3", className)}>
      {properties.map((property) => (
        <li key={property.id} className="flex">
          <PropertyCard property={property} className="w-full" />
        </li>
      ))}
    </ul>
  )
}
