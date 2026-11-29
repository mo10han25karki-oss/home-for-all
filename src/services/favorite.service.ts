import { ApiError } from "@/lib/errors"
import { delay, nowIso, readDb, writeDb } from "@/lib/mock-db"
import type { PropertyWithDetails } from "@/types"

import { findPropertyOrThrow, requireActor, withDetails } from "./shared"

/** Property ids the user has favorited. */
export async function listFavoriteIds(actorId: string): Promise<string[]> {
  await delay(150)
  const db = readDb()
  const actor = requireActor(db, actorId)
  return db.favorites.filter((favorite) => favorite.userId === actor.id).map((f) => f.propertyId)
}

/** Favorited listings that are still active, newest favorite first. */
export async function listFavorites(actorId: string): Promise<PropertyWithDetails[]> {
  await delay()
  const db = readDb()
  const actor = requireActor(db, actorId)
  return db.favorites
    .filter((favorite) => favorite.userId === actor.id)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .map((favorite) => db.properties.find((property) => property.id === favorite.propertyId))
    .filter((property) => property !== undefined && property.status === "active")
    .map((property) => withDetails(db, property!))
}

/** Adds or removes a favorite. Returns the new state. */
export async function toggleFavorite(
  actorId: string,
  propertyId: string
): Promise<{ propertyId: string; isFavorite: boolean }> {
  await delay(200)
  const db = readDb()
  const actor = requireActor(db, actorId)
  const property = findPropertyOrThrow(db, propertyId)
  const exists = db.favorites.some(
    (favorite) => favorite.userId === actor.id && favorite.propertyId === propertyId
  )
  if (exists) {
    db.favorites = db.favorites.filter(
      (favorite) => !(favorite.userId === actor.id && favorite.propertyId === propertyId)
    )
  } else {
    if (property.status !== "active") {
      throw new ApiError("VALIDATION", "Only active listings can be saved.")
    }
    db.favorites.push({ userId: actor.id, propertyId, createdAt: nowIso() })
  }
  writeDb(db)
  return { propertyId, isFavorite: !exists }
}
