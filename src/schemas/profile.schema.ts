import { z } from "zod"

import { PHONE_REGEX } from "./inquiry.schema"

const optionalText = (max: number) =>
  z.string().trim().max(max, `Must be at most ${max} characters`)

export const profileFormSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Name must be at least 2 characters")
    .max(80, "Name must be at most 80 characters"),
  phone: z.string().trim().regex(PHONE_REGEX, "Use 7–20 digits, spaces, + or -"),
  avatarUrl: z.union([z.literal(""), z.url("Enter a valid URL (https://...)")]),
  bio: optionalText(1000),
  agencyName: optionalText(120),
})

export type ProfileFormValues = z.infer<typeof profileFormSchema>

export const roleSchema = z.enum(["admin", "agent", "user"])
