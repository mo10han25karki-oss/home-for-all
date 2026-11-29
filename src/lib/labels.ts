import type { InquiryStatus, ListingType, PropertySort, PropertyStatus, PropertyType, Role } from "@/types"

export const PROPERTY_TYPE_LABELS: Record<PropertyType, string> = {
  house: "House",
  apartment: "Apartment",
  condo: "Condo",
  land: "Land",
  commercial: "Commercial",
}

export const LISTING_TYPE_LABELS: Record<ListingType, string> = {
  sale: "For sale",
  rent: "For rent",
}

export const STATUS_LABELS: Record<PropertyStatus, string> = {
  draft: "Draft",
  pending: "Pending review",
  active: "Active",
  rejected: "Rejected",
  sold: "Sold",
  rented: "Rented",
}

export const INQUIRY_STATUS_LABELS: Record<InquiryStatus, string> = {
  new: "New",
  contacted: "Contacted",
  closed: "Closed",
}

export const ROLE_LABELS: Record<Role, string> = {
  admin: "Admin",
  agent: "Agent",
  user: "User",
}

export const SORT_LABELS: Record<PropertySort, string> = {
  newest: "Newest first",
  price_asc: "Lowest price",
  price_desc: "Highest price",
}

export function optionsFrom<T extends string>(labels: Record<T, string>): { value: T; label: string }[] {
  return (Object.keys(labels) as T[]).map((value) => ({ value, label: labels[value] }))
}

/** Human label for moving a listing from one status to another. */
export function transitionLabel(from: PropertyStatus, to: PropertyStatus): string {
  switch (to) {
    case "active":
      if (from === "pending") return "Approve and publish"
      if (from === "draft") return "Republish"
      if (from === "sold" || from === "rented") return "Relist as active"
      return "Publish"
    case "draft":
      return "Unpublish (move to draft)"
    case "pending":
      return from === "rejected" ? "Resubmit for review" : "Send to review"
    case "rejected":
      return "Reject"
    case "sold":
      return "Mark as sold"
    case "rented":
      return "Mark as rented"
  }
}
