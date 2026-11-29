import { RotateCcw, SlidersHorizontal } from "lucide-react"
import { useState, type FormEvent } from "react"

import { SimpleSelect } from "@/components/common/simple-select"
import { Button } from "@/components/ui/button"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { useCategories } from "@/hooks/use-categories"
import { useCities } from "@/hooks/use-properties"
import type { ListingType, PropertyFilters, PropertyType } from "@/types"

interface Draft {
  search: string
  city: string
  propertyType: string
  listingType: string
  minPrice: string
  maxPrice: string
  minBedrooms: string
  minBathrooms: string
  minArea: string
  maxArea: string
}

const ANY = "any"

function toDraft(filters: PropertyFilters): Draft {
  const str = (value: number | undefined) => (value === undefined ? "" : String(value))
  return {
    search: filters.search ?? "",
    city: filters.city ?? ANY,
    propertyType: filters.propertyType ?? ANY,
    listingType: filters.listingType ?? ANY,
    minPrice: str(filters.minPrice),
    maxPrice: str(filters.maxPrice),
    minBedrooms: str(filters.minBedrooms),
    minBathrooms: str(filters.minBathrooms),
    minArea: str(filters.minArea),
    maxArea: str(filters.maxArea),
  }
}

function num(value: string): number | undefined {
  if (value.trim() === "") return undefined
  const parsed = Number(value)
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : undefined
}

function fromDraft(draft: Draft): PropertyFilters {
  return {
    search: draft.search.trim() || undefined,
    city: draft.city === ANY ? undefined : draft.city,
    propertyType: draft.propertyType === ANY ? undefined : (draft.propertyType as PropertyType),
    listingType: draft.listingType === ANY ? undefined : (draft.listingType as ListingType),
    minPrice: num(draft.minPrice),
    maxPrice: num(draft.maxPrice),
    minBedrooms: num(draft.minBedrooms),
    minBathrooms: num(draft.minBathrooms),
    minArea: num(draft.minArea),
    maxArea: num(draft.maxArea),
  }
}

const ROOM_OPTIONS = [
  { value: ANY, label: "Any" },
  ...[1, 2, 3, 4, 5].map((n) => ({ value: String(n), label: `${n}+` })),
]

interface PropertyFiltersPanelProps {
  /** Filters currently in the URL (the panel is re-mounted when they change). */
  filters: PropertyFilters
  onApply: (filters: PropertyFilters) => void
  onClear: () => void
  idPrefix?: string
}

export function PropertyFiltersPanel({ filters, onApply, onClear, idPrefix = "filter" }: PropertyFiltersPanelProps) {
  const [draft, setDraft] = useState<Draft>(() => toDraft(filters))
  const categories = useCategories(true)
  const cities = useCities()
  const id = (name: string) => `${idPrefix}-${name}`
  const set = (key: keyof Draft) => (value: string) => setDraft((prev) => ({ ...prev, [key]: value }))

  const minPrice = num(draft.minPrice)
  const maxPrice = num(draft.maxPrice)
  const priceError =
    minPrice !== undefined && maxPrice !== undefined && minPrice > maxPrice
      ? "Minimum price is higher than maximum price"
      : undefined
  const minArea = num(draft.minArea)
  const maxArea = num(draft.maxArea)
  const areaError =
    minArea !== undefined && maxArea !== undefined && minArea > maxArea
      ? "Minimum area is larger than maximum area"
      : undefined

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (priceError || areaError) return
    onApply(fromDraft(draft))
  }

  const cityOptions = [
    { value: ANY, label: "Any city" },
    ...(cities.data ?? []).map((city) => ({ value: city, label: city })),
  ]
  // Keep a city from the URL selectable even if it has no active listings now.
  if (draft.city !== ANY && !cityOptions.some((option) => option.value === draft.city)) {
    cityOptions.push({ value: draft.city, label: draft.city })
  }
  const typeOptions = [
    { value: ANY, label: "Any type" },
    ...(categories.data ?? []).map((category) => ({ value: category.id, label: category.label })),
  ]

  return (
    <form onSubmit={handleSubmit} aria-label="Filter properties" noValidate>
      <FieldGroup className="gap-5">
        <Field>
          <FieldLabel htmlFor={id("search")}>Keyword</FieldLabel>
          <Input
            id={id("search")}
            type="search"
            value={draft.search}
            onChange={(event) => set("search")(event.target.value)}
            placeholder="Title, address, area…"
          />
        </Field>

        <Field>
          <FieldLabel htmlFor={id("listingType")}>Buy or rent</FieldLabel>
          <SimpleSelect
            id={id("listingType")}
            value={draft.listingType}
            onValueChange={(value) => set("listingType")(value || ANY)}
            options={[
              { value: ANY, label: "Buy or rent" },
              { value: "sale", label: "For sale" },
              { value: "rent", label: "For rent" },
            ]}
          />
        </Field>

        <Field>
          <FieldLabel htmlFor={id("propertyType")}>Property type</FieldLabel>
          <SimpleSelect
            id={id("propertyType")}
            value={draft.propertyType}
            onValueChange={(value) => set("propertyType")(value || ANY)}
            options={typeOptions}
          />
        </Field>

        <Field>
          <FieldLabel htmlFor={id("city")}>City</FieldLabel>
          <SimpleSelect id={id("city")} value={draft.city} onValueChange={(value) => set("city")(value || ANY)} options={cityOptions} />
        </Field>

        <fieldset className="space-y-2">
          <legend className="text-sm font-medium">Price (THB)</legend>
          <div className="grid grid-cols-2 gap-2">
            <Input
              aria-label="Minimum price"
              inputMode="numeric"
              type="number"
              min={0}
              placeholder="Min"
              value={draft.minPrice}
              onChange={(event) => set("minPrice")(event.target.value)}
              aria-invalid={!!priceError || undefined}
            />
            <Input
              aria-label="Maximum price"
              inputMode="numeric"
              type="number"
              min={0}
              placeholder="Max"
              value={draft.maxPrice}
              onChange={(event) => set("maxPrice")(event.target.value)}
              aria-invalid={!!priceError || undefined}
            />
          </div>
          {priceError && (
            <p role="alert" className="text-sm text-destructive">
              {priceError}
            </p>
          )}
        </fieldset>

        <div className="grid grid-cols-2 gap-3">
          <Field>
            <FieldLabel htmlFor={id("minBedrooms")}>Bedrooms</FieldLabel>
            <SimpleSelect
              id={id("minBedrooms")}
              value={draft.minBedrooms || ANY}
              onValueChange={(value) => set("minBedrooms")(value === ANY ? "" : value)}
              options={ROOM_OPTIONS}
            />
          </Field>
          <Field>
            <FieldLabel htmlFor={id("minBathrooms")}>Bathrooms</FieldLabel>
            <SimpleSelect
              id={id("minBathrooms")}
              value={draft.minBathrooms || ANY}
              onValueChange={(value) => set("minBathrooms")(value === ANY ? "" : value)}
              options={ROOM_OPTIONS}
            />
          </Field>
        </div>

        <fieldset className="space-y-2">
          <legend className="text-sm font-medium">Area (m²)</legend>
          <div className="grid grid-cols-2 gap-2">
            <Input
              aria-label="Minimum area in square metres"
              type="number"
              inputMode="numeric"
              min={0}
              placeholder="Min"
              value={draft.minArea}
              onChange={(event) => set("minArea")(event.target.value)}
              aria-invalid={!!areaError || undefined}
            />
            <Input
              aria-label="Maximum area in square metres"
              type="number"
              inputMode="numeric"
              min={0}
              placeholder="Max"
              value={draft.maxArea}
              onChange={(event) => set("maxArea")(event.target.value)}
              aria-invalid={!!areaError || undefined}
            />
          </div>
          {areaError && (
            <p role="alert" className="text-sm text-destructive">
              {areaError}
            </p>
          )}
        </fieldset>

        <div className="flex flex-col gap-2">
          <Button type="submit">
            <SlidersHorizontal aria-hidden="true" />
            Apply filters
          </Button>
          <Button type="button" variant="ghost" onClick={onClear}>
            <RotateCcw aria-hidden="true" />
            Clear filters
          </Button>
        </div>
      </FieldGroup>
    </form>
  )
}
