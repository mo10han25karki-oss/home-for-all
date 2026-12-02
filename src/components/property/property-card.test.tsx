import { screen } from "@testing-library/react"
import { afterEach, describe, expect, it } from "vitest"

import { seedProfiles, seedProperties, seedPropertyImages } from "@/data"
import { useCurrencyStore } from "@/store/currency-store"
import { renderWithProviders } from "@/test/utils"
import type { PropertyWithDetails } from "@/types"

import { PropertyCard } from "./property-card"

function makeProperty(overrides: Partial<PropertyWithDetails> = {}): PropertyWithDetails {
  const base = seedProperties[0]
  const images = seedPropertyImages.filter((image) => image.propertyId === base.id)
  return {
    ...base,
    images,
    amenities: [],
    agent: seedProfiles.find((profile) => profile.id === base.agentId) ?? null,
    primaryImage: images[0] ?? null,
    ...overrides,
  }
}

describe("PropertyCard", () => {
  afterEach(() => useCurrencyStore.setState({ currency: "THB" }))

  it("shows the title, price, location, badges and specs", () => {
    renderWithProviders(<PropertyCard property={makeProperty()} />)
    expect(screen.getByRole("heading", { name: /Modern 4-Bedroom Family House/ })).toBeInTheDocument()
    expect(screen.getByText("฿12,900,000")).toBeInTheDocument()
    expect(screen.getByText("For sale")).toBeInTheDocument()
    expect(screen.getByText("Featured")).toBeInTheDocument()
    expect(screen.getByText("Bangkok")).toBeInTheDocument()
    expect(screen.getByText("230 m²")).toBeInTheDocument()
  })

  it("links to the detail page", () => {
    renderWithProviders(<PropertyCard property={makeProperty()} />)
    expect(screen.getByRole("link")).toHaveAttribute("href", "/properties/prop-01")
  })

  it("shows monthly rent for rentals", () => {
    renderWithProviders(<PropertyCard property={makeProperty({ listingType: "rent", price: 65000 })} />)
    expect(screen.getByText(/65,000\/month/)).toBeInTheDocument()
    expect(screen.getByText("For rent")).toBeInTheDocument()
  })

  it("shows the price in the currency picked in the header", () => {
    useCurrencyStore.setState({ currency: "USD" })
    renderWithProviders(<PropertyCard property={makeProperty({ price: 100000 })} />)
    expect(screen.getByText("$3,080")).toBeInTheDocument()
  })

  it("hides the favorite button for logged-out visitors", () => {
    renderWithProviders(<PropertyCard property={makeProperty()} />)
    expect(screen.queryByRole("button", { name: /favorites/i })).not.toBeInTheDocument()
  })

  it("falls back to a placeholder when there is no photo", () => {
    renderWithProviders(<PropertyCard property={makeProperty({ images: [], primaryImage: null })} />)
    expect(screen.getByRole("img", { name: /Modern 4-Bedroom/ })).toBeInTheDocument()
  })
})
