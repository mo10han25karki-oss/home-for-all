import { MapPin } from "lucide-react"
import { Link } from "react-router"

import { Badge } from "@/components/ui/badge"
import { usePriceFormatter } from "@/hooks/use-currency"
import { LISTING_TYPE_LABELS, PROPERTY_TYPE_LABELS } from "@/lib/labels"
import { cn } from "@/lib/utils"
import type { PropertyWithDetails } from "@/types"

import { FavoriteButton } from "./favorite-button"
import { PropertyImage } from "./property-image"
import { PropertySpecs } from "./property-specs"

interface PropertyCardProps {
  property: PropertyWithDetails
  className?: string
}

export function PropertyCard({ property, className }: PropertyCardProps) {
  const formatPrice = usePriceFormatter()
  return (
    <article
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-xl border bg-card transition-shadow hover:shadow-lg focus-within:shadow-lg",
        className
      )}
    >
      <Link
        to={`/properties/${property.id}`}
        className="flex flex-1 flex-col outline-none focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset"
      >
        <div className="relative aspect-[4/3] overflow-hidden">
          <PropertyImage
            src={property.primaryImage?.url}
            alt={property.primaryImage?.alt ?? property.title}
            className="size-full transition-transform duration-300 group-hover:scale-105"
          />
          <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
            <Badge className={property.listingType === "rent" ? "bg-amber-500 text-white" : undefined}>
              {LISTING_TYPE_LABELS[property.listingType]}
            </Badge>
            {property.isFeatured && (
              <Badge variant="secondary" className="bg-background/90">
                Featured
              </Badge>
            )}
          </div>
          <div className="absolute bottom-3 left-3 rounded-lg bg-background/95 px-2.5 py-1 text-sm font-semibold text-primary shadow-sm">
            {formatPrice(property.price, property.listingType)}
          </div>
        </div>
        <div className="flex flex-1 flex-col gap-2 p-4">
          <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
            {PROPERTY_TYPE_LABELS[property.propertyType]}
          </p>
          <h3 className="line-clamp-2 leading-snug font-semibold">{property.title}</h3>
          <p className="flex items-center gap-1 text-sm text-muted-foreground">
            <MapPin className="size-4 shrink-0" aria-hidden="true" />
            <span className="truncate">
              {property.district === property.city ? property.city : `${property.city}, ${property.district}`}
            </span>
          </p>
          <PropertySpecs {...property} className="mt-auto pt-2" />
        </div>
      </Link>
      <FavoriteButton
        propertyId={property.id}
        propertyTitle={property.title}
        className="absolute top-3 right-3"
      />
    </article>
  )
}
