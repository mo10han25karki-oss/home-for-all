import { describe, expect, it } from "vitest"

import { loginSchema, registerSchema } from "./auth.schema"
import { inquiryFormSchema } from "./inquiry.schema"
import { propertyFormSchema } from "./property.schema"

const validProperty = {
  title: "Modern house",
  description: "A bright modern house with a garden and parking.",
  price: 1_000_000,
  listingType: "sale",
  propertyType: "house",
  address: "Sukhumvit Soi 24",
  city: "Bangkok",
  district: "Bangkok",
  bedrooms: 3,
  bathrooms: 2,
  areaSqm: 120,
  amenityIds: [],
}

describe("propertyFormSchema", () => {
  it("accepts a valid property", () => {
    expect(propertyFormSchema.safeParse(validProperty).success).toBe(true)
  })

  it.each([
    ["title too short", { title: "Hi" }],
    ["title too long", { title: "x".repeat(121) }],
    ["description too short", { description: "Too short" }],
    ["price zero", { price: 0 }],
    ["price NaN (empty input)", { price: Number.NaN }],
    ["unknown listing type", { listingType: "lease" }],
    ["unknown property type", { propertyType: "castle" }],
    ["missing city", { city: "  " }],
    ["fractional bedrooms", { bedrooms: 1.5 }],
    ["too many bathrooms", { bathrooms: 51 }],
    ["negative area", { areaSqm: -1 }],
  ])("rejects %s", (_label, override) => {
    expect(propertyFormSchema.safeParse({ ...validProperty, ...override }).success).toBe(false)
  })
})

describe("inquiryFormSchema", () => {
  const valid = { name: "Somchai", email: "somchai@example.com", phone: "+66 81-234-5678", message: "Is this still available?" }

  it("accepts a valid inquiry", () => {
    expect(inquiryFormSchema.safeParse(valid).success).toBe(true)
  })

  it.each([
    ["short name", { name: "S" }],
    ["bad email", { email: "not-an-email" }],
    ["letters in phone", { phone: "08123abc" }],
    ["phone too short", { phone: "12345" }],
    ["short message", { message: "Hi" }],
    ["long message", { message: "x".repeat(1001) }],
  ])("rejects %s", (_label, override) => {
    expect(inquiryFormSchema.safeParse({ ...valid, ...override }).success).toBe(false)
  })
})

describe("auth schemas", () => {
  it("requires a valid email and a password to log in", () => {
    expect(loginSchema.safeParse({ email: "a@b.co", password: "x" }).success).toBe(true)
    expect(loginSchema.safeParse({ email: "nope", password: "x" }).success).toBe(false)
    expect(loginSchema.safeParse({ email: "a@b.co", password: "" }).success).toBe(false)
  })

  it("requires matching passwords of at least 8 characters to register", () => {
    const base = { fullName: "Hari", email: "hari@example.com", phone: "9841000000", password: "password123", confirmPassword: "password123" }
    expect(registerSchema.safeParse(base).success).toBe(true)
    expect(registerSchema.safeParse({ ...base, password: "short", confirmPassword: "short" }).success).toBe(false)
    const mismatch = registerSchema.safeParse({ ...base, confirmPassword: "different1" })
    expect(mismatch.success).toBe(false)
    expect(mismatch.error?.issues[0]?.path).toEqual(["confirmPassword"])
  })
})
