import type { z } from "zod"

import { ApiError } from "@/lib/errors"

/** Parses input with a Zod schema, throwing ApiError("VALIDATION") on failure. */
export function validate<T extends z.ZodType>(schema: T, input: unknown): z.infer<T> {
  const result = schema.safeParse(input)
  if (!result.success) {
    const first = result.error.issues[0]
    const path = first?.path.join(".")
    const message = first ? (path ? `${path}: ${first.message}` : first.message) : "Invalid input"
    throw new ApiError("VALIDATION", message)
  }
  return result.data
}
