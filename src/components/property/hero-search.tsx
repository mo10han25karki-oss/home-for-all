import { Search } from "lucide-react"
import { useState, type FormEvent } from "react"
import { useNavigate } from "react-router"

import { SimpleSelect } from "@/components/common/simple-select"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useCategories } from "@/hooks/use-categories"

const LISTING_OPTIONS = [
  { value: "any", label: "Buy or rent" },
  { value: "sale", label: "Buy" },
  { value: "rent", label: "Rent" },
]

export function HeroSearch() {
  const navigate = useNavigate()
  const categories = useCategories(true)
  const [search, setSearch] = useState("")
  const [listingType, setListingType] = useState("any")
  const [propertyType, setPropertyType] = useState("any")

  const typeOptions = [
    { value: "any", label: "Any type" },
    ...(categories.data ?? []).map((category) => ({ value: category.id, label: category.label })),
  ]

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const params = new URLSearchParams()
    if (search.trim()) params.set("search", search.trim())
    if (listingType !== "any") params.set("listingType", listingType)
    if (propertyType !== "any") params.set("propertyType", propertyType)
    const query = params.toString()
    navigate(`/properties${query ? `?${query}` : ""}`)
  }

  return (
    <form
      onSubmit={handleSubmit}
      role="search"
      aria-label="Search properties"
      className="grid gap-2 rounded-2xl bg-background p-3 text-foreground shadow-xl sm:grid-cols-[1fr_auto_auto_auto] sm:items-center"
    >
      <label htmlFor="hero-search" className="sr-only">
        City, district or address
      </label>
      <Input
        id="hero-search"
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        placeholder="City, district or address (e.g. Lalitpur)"
        className="h-10"
      />
      <SimpleSelect
        value={listingType}
        onValueChange={(value) => setListingType(value || "any")}
        options={LISTING_OPTIONS}
        aria-label="Buy or rent"
        className="h-10 sm:w-36"
      />
      <SimpleSelect
        value={propertyType}
        onValueChange={(value) => setPropertyType(value || "any")}
        options={typeOptions}
        aria-label="Property type"
        className="h-10 sm:w-40"
      />
      <Button type="submit" size="lg" className="h-10 px-5">
        <Search aria-hidden="true" />
        Search
      </Button>
    </form>
  )
}
