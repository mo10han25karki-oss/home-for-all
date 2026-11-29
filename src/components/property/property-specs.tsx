import { Bath, BedDouble, Ruler } from "lucide-react"

import { formatArea } from "@/lib/format"
import { cn } from "@/lib/utils"
import type { Property } from "@/types"

type SpecsProps = Pick<Property, "bedrooms" | "bathrooms" | "areaSqm" | "propertyType"> & {
  className?: string
}

/** Beds / baths / area row. Land only shows the area. */
export function PropertySpecs({ bedrooms, bathrooms, areaSqm, propertyType, className }: SpecsProps) {
  const showRooms = propertyType !== "land"
  return (
    <ul className={cn("flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground", className)}>
      {showRooms && bedrooms > 0 && (
        <li className="flex items-center gap-1.5">
          <BedDouble className="size-4" aria-hidden="true" />
          <span>
            {bedrooms} <span className="sr-only sm:not-sr-only">{bedrooms === 1 ? "bed" : "beds"}</span>
          </span>
        </li>
      )}
      {showRooms && bathrooms > 0 && (
        <li className="flex items-center gap-1.5">
          <Bath className="size-4" aria-hidden="true" />
          <span>
            {bathrooms} <span className="sr-only sm:not-sr-only">{bathrooms === 1 ? "bath" : "baths"}</span>
          </span>
        </li>
      )}
      <li className="flex items-center gap-1.5">
        <Ruler className="size-4" aria-hidden="true" />
        <span>{formatArea(areaSqm)}</span>
      </li>
    </ul>
  )
}
