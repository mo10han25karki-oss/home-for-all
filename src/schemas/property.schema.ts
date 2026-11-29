import { z } from "zod"

export const LISTING_TYPES = ["sale", "rent"] as const
export const PROPERTY_TYPES = ["house", "apartment", "condo", "land", "commercial"] as const
export const PROPERTY_STATUSES = [
  "draft",
  "pending",
  "active",
  "rejected",
  "sold",
  "rented",
] as const

const count = (label: string) =>
  z
    .number({ error: `${label} is required` })
    .int(`${label} must be a whole number`)
    .min(0, `${label} cannot be negative`)
    .max(50, `${label} cannot be more than 50`)

export const propertyFormSchema = z.object({
  title: z
    .string()
    .trim()
    .min(5, "Title must be at least 5 characters")
    .max(120, "Title must be at most 120 characters"),
  description: z
    .string()
    .trim()
    .min(20, "Description must be at least 20 characters")
    .max(5000, "Description must be at most 5000 characters"),
  price: z
    .number({ error: "Price is required" })
    .positive("Price must be greater than 0"),
  listingType: z.enum(LISTING_TYPES, { error: "Choose sale or rent" }),
  propertyType: z.enum(PROPERTY_TYPES, { error: "Choose a property type" }),
  address: z.string().trim().min(1, "Address is required").max(200),
  city: z.string().trim().min(1, "City is required").max(80),
  district: z.string().trim().min(1, "District is required").max(80),
  bedrooms: count("Bedrooms"),
  bathrooms: count("Bathrooms"),
  areaSqm: z
    .number({ error: "Area is required" })
    .positive("Area must be greater than 0"),
  amenityIds: z.array(z.string()),
})

export type PropertyFormValues = z.infer<typeof propertyFormSchema>

export const propertyStatusSchema = z.enum(PROPERTY_STATUSES)

export const newImageSchema = z.object({
  url: z.string().min(1, "Image URL is required"),
  alt: z.string().max(200),
})

export const newImagesSchema = z.array(newImageSchema)
