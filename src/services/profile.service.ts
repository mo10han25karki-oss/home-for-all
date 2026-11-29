import { ApiError } from "@/lib/errors"
import { delay, nowIso, readDb, writeDb } from "@/lib/mock-db"
import { canEditProfile, canManageUsers } from "@/lib/permissions"
import { profileFormSchema, roleSchema, type ProfileFormValues } from "@/schemas/profile.schema"
import { validate } from "@/schemas/validate"
import type { Profile, Role } from "@/types"

import { requireActor } from "./shared"

export async function getProfile(id: string): Promise<Profile> {
  await delay(200)
  const profile = readDb().profiles.find((item) => item.id === id)
  if (!profile) throw new ApiError("NOT_FOUND", "Profile not found.")
  return profile
}

/** Users can only edit their own profile. Role and email are not editable here. */
export async function updateProfile(
  actorId: string,
  id: string,
  input: ProfileFormValues
): Promise<Profile> {
  await delay()
  const values = validate(profileFormSchema, input)
  const db = readDb()
  const actor = requireActor(db, actorId)
  if (!canEditProfile(actor, id)) throw new ApiError("FORBIDDEN", "You can only edit your own profile.")
  const profile = db.profiles.find((item) => item.id === id)
  if (!profile) throw new ApiError("NOT_FOUND", "Profile not found.")
  profile.fullName = values.fullName
  profile.phone = values.phone
  profile.avatarUrl = values.avatarUrl || null
  profile.bio = values.bio || null
  profile.agencyName = values.agencyName || null
  profile.updatedAt = nowIso()
  writeDb(db)
  return { ...profile }
}

export async function listProfiles(actorId: string): Promise<Profile[]> {
  await delay()
  const db = readDb()
  const actor = requireActor(db, actorId)
  if (!canManageUsers(actor)) throw new ApiError("FORBIDDEN", "Only admins can view users.")
  return db.profiles.sort((a, b) => a.fullName.localeCompare(b.fullName))
}

export async function updateUserRole(actorId: string, userId: string, role: Role): Promise<Profile> {
  await delay()
  const nextRole = validate(roleSchema, role)
  const db = readDb()
  const actor = requireActor(db, actorId)
  if (!canManageUsers(actor)) throw new ApiError("FORBIDDEN", "Only admins can change roles.")
  if (actor.id === userId) throw new ApiError("FORBIDDEN", "You can't change your own role.")
  const profile = db.profiles.find((item) => item.id === userId)
  if (!profile) throw new ApiError("NOT_FOUND", "User not found.")
  if (profile.role === "agent" && nextRole !== "agent") {
    const listings = db.properties.filter((property) => property.agentId === userId).length
    if (listings > 0) {
      throw new ApiError(
        "CONFLICT",
        `This agent still has ${listings} listing(s). Delete or reassign them first.`
      )
    }
  }
  profile.role = nextRole
  profile.updatedAt = nowIso()
  writeDb(db)
  return { ...profile }
}

/** Deletes a user with their credentials, favorites and (for agents) listings. */
export async function deleteUser(actorId: string, userId: string): Promise<void> {
  await delay()
  const db = readDb()
  const actor = requireActor(db, actorId)
  if (!canManageUsers(actor)) throw new ApiError("FORBIDDEN", "Only admins can delete users.")
  if (actor.id === userId) throw new ApiError("FORBIDDEN", "You can't delete your own account.")
  if (!db.profiles.some((item) => item.id === userId)) throw new ApiError("NOT_FOUND", "User not found.")

  const propertyIds = new Set(
    db.properties.filter((property) => property.agentId === userId).map((property) => property.id)
  )
  db.profiles = db.profiles.filter((item) => item.id !== userId)
  db.credentials = db.credentials.filter((item) => item.userId !== userId)
  db.favorites = db.favorites.filter(
    (item) => item.userId !== userId && !propertyIds.has(item.propertyId)
  )
  db.properties = db.properties.filter((item) => !propertyIds.has(item.id))
  db.propertyImages = db.propertyImages.filter((item) => !propertyIds.has(item.propertyId))
  db.propertyAmenities = db.propertyAmenities.filter((item) => !propertyIds.has(item.propertyId))
  db.inquiries = db.inquiries
    .filter((item) => !propertyIds.has(item.propertyId))
    .map((item) => (item.userId === userId ? { ...item, userId: null } : item))
  writeDb(db)
}
