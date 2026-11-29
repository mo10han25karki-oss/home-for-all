export type InquiryStatus = "new" | "contacted" | "closed"

export interface Inquiry {
  id: string
  propertyId: string
  agentId: string
  userId: string | null
  name: string
  email: string
  phone: string
  message: string
  status: InquiryStatus
  /** ISO date string */
  createdAt: string
  /** ISO date string */
  updatedAt: string
}
