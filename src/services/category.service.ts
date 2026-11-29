import { z } from "zod"

import { ApiError } from "@/lib/errors"
import { delay, readDb, writeDb } from "@/lib/mock-db"
import { canManageCategories } from "@/lib/permissions"
import { validate } from "@/schemas/validate"
import type { Category, PropertyType } from "@/types"

import { requireActor } from "./shared"

export const categoryUpdateSchema = z.object({
  label: z.string().trim().min(2, "Label must be at least 2 characters").max(40),
  description: z.string().trim().max(200, "Description must be at most 200 characters"),
  isActive: z.boolean(),
})

export type CategoryUpdate = z.infer<typeof categoryUpdateSchema>

/** All categories. Pass `activeOnly` for public screens. */
export async function listCategories(options: { activeOnly?: boolean } = {}): Promise<Category[]> {
  await delay()
  const categories = readDb().categories
  return options.activeOnly ? categories.filter((category) => category.isActive) : categories
}

export async function updateCategory(
  actorId: string,
  id: PropertyType,
  input: CategoryUpdate
): Promise<Category> {
  await delay()
  const values = validate(categoryUpdateSchema, input)
  const db = readDb()
  const actor = requireActor(db, actorId)
  if (!canManageCategories(actor)) throw new ApiError("FORBIDDEN", "Only admins can edit categories.")
  const category = db.categories.find((item) => item.id === id)
  if (!category) throw new ApiError("NOT_FOUND", "Category not found.")
  Object.assign(category, values)
  writeDb(db)
  return { ...category }
}
