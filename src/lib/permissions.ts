/**
 * Pure permission rules. The actor is always a Profile loaded from the stored
 * database by the service layer — never a role sent from the UI.
 */
import type { Inquiry, Profile, Property, PropertyStatus } from "@/types"

type Actor = Pick<Profile, "id" | "role">

export function isAdmin(actor: Actor | null | undefined): boolean {
  return actor?.role === "admin"
}

export function isAgent(actor: Actor | null | undefined): boolean {
  return actor?.role === "agent"
}

/** Agents and admins may create listings. */
export function canCreateProperty(actor: Actor | null | undefined): boolean {
  return isAgent(actor) || isAdmin(actor)
}

/** Edit, delete and manage images: owning agent or any admin. */
export function canManageProperty(
  actor: Actor | null | undefined,
  property: Pick<Property, "agentId">
): boolean {
  if (!actor) return false
  if (isAdmin(actor)) return true
  return isAgent(actor) && property.agentId === actor.id
}

/** Only admins can approve or reject pending listings. */
export function canApproveProperty(actor: Actor | null | undefined): boolean {
  return isAdmin(actor)
}

/**
 * Status changes an owning agent may make on their own listing.
 * Pending listings can only be moved by an admin, so agents can never skip
 * moderation (a draft can only come from an already-approved listing).
 */
const AGENT_TRANSITIONS: Record<PropertyStatus, PropertyStatus[]> = {
  active: ["draft", "sold", "rented"],
  draft: ["active"],
  pending: [],
  rejected: ["pending"],
  sold: ["active"],
  rented: ["active"],
}

export function getAllowedStatusTransitions(
  actor: Actor | null | undefined,
  property: Pick<Property, "agentId" | "status" | "listingType">
): PropertyStatus[] {
  if (!actor) return []
  const all: PropertyStatus[] = ["draft", "pending", "active", "rejected", "sold", "rented"]
  let next: PropertyStatus[]
  if (isAdmin(actor)) {
    next = all.filter((status) => status !== property.status)
  } else if (canManageProperty(actor, property)) {
    next = AGENT_TRANSITIONS[property.status]
  } else {
    return []
  }
  // "sold" only makes sense for sale listings, "rented" for rentals.
  return next.filter((status) => {
    if (status === "sold") return property.listingType === "sale"
    if (status === "rented") return property.listingType === "rent"
    return true
  })
}

export function canChangePropertyStatus(
  actor: Actor | null | undefined,
  property: Pick<Property, "agentId" | "status" | "listingType">,
  nextStatus: PropertyStatus
): boolean {
  return getAllowedStatusTransitions(actor, property).includes(nextStatus)
}

/** Owning agent or admin may update an inquiry. */
export function canManageInquiry(
  actor: Actor | null | undefined,
  inquiry: Pick<Inquiry, "agentId">
): boolean {
  if (!actor) return false
  return isAdmin(actor) || inquiry.agentId === actor.id
}

/** Users may only edit their own profile. */
export function canEditProfile(actor: Actor | null | undefined, profileId: string): boolean {
  return !!actor && actor.id === profileId
}

export function canManageUsers(actor: Actor | null | undefined): boolean {
  return isAdmin(actor)
}

export function canManageCategories(actor: Actor | null | undefined): boolean {
  return isAdmin(actor)
}

/** Can view the agent dashboard. */
export function canAccessDashboard(actor: Actor | null | undefined): boolean {
  return isAgent(actor) || isAdmin(actor)
}
