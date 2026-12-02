import { beforeEach, describe, expect, it, vi } from "vitest"

import { seedProperties } from "@/data"
import { ApiError } from "@/lib/errors"
import { readDb } from "@/lib/mock-db"
import type { PropertyFormValues } from "@/schemas/property.schema"

import {
  applyPropertyFilters,
  changePropertyStatus,
  createProperty,
  deleteProperty,
  getPropertyById,
  listProperties,
  updateProperty,
} from "./property.service"

// Skip the fake network latency in tests.
vi.mock("@/lib/mock-db", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/lib/mock-db")>()
  return { ...actual, delay: () => Promise.resolve() }
})

const activeSeed = seedProperties.filter((property) => property.status === "active")

const validInput: PropertyFormValues = {
  title: "Test house in Thonglor",
  description: "A lovely test house close to BTS Thong Lo.",
  price: 25_000_000,
  listingType: "sale",
  propertyType: "house",
  address: "Sukhumvit Soi 55",
  city: "Bangkok",
  district: "Bangkok",
  bedrooms: 3,
  bathrooms: 2,
  areaSqm: 150,
  amenityIds: ["amenity-parking"],
}

async function expectApiError(promise: Promise<unknown>, code: ApiError["code"]) {
  await expect(promise).rejects.toBeInstanceOf(ApiError)
  await expect(promise).rejects.toMatchObject({ code })
}

describe("applyPropertyFilters", () => {
  it("searches title, address, city and district case-insensitively", () => {
    const result = applyPropertyFilters(activeSeed, { search: "NIMMAN" })
    expect(result.length).toBeGreaterThan(0)
    expect(result.every((p) => `${p.title} ${p.address}`.toLowerCase().includes("nimman"))).toBe(true)

    const byDistrict = applyPropertyFilters(activeSeed, { search: "chon buri" })
    expect(byDistrict.every((p) => p.district === "Chon Buri")).toBe(true)
  })

  it("filters by city, type and listing type", () => {
    const result = applyPropertyFilters(activeSeed, { city: "chiang mai", listingType: "rent" })
    expect(result.length).toBeGreaterThan(0)
    expect(result.every((p) => p.city === "Chiang Mai" && p.listingType === "rent")).toBe(true)

    const land = applyPropertyFilters(activeSeed, { propertyType: "land" })
    expect(land.every((p) => p.propertyType === "land")).toBe(true)
  })

  it("filters by price, rooms and area ranges (inclusive)", () => {
    const result = applyPropertyFilters(activeSeed, {
      minPrice: 2_400_000,
      maxPrice: 12_000_000,
      minBedrooms: 3,
      minBathrooms: 2,
      minArea: 100,
      maxArea: 250,
    })
    expect(result.length).toBeGreaterThan(0)
    for (const p of result) {
      expect(p.price).toBeGreaterThanOrEqual(2_400_000)
      expect(p.price).toBeLessThanOrEqual(12_000_000)
      expect(p.bedrooms).toBeGreaterThanOrEqual(3)
      expect(p.bathrooms).toBeGreaterThanOrEqual(2)
      expect(p.areaSqm).toBeGreaterThanOrEqual(100)
      expect(p.areaSqm).toBeLessThanOrEqual(250)
    }
  })

  it("sorts by price and by newest", () => {
    const asc = applyPropertyFilters(activeSeed, { sort: "price_asc" }).map((p) => p.price)
    expect(asc).toEqual([...asc].sort((a, b) => a - b))
    const desc = applyPropertyFilters(activeSeed, { sort: "price_desc" }).map((p) => p.price)
    expect(desc).toEqual([...desc].sort((a, b) => b - a))
    const newest = applyPropertyFilters(activeSeed, {}).map((p) => p.createdAt)
    expect(newest).toEqual([...newest].sort().reverse())
  })

  it("does not mutate the input array", () => {
    const copy = [...activeSeed]
    applyPropertyFilters(activeSeed, { sort: "price_asc" })
    expect(activeSeed).toEqual(copy)
  })
})

describe("listProperties", () => {
  it("only returns active listings, with pagination (default 9 per page)", async () => {
    const page1 = await listProperties({})
    expect(page1.total).toBe(activeSeed.length)
    expect(page1.pageSize).toBe(9)
    expect(page1.items).toHaveLength(9)
    expect(page1.totalPages).toBe(Math.ceil(activeSeed.length / 9))
    expect(page1.items.every((p) => p.status === "active")).toBe(true)

    const page2 = await listProperties({ page: 2 })
    expect(page2.page).toBe(2)
    const ids1 = new Set(page1.items.map((p) => p.id))
    expect(page2.items.some((p) => ids1.has(p.id))).toBe(false)
  })

  it("clamps out-of-range pages and joins details", async () => {
    const result = await listProperties({ page: 999, pageSize: 5 })
    expect(result.page).toBe(result.totalPages)
    const first = result.items[0]
    expect(first.primaryImage?.isPrimary).toBe(true)
    expect(first.agent?.role).toBe("agent")
    expect(first.images.filter((image) => image.isPrimary)).toHaveLength(1)
  })

  it("returns copies that cannot corrupt the stored data", async () => {
    const result = await listProperties({ pageSize: 1 })
    result.items[0].title = "Changed by caller"
    const again = await listProperties({ pageSize: 1 })
    expect(again.items[0].title).not.toBe("Changed by caller")
  })
})

describe("property mutations and authorization", () => {
  beforeEach(() => {
    readDb() // seed a fresh database
  })

  it("creates agent listings as pending and admin listings as active", async () => {
    const byAgent = await createProperty("agent-1", validInput, [{ url: "data:image/png;base64,AAA", alt: "x" }])
    expect(byAgent.status).toBe("pending")
    expect(byAgent.agentId).toBe("agent-1")
    expect(byAgent.primaryImage?.url).toBe("data:image/png;base64,AAA")
    expect(byAgent.amenities.map((a) => a.id)).toEqual(["amenity-parking"])

    const byAdmin = await createProperty("user-admin", validInput)
    expect(byAdmin.status).toBe("active")
  })

  it("rejects normal users, unknown actors and invalid input", async () => {
    await expectApiError(createProperty("user-1", validInput), "FORBIDDEN")
    await expectApiError(createProperty("nobody", validInput), "UNAUTHENTICATED")
    await expectApiError(createProperty("agent-1", { ...validInput, title: "abc" }), "VALIDATION")
    await expectApiError(createProperty("agent-1", { ...validInput, price: -5 }), "VALIDATION")
  })

  it("stops agents from editing or deleting another agent's listing", async () => {
    // prop-02 belongs to agent-3
    await expectApiError(updateProperty("agent-1", "prop-02", validInput), "FORBIDDEN")
    await expectApiError(deleteProperty("agent-1", "prop-02"), "FORBIDDEN")
  })

  it("lets only admins approve pending listings", async () => {
    // prop-19 is a pending listing of agent-1
    await expectApiError(changePropertyStatus("agent-1", "prop-19", "active"), "FORBIDDEN")
    const approved = await changePropertyStatus("user-admin", "prop-19", "active")
    expect(approved.status).toBe("active")
  })

  it("deletes a listing together with its images, favorites and inquiries", async () => {
    // prop-01 (agent-1) has images, a favorite and an inquiry in the seed
    await deleteProperty("agent-1", "prop-01")
    const db = readDb()
    expect(db.properties.some((p) => p.id === "prop-01")).toBe(false)
    expect(db.propertyImages.some((i) => i.propertyId === "prop-01")).toBe(false)
    expect(db.favorites.some((f) => f.propertyId === "prop-01")).toBe(false)
    expect(db.inquiries.some((i) => i.propertyId === "prop-01")).toBe(false)
  })

  it("hides non-active listings from the public but not from the owner", async () => {
    // prop-20 is a draft of agent-1
    await expectApiError(getPropertyById("prop-20"), "NOT_FOUND")
    await expectApiError(getPropertyById("prop-20", "agent-2"), "NOT_FOUND")
    const own = await getPropertyById("prop-20", "agent-1")
    expect(own.status).toBe("draft")
  })
})
