import { zodResolver } from "@hookform/resolvers/zod"
import { Loader2, Save } from "lucide-react"
import type { ReactNode } from "react"
import { Controller, useForm, useWatch } from "react-hook-form"

import { TextareaField, TextField } from "@/components/common/form-fields"
import { SimpleSelect } from "@/components/common/simple-select"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Skeleton } from "@/components/ui/skeleton"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field"
import { useAmenities } from "@/hooks/use-categories"
import { LISTING_TYPE_LABELS, optionsFrom, PROPERTY_TYPE_LABELS } from "@/lib/labels"
import { propertyFormSchema, type PropertyFormValues } from "@/schemas/property.schema"

import { AmenityIcon } from "./amenity-icon"

const LISTING_OPTIONS = optionsFrom(LISTING_TYPE_LABELS)
const TYPE_OPTIONS = optionsFrom(PROPERTY_TYPE_LABELS)

const EMPTY_PROPERTY_VALUES: Partial<PropertyFormValues> = {
  title: "",
  description: "",
  listingType: "sale",
  propertyType: "house",
  address: "",
  city: "",
  district: "",
  bedrooms: 0,
  bathrooms: 0,
  amenityIds: [],
}

interface PropertyFormProps {
  defaultValues?: Partial<PropertyFormValues>
  onSubmit: (values: PropertyFormValues) => void
  isPending?: boolean
  submitLabel: string
  /** Photo section (differs between create and edit). */
  imageSection?: ReactNode
  /** Extra buttons next to submit */
  secondaryActions?: ReactNode
}

export function PropertyForm({
  defaultValues = EMPTY_PROPERTY_VALUES,
  onSubmit,
  isPending = false,
  submitLabel,
  imageSection,
  secondaryActions,
}: PropertyFormProps) {
  const amenities = useAmenities()
  const form = useForm<PropertyFormValues>({
    resolver: zodResolver(propertyFormSchema),
    defaultValues,
  })
  const { errors } = form.formState
  const listingType = useWatch({ control: form.control, name: "listingType" })
  const propertyType = useWatch({ control: form.control, name: "propertyType" })
  const isLand = propertyType === "land"

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} noValidate className="space-y-8">
      <FieldSet>
        <FieldLegend>Basic information</FieldLegend>
        <FieldGroup>
          <TextField
            id="title"
            label="Title"
            placeholder="e.g. Modern 3BHK house in Budhanilkantha"
            error={errors.title?.message}
            {...form.register("title")}
          />
          <div className="grid gap-4 sm:grid-cols-2">
            <Field data-invalid={!!errors.listingType || undefined}>
              <FieldLabel htmlFor="listingType">Listing type</FieldLabel>
              <Controller
                control={form.control}
                name="listingType"
                render={({ field }) => (
                  <SimpleSelect
                    id="listingType"
                    value={field.value ?? ""}
                    onValueChange={field.onChange}
                    options={LISTING_OPTIONS}
                    aria-invalid={!!errors.listingType}
                  />
                )}
              />
              <FieldError>{errors.listingType?.message}</FieldError>
            </Field>
            <Field data-invalid={!!errors.propertyType || undefined}>
              <FieldLabel htmlFor="propertyType">Property type</FieldLabel>
              <Controller
                control={form.control}
                name="propertyType"
                render={({ field }) => (
                  <SimpleSelect
                    id="propertyType"
                    value={field.value ?? ""}
                    onValueChange={field.onChange}
                    options={TYPE_OPTIONS}
                    aria-invalid={!!errors.propertyType}
                  />
                )}
              />
              <FieldError>{errors.propertyType?.message}</FieldError>
            </Field>
          </div>
          <TextareaField
            id="description"
            label="Description"
            rows={6}
            description="At least 20 characters. Describe the layout, condition, surroundings and access."
            error={errors.description?.message}
            {...form.register("description")}
          />
        </FieldGroup>
      </FieldSet>

      <FieldSet>
        <FieldLegend>Price and size</FieldLegend>
        <FieldGroup>
          <div className="grid gap-4 sm:grid-cols-2">
            <TextField
              id="price"
              label={listingType === "rent" ? "Monthly rent (THB)" : "Price (THB)"}
              type="number"
              inputMode="numeric"
              min={0}
              error={errors.price?.message}
              {...form.register("price", { valueAsNumber: true })}
            />
            <TextField
              id="areaSqm"
              label="Area (m²)"
              type="number"
              inputMode="decimal"
              min={0}
              step="any"
              description="1 sq. wah = 4 m², 1 ngan = 400 m², 1 rai = 1,600 m²"
              error={errors.areaSqm?.message}
              {...form.register("areaSqm", { valueAsNumber: true })}
            />
          </div>
          {!isLand && (
            <div className="grid gap-4 sm:grid-cols-2">
              <TextField
                id="bedrooms"
                label="Bedrooms"
                type="number"
                inputMode="numeric"
                min={0}
                max={50}
                error={errors.bedrooms?.message}
                {...form.register("bedrooms", { valueAsNumber: true })}
              />
              <TextField
                id="bathrooms"
                label="Bathrooms"
                type="number"
                inputMode="numeric"
                min={0}
                max={50}
                error={errors.bathrooms?.message}
                {...form.register("bathrooms", { valueAsNumber: true })}
              />
            </div>
          )}
        </FieldGroup>
      </FieldSet>

      <FieldSet>
        <FieldLegend>Location</FieldLegend>
        <FieldGroup>
          <TextField id="address" label="Address" placeholder="Street, soi, subdistrict" error={errors.address?.message} {...form.register("address")} />
          <div className="grid gap-4 sm:grid-cols-2">
            <TextField id="city" label="City" placeholder="e.g. Chiang Mai" error={errors.city?.message} {...form.register("city")} />
            <TextField id="district" label="Province" placeholder="e.g. Chiang Mai" error={errors.district?.message} {...form.register("district")} />
          </div>
        </FieldGroup>
      </FieldSet>

      <FieldSet>
        <FieldLegend>Amenities</FieldLegend>
        <FieldDescription>Select everything the property offers.</FieldDescription>
        {amenities.isPending ? (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {Array.from({ length: 6 }, (_, i) => (
              <Skeleton key={i} className="h-6" />
            ))}
          </div>
        ) : amenities.isError ? (
          <p className="text-sm text-destructive" role="alert">
            Couldn't load amenities.
          </p>
        ) : (
          <Controller
            control={form.control}
            name="amenityIds"
            render={({ field }) => {
              const selected = new Set(field.value ?? [])
              return (
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {amenities.data.map((amenity) => {
                    const id = `amenity-${amenity.id}`
                    return (
                      <Field key={amenity.id} orientation="horizontal">
                        <Checkbox
                          id={id}
                          aria-label={amenity.name}
                          checked={selected.has(amenity.id)}
                          onCheckedChange={(checked) => {
                            const next = new Set(selected)
                            if (checked) next.add(amenity.id)
                            else next.delete(amenity.id)
                            field.onChange([...next])
                          }}
                        />
                        <FieldLabel htmlFor={id} className="font-normal">
                          <AmenityIcon name={amenity.icon} className="size-4 text-muted-foreground" />
                          {amenity.name}
                        </FieldLabel>
                      </Field>
                    )
                  })}
                </div>
              )
            }}
          />
        )}
      </FieldSet>

      {imageSection && (
        <FieldSet>
          <FieldLegend>Photos</FieldLegend>
          {imageSection}
        </FieldSet>
      )}

      <div className="flex flex-wrap gap-2 border-t pt-6">
        <Button type="submit" size="lg" disabled={isPending}>
          {isPending ? <Loader2 className="animate-spin" aria-hidden="true" /> : <Save aria-hidden="true" />}
          {submitLabel}
        </Button>
        {secondaryActions}
      </div>
    </form>
  )
}
