import { useState } from "react"
import { Link, useNavigate } from "react-router"

import { PageHeader } from "@/components/common/page-header"
import { ImagePicker, type PickedImage } from "@/components/property/image-picker"
import { PropertyForm } from "@/components/property/property-form"
import { buttonVariants } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { useAuth } from "@/hooks/use-auth"
import { useCreateProperty } from "@/hooks/use-properties"
import { isAdmin } from "@/lib/permissions"
import type { PropertyFormValues } from "@/schemas/property.schema"

export default function NewPropertyPage() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const createProperty = useCreateProperty()
  const [images, setImages] = useState<PickedImage[]>([])

  function handleSubmit(values: PropertyFormValues) {
    // The cover photo goes first; the service marks the first image as primary.
    const ordered = [...images].sort((a, b) => Number(b.isPrimary) - Number(a.isPrimary))
    createProperty.mutate(
      {
        values,
        images: ordered.map((image, index) => ({
          url: image.url,
          alt: index === 0 ? values.title : `${values.title} - photo ${index + 1}`,
        })),
      },
      { onSuccess: (property) => navigate(`/dashboard/properties/${property.id}/edit`, { replace: true }) }
    )
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Add a property"
        description={
          isAdmin(user)
            ? "Listings created by admins are published immediately."
            : "New listings are reviewed by an admin before they go live."
        }
      />
      <Card>
        <CardContent>
          <PropertyForm
            submitLabel="Create listing"
            isPending={createProperty.isPending}
            onSubmit={handleSubmit}
            secondaryActions={
              <Link to="/dashboard/properties" className={buttonVariants({ variant: "ghost", size: "lg" })}>
                Cancel
              </Link>
            }
            imageSection={
              <ImagePicker
                images={images}
                altPrefix="New listing"
                busy={createProperty.isPending}
                onAdd={(added) =>
                  setImages((prev) => [
                    ...prev,
                    ...added.map((item, i) => ({
                      id: crypto.randomUUID(),
                      url: item.url,
                      alt: item.alt,
                      isPrimary: prev.length === 0 && i === 0,
                    })),
                  ])
                }
                onRemove={(id) =>
                  setImages((prev) => {
                    const next = prev.filter((image) => image.id !== id)
                    if (next.length > 0 && !next.some((image) => image.isPrimary)) {
                      next[0] = { ...next[0], isPrimary: true }
                    }
                    return next
                  })
                }
                onSetPrimary={(id) =>
                  setImages((prev) => prev.map((image) => ({ ...image, isPrimary: image.id === id })))
                }
              />
            }
          />
        </CardContent>
      </Card>
    </div>
  )
}
