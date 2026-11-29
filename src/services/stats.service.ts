import { ApiError } from "@/lib/errors"
import { delay, readDb } from "@/lib/mock-db"
import { isAdmin } from "@/lib/permissions"
import type { InquiryStatus, PropertyStatus, Role } from "@/types"

import { requireActor } from "./shared"

export type StatusCounts = Record<PropertyStatus, number>
export type InquiryCounts = Record<InquiryStatus, number> & { total: number }

export interface AgentStats {
  total: number
  byStatus: StatusCounts
  inquiries: InquiryCounts
}

export interface PlatformStats {
  users: Record<Role, number> & { total: number }
  listings: { total: number; featured: number; byStatus: StatusCounts }
  inquiries: InquiryCounts
  favorites: number
}

function emptyStatusCounts(): StatusCounts {
  return { draft: 0, pending: 0, active: 0, rejected: 0, sold: 0, rented: 0 }
}

function countInquiries(statuses: InquiryStatus[]): InquiryCounts {
  const counts: InquiryCounts = { new: 0, contacted: 0, closed: 0, total: statuses.length }
  for (const status of statuses) counts[status] += 1
  return counts
}

export async function getAgentStats(agentId: string): Promise<AgentStats> {
  await delay()
  const db = readDb()
  const listings = db.properties.filter((property) => property.agentId === agentId)
  const byStatus = emptyStatusCounts()
  for (const property of listings) byStatus[property.status] += 1
  return {
    total: listings.length,
    byStatus,
    inquiries: countInquiries(
      db.inquiries.filter((inquiry) => inquiry.agentId === agentId).map((inquiry) => inquiry.status)
    ),
  }
}

export async function getPlatformStats(actorId: string): Promise<PlatformStats> {
  await delay()
  const db = readDb()
  const actor = requireActor(db, actorId)
  if (!isAdmin(actor)) throw new ApiError("FORBIDDEN", "Only admins can view platform stats.")
  const users = { admin: 0, agent: 0, user: 0, total: db.profiles.length }
  for (const profile of db.profiles) users[profile.role] += 1
  const byStatus = emptyStatusCounts()
  for (const property of db.properties) byStatus[property.status] += 1
  return {
    users,
    listings: {
      total: db.properties.length,
      featured: db.properties.filter((property) => property.isFeatured).length,
      byStatus,
    },
    inquiries: countInquiries(db.inquiries.map((inquiry) => inquiry.status)),
    favorites: db.favorites.length,
  }
}
