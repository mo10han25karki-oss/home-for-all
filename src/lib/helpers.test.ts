import { describe, expect, it } from "vitest"

import { countActiveFilters, filtersToParams, parseFilterParams } from "./filter-params"
import { formatPrice, initials } from "./format"
import { getPageItems } from "./pagination"
import { safeRedirect } from "./safe-redirect"

describe("filter URL params", () => {
  it("round-trips valid filters and drops defaults", () => {
    const filters = { search: "nimman", propertyType: "house" as const, minPrice: 100, sort: "price_asc" as const, page: 2 }
    const params = filtersToParams(filters)
    expect(parseFilterParams(params)).toEqual(filters)
    expect(filtersToParams({ sort: "newest", page: 1 }).toString()).toBe("")
  })

  it("ignores invalid values", () => {
    const parsed = parseFilterParams(new URLSearchParams("propertyType=castle&minPrice=abc&maxPrice=-5&sort=random&page=0"))
    expect(parsed).toEqual({})
  })

  it("counts active filters without sort and page", () => {
    expect(countActiveFilters({ search: "x", city: "Chiang Mai", sort: "price_desc", page: 3 })).toBe(2)
  })
})

describe("getPageItems", () => {
  it("shows every page when there are few", () => {
    expect(getPageItems(2, 5)).toEqual([1, 2, 3, 4, 5])
  })
  it("adds ellipses around the current page", () => {
    expect(getPageItems(5, 10)).toEqual([1, "ellipsis", 4, 5, 6, "ellipsis", 10])
    expect(getPageItems(1, 10)).toEqual([1, 2, "ellipsis", 10])
  })
})

describe("format helpers", () => {
  it("formats THB prices with a monthly suffix for rent", () => {
    expect(formatPrice(15500, "rent")).toBe("฿15,500/month")
    expect(formatPrice(12900000, "sale")).toBe("฿12,900,000")
  })
  it("converts to the chosen display currency", () => {
    expect(formatPrice(100000, "sale", "USD")).toBe("$3,080")
    expect(formatPrice(10000, "rent", "NPR")).toMatch(/42,000\/month$/)
  })
  it("builds initials", () => {
    expect(initials("Ramesh Adhikari")).toBe("RA")
    expect(initials("  sita  ")).toBe("S")
  })
})

describe("safeRedirect", () => {
  it("only allows same-site paths", () => {
    expect(safeRedirect("/dashboard")).toBe("/dashboard")
    expect(safeRedirect("https://evil.example")).toBe("/")
    expect(safeRedirect("//evil.example")).toBe("/")
    expect(safeRedirect(null, "/home")).toBe("/home")
  })
})
