import { ExternalLink, SearchX } from "lucide-react"
import { Link, useNavigate, useParams } from "react-router"

import { EmptyState } from "@/components/common/empty-state"
import { ErrorState } from "@/components/common/error-state"
import { FormSkeleton } from "@/components/common/loading-skeletons"
import { PageHeader } from "@/components/common/page-header"
import { ImagePicker } from "@/components/property/image-picker"
import { PropertyActions } from "@/components/property/property-actions"
import { PropertyForm } from "@/components/property/property-form"
import { PropertyStatusBadge } from "@/components/property/property-status-badge"
import { buttonVariants } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { useAuth } from "@/hooks/use-auth"
import {
  useAddPropertyImages,
  useProperty,
  useRemovePropertyImage,
  useSetPrimaryImage,
  useUpdateProperty,
} from "@/hooks/use-properties"
import { isApiError } from "@/lib/errors"
import { canManageProperty } from "@/lib/permissions"
import ForbiddenPage from "@/pages/forbidden-page"
import type { PropertyWithDetails } from "@/types"

export default function EditPropertyPage() {
  const { id } = useParams<{ id: string }>()
  const query = useProperty(id)
  const { user } = useAuth()

  if (query.isPending) {
    return (
      <Card>
        <CardContent>
          <FormSkeleton fields={8} />
        </CardContent>
      </Card>
    )
  }
  if (query.isError) {
    return isApiError(query.error) && query.error.code === "NOT_FOUND" ? (
      <EmptyState
        icon={SearchX}
        title="Listing not found"
        description="It may have been deleted, or it belongs to another agent."
        action={
          <Link to="/dashboard/properties" className={buttonVariants()}>
            Back to my listings
          </Link>
        }
      />
    ) : (
      <ErrorState title="Couldn't load this listing" error={query.error} onRetry={() => query.refetch()} />
    )
  }
  if (!canManageProperty(user, query.data)) return <ForbiddenPage />

  return <EditPropertyForm key={query.data.id} property={query.data} />
}

function EditPropertyForm({ property }: { property: PropertyWithDetails }) {
  const navigate = useNavigate()
  const updateProperty = useUpdateProperty()
  const addImages = useAddPropertyImages()
  const removeImage = useRemovePropertyImage()
  const setPrimary = useSetPrimaryImage()
  const imagesBusy = addImages.isPending || removeImage.isPending || setPrimary.isPending

  return (
    <div className="space-y-6">
      <PageHeader
        title="Edit listing"
        description={
          <span className="flex flex-wrap items-center gap-2">
            <PropertyStatusBadge status={property.status} />
            <span className="truncate">{property.title}</span>
          </span>
        }
        actions={
          <>
            <Link to={`/properties/${property.id}`} className={buttonVariants({ variant: "outline" })}>
              <ExternalLink aria-hidden="true" />
              View
            </Link>
            <PropertyActions
              property={property}
              showEdit={false}
              showView={false}
              onDeleted={() => navigate("/dashboard/properties", { replace: true })}
            />
          </>
        }
      />
      <Card>
        <CardContent>
          <PropertyForm
            submitLabel="Save changes"
            isPending={updateProperty.isPending}
            defaultValues={{
              title: property.title,
              description: property.description,
              price: property.price,
              listingType: property.listingType,
              propertyType: property.propertyType,
              address: property.address,
              city: property.city,
              district: property.district,
              bedrooms: property.bedrooms,
              bathrooms: property.bathrooms,
              areaSqm: property.areaSqm,
              amenityIds: property.amenities.map((amenity) => amenity.id),
            }}
            onSubmit={(values) => updateProperty.mutate({ id: property.id, values })}
            secondaryActions={
              <Link to="/dashboard/properties" className={buttonVariants({ variant: "ghost", size: "lg" })}>
                Back to listings
              </Link>
            }
            imageSection={
              <>
                <p className="text-sm text-muted-foreground">Photo changes are saved immediately.</p>
                <ImagePicker
                  images={property.images}
                  altPrefix={property.title}
                  busy={imagesBusy}
                  onAdd={(images) => addImages.mutate({ propertyId: property.id, images })}
                  onRemove={(imageId) => removeImage.mutate({ propertyId: property.id, imageId })}
                  onSetPrimary={(imageId) => setPrimary.mutate({ propertyId: property.id, imageId })}
                />
              </>
            }
          />
        </CardContent>
      </Card>
    </div>
  )
}
