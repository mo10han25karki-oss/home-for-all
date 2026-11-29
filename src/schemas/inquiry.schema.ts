import { z } from "zod"

export const PHONE_REGEX = /^[0-9+\-\s]{7,20}$/

export const inquiryFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Name must be at least 2 characters")
    .max(80, "Name must be at most 80 characters"),
  email: z.email("Enter a valid email address"),
  phone: z
    .string()
    .trim()
    .regex(PHONE_REGEX, "Use 7–20 digits, spaces, + or -"),
  message: z
    .string()
    .trim()
    .min(10, "Message must be at least 10 characters")
    .max(1000, "Message must be at most 1000 characters"),
})

export type InquiryFormValues = z.infer<typeof inquiryFormSchema>

export const inquiryStatusSchema = z.enum(["new", "contacted", "closed"])
