import { ApiError } from "@/lib/errors"
import { createId, delay, nowIso, readDb, writeDb } from "@/lib/mock-db"
import { canManageInquiry, isAdmin } from "@/lib/permissions"
import {
  inquiryFormSchema,
  inquiryStatusSchema,
  type InquiryFormValues,
} from "@/schemas/inquiry.schema"
import { validate } from "@/schemas/validate"
import type { Inquiry, InquiryStatus, Property } from "@/types"

import { byNewest, findPropertyOrThrow, requireActor } from "./shared"

export type InquiryWithProperty = Inquiry & {
  property: Pick<Property, "id" | "title" | "city"> | null
}

export interface CreateInquiryInput extends InquiryFormValues {
  propertyId: string
  /** Logged-in user id, if any. Verified against stored profiles. */
  userId?: string | null
}

/** Anyone (logged in or not) can contact an agent about an active listing. */
export async function createInquiry(input: CreateInquiryInput): Promise<Inquiry> {
  await delay()
  const values = validate(inquiryFormSchema, input)
  const db = readDb()
  const property = findPropertyOrThrow(db, input.propertyId)
  if (property.status !== "active") {
    throw new ApiError("VALIDATION", "This listing is not accepting inquiries.")
  }
  const userId =
    input.userId && db.profiles.some((profile) => profile.id === input.userId) ? input.userId : null
  const now = nowIso()
  const inquiry: Inquiry = {
    ...values,
    id: createId(),
    propertyId: property.id,
    agentId: property.agentId,
    userId,
    status: "new",
    createdAt: now,
    updatedAt: now,
  }
  db.inquiries.push(inquiry)
  writeDb(db)
  return { ...inquiry }
}

function withProperty(properties: Property[], inquiry: Inquiry): InquiryWithProperty {
  const property = properties.find((item) => item.id === inquiry.propertyId)
  return {
    ...inquiry,
    property: property ? { id: property.id, title: property.title, city: property.city } : null,
  }
}

/** Inquiries for the acting agent's listings. */
export async function listAgentInquiries(actorId: string): Promise<InquiryWithProperty[]> {
  await delay()
  const db = readDb()
  const actor = requireActor(db, actorId)
  return db.inquiries
    .filter((inquiry) => inquiry.agentId === actor.id)
    .sort(byNewest)
    .map((inquiry) => withProperty(db.properties, inquiry))
}

export async function listAllInquiries(actorId: string): Promise<InquiryWithProperty[]> {
  await delay()
  const db = readDb()
  const actor = requireActor(db, actorId)
  if (!isAdmin(actor)) throw new ApiError("FORBIDDEN", "Only admins can view all inquiries.")
  return [...db.inquiries].sort(byNewest).map((inquiry) => withProperty(db.properties, inquiry))
}

export async function updateInquiryStatus(
  actorId: string,
  id: string,
  status: InquiryStatus
): Promise<Inquiry> {
  await delay()
  const nextStatus = validate(inquiryStatusSchema, status)
  const db = readDb()
  const actor = requireActor(db, actorId)
  const inquiry = db.inquiries.find((item) => item.id === id)
  if (!inquiry) throw new ApiError("NOT_FOUND", "Inquiry not found.")
  if (!canManageInquiry(actor, inquiry)) {
    throw new ApiError("FORBIDDEN", "You can only update inquiries for your own listings.")
  }
  inquiry.status = nextStatus
  inquiry.updatedAt = nowIso()
  writeDb(db)
  return { ...inquiry }
}
