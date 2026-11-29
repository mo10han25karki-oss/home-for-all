import { describe, expect, it } from "vitest"

import {
  canAccessDashboard,
  canApproveProperty,
  canChangePropertyStatus,
  canCreateProperty,
  canEditProfile,
  canManageInquiry,
  canManageProperty,
  canManageUsers,
  getAllowedStatusTransitions,
} from "./permissions"

const admin = { id: "admin-1", role: "admin" as const }
const agent = { id: "agent-1", role: "agent" as const }
const otherAgent = { id: "agent-2", role: "agent" as const }
const user = { id: "user-1", role: "user" as const }

const ownSale = { agentId: "agent-1", status: "active" as const, listingType: "sale" as const }
const ownRent = { agentId: "agent-1", status: "active" as const, listingType: "rent" as const }

describe("property permissions", () => {
  it("lets only agents and admins create listings", () => {
    expect(canCreateProperty(agent)).toBe(true)
    expect(canCreateProperty(admin)).toBe(true)
    expect(canCreateProperty(user)).toBe(false)
    expect(canCreateProperty(null)).toBe(false)
  })

  it("lets agents manage only their own listings, admins manage any", () => {
    expect(canManageProperty(agent, ownSale)).toBe(true)
    expect(canManageProperty(otherAgent, ownSale)).toBe(false)
    expect(canManageProperty(user, { agentId: "user-1" })).toBe(false)
    expect(canManageProperty(admin, ownSale)).toBe(true)
    expect(canManageProperty(undefined, ownSale)).toBe(false)
  })

  it("only lets admins approve", () => {
    expect(canApproveProperty(admin)).toBe(true)
    expect(canApproveProperty(agent)).toBe(false)
  })

  it("gives agents unpublish / sold transitions on active sale listings", () => {
    expect(getAllowedStatusTransitions(agent, ownSale)).toEqual(["draft", "sold"])
    expect(getAllowedStatusTransitions(agent, ownRent)).toEqual(["draft", "rented"])
  })

  it("never lets an agent move a pending listing (no skipping moderation)", () => {
    const pending = { ...ownSale, status: "pending" as const }
    expect(getAllowedStatusTransitions(agent, pending)).toEqual([])
    expect(canChangePropertyStatus(agent, pending, "active")).toBe(false)
    expect(canChangePropertyStatus(admin, pending, "active")).toBe(true)
    expect(canChangePropertyStatus(admin, pending, "rejected")).toBe(true)
  })

  it("lets agents resubmit rejected listings for review", () => {
    const rejected = { ...ownSale, status: "rejected" as const }
    expect(getAllowedStatusTransitions(agent, rejected)).toEqual(["pending"])
  })

  it("gives other agents and users no transitions", () => {
    expect(getAllowedStatusTransitions(otherAgent, ownSale)).toEqual([])
    expect(getAllowedStatusTransitions(user, ownSale)).toEqual([])
  })

  it("does not offer 'rented' for sale listings even to admins", () => {
    const transitions = getAllowedStatusTransitions(admin, ownSale)
    expect(transitions).toContain("sold")
    expect(transitions).not.toContain("rented")
    expect(transitions).not.toContain("active") // already active
  })
})

describe("other permissions", () => {
  it("lets the owning agent or an admin manage an inquiry", () => {
    expect(canManageInquiry(agent, { agentId: "agent-1" })).toBe(true)
    expect(canManageInquiry(otherAgent, { agentId: "agent-1" })).toBe(false)
    expect(canManageInquiry(admin, { agentId: "agent-1" })).toBe(true)
  })

  it("only lets users edit their own profile", () => {
    expect(canEditProfile(user, "user-1")).toBe(true)
    expect(canEditProfile(admin, "user-1")).toBe(false)
  })

  it("restricts user management and dashboard access by role", () => {
    expect(canManageUsers(admin)).toBe(true)
    expect(canManageUsers(agent)).toBe(false)
    expect(canAccessDashboard(agent)).toBe(true)
    expect(canAccessDashboard(user)).toBe(false)
  })
})
