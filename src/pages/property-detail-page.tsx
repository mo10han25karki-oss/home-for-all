import { CalendarDays, Home, MapPin, Pencil, SearchX } from "lucide-react"
import { Fragment } from "react"
import { Link, useParams } from "react-router"

import { EmptyState } from "@/components/common/empty-state"
import { ErrorState } from "@/components/common/error-state"
import { DetailSkeleton } from "@/components/common/loading-skeletons"
import { AgentCard } from "@/components/property/agent-card"
import { AmenityIcon } from "@/components/property/amenity-icon"
import { FavoriteButton } from "@/components/property/favorite-button"
import { ImageGallery } from "@/components/property/image-gallery"
import { InquiryForm } from "@/components/property/inquiry-form"
import { PropertySection } from "@/components/property/property-section"
import { PropertyStatusBadge } from "@/components/property/property-status-badge"
import { Badge } from "@/components/ui/badge"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { buttonVariants } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { useAuth } from "@/hooks/use-auth"
import { useProperty, useSimilarProperties } from "@/hooks/use-properties"
import { isApiError } from "@/lib/errors"
import { usePriceFormatter } from "@/hooks/use-currency"
import { formatArea, formatDate } from "@/lib/format"
import { LISTING_TYPE_LABELS, PROPERTY_TYPE_LABELS } from "@/lib/labels"
import { canManageProperty } from "@/lib/permissions"
import type { PropertyWithDetails } from "@/types"

export default function PropertyDetailPage() {
  const { id } = useParams<{ id: string }>()
  const query = useProperty(id)

  if (query.isPending) {
    return (
      <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6">
        <DetailSkeleton />
      </div>
    )
  }

  if (query.isError) {
    const notFound = isApiError(query.error) && query.error.code === "NOT_FOUND"
    return (
      <div className="mx-auto w-full max-w-xl px-4 py-16">
        {notFound ? (
          <EmptyState
            icon={SearchX}
            title="Property not found"
            description="This listing may have been removed or is no longer available."
            action={
              <Link to="/properties" className={buttonVariants()}>
                Browse properties
              </Link>
            }
          />
        ) : (
          <ErrorState title="Couldn't load this property" error={query.error} onRetry={() => query.refetch()} />
        )}
      </div>
    )
  }

  return <PropertyDetail property={query.data} />
}

function PropertyDetail({ property }: { property: PropertyWithDetails }) {
  const { user } = useAuth()
  const similar = useSimilarProperties(property, 3)
  const canManage = canManageProperty(user, property)
  const formatPrice = usePriceFormatter()

  const specs = [
    { label: "Type", value: PROPERTY_TYPE_LABELS[property.propertyType] },
    { label: "Listing", value: LISTING_TYPE_LABELS[property.listingType] },
    ...(property.propertyType !== "land"
      ? [
          { label: "Bedrooms", value: String(property.bedrooms) },
          { label: "Bathrooms", value: String(property.bathrooms) },
        ]
      : []),
    { label: "Area", value: formatArea(property.areaSqm) },
    { label: "Province", value: property.district },
  ]

  return (
    <div className="mx-auto w-full max-w-7xl space-y-8 px-4 py-6 sm:px-6 md:py-8">
      <Breadcrumb>
        <BreadcrumbList>
          {[
            { to: "/", label: "Home" },
            { to: "/properties", label: "Properties" },
            { to: `/properties?city=${encodeURIComponent(property.city)}`, label: property.city },
          ].map((crumb) => (
            <Fragment key={crumb.to}>
              <BreadcrumbItem>
                <BreadcrumbLink render={<Link to={crumb.to} />}>{crumb.label}</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
            </Fragment>
          ))}
          <BreadcrumbItem className="min-w-0">
            <BreadcrumbPage className="truncate">{property.title}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      {property.status !== "active" && (
        <div role="status" className="flex flex-wrap items-center gap-3 rounded-lg border border-amber-300 bg-amber-50 p-3 text-sm text-amber-900">
          <PropertyStatusBadge status={property.status} />
          Only you and admins can see this listing because it is not active.
        </div>
      )}

      <ImageGallery images={property.images} title={property.title} />

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="space-y-8 lg:col-span-2">
          <header className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <Badge className={property.listingType === "rent" ? "bg-amber-500 text-white" : undefined}>
                {LISTING_TYPE_LABELS[property.listingType]}
              </Badge>
              <Badge variant="outline">{PROPERTY_TYPE_LABELS[property.propertyType]}</Badge>
              {property.isFeatured && <Badge variant="secondary">Featured</Badge>}
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-balance sm:text-3xl">{property.title}</h1>
            <p className="flex items-start gap-1.5 text-muted-foreground">
              <MapPin className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
              {property.address}, {property.city}
            </p>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-3xl font-bold text-primary">{formatPrice(property.price, property.listingType)}</p>
              <div className="flex flex-wrap gap-2">
                <FavoriteButton propertyId={property.id} propertyTitle={property.title} variant="full" />
                {canManage && (
                  <Link to={`/dashboard/properties/${property.id}/edit`} className={buttonVariants({ variant: "outline" })}>
                    <Pencil aria-hidden="true" />
                    Edit listing
                  </Link>
                )}
              </div>
            </div>
            <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <CalendarDays className="size-3.5" aria-hidden="true" />
              Listed on {formatDate(property.createdAt)}
            </p>
          </header>

          <section aria-labelledby="specs-heading">
            <h2 id="specs-heading" className="sr-only">
              Key details
            </h2>
            <dl className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {specs.map((spec) => (
                <div key={spec.label} className="rounded-lg border p-3">
                  <dt className="text-xs text-muted-foreground">{spec.label}</dt>
                  <dd className="font-semibold">{spec.value}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section aria-labelledby="description-heading" className="space-y-3">
            <h2 id="description-heading" className="text-xl font-semibold">
              Description
            </h2>
            <p className="leading-relaxed whitespace-pre-line text-muted-foreground">{property.description}</p>
          </section>

          <Separator />

          <section aria-labelledby="amenities-heading" className="space-y-3">
            <h2 id="amenities-heading" className="text-xl font-semibold">
              Amenities
            </h2>
            {property.amenities.length === 0 ? (
              <p className="text-sm text-muted-foreground">No amenities listed.</p>
            ) : (
              <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {property.amenities.map((amenity) => (
                  <li key={amenity.id} className="flex items-center gap-2 text-sm">
                    <span className="flex size-8 items-center justify-center rounded-md bg-primary/10 text-primary">
                      <AmenityIcon name={amenity.icon} className="size-4" />
                    </span>
                    {amenity.name}
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>

        <aside className="space-y-6" aria-label="Agent and contact">
          <div className="space-y-6 lg:sticky lg:top-20">
            <AgentCard agent={property.agent} />
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Contact the agent</CardTitle>
              </CardHeader>
              <CardContent>
                {property.status === "active" ? (
                  <InquiryForm property={property} />
                ) : (
                  <p className="text-sm text-muted-foreground">This listing is not accepting inquiries.</p>
                )}
              </CardContent>
            </Card>
          </div>
        </aside>
      </div>

      <PropertySection
        id="similar-heading"
        title="Similar properties"
        description={`More in ${property.city} or other ${PROPERTY_TYPE_LABELS[property.propertyType].toLowerCase()} listings.`}
        query={similar}
        emptyTitle="No similar properties right now"
      />

      <div>
        <Link to="/properties" className={buttonVariants({ variant: "ghost" })}>
          <Home aria-hidden="true" />
          Back to all properties
        </Link>
      </div>
    </div>
  )
}
