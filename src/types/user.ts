export type Role = "admin" | "agent" | "user"

export interface Profile {
  id: string
  fullName: string
  email: string
  phone: string
  avatarUrl: string | null
  role: Role
  bio: string | null
  agencyName: string | null
  /** ISO date string */
  createdAt: string
  /** ISO date string */
  updatedAt: string
}

/**
 * Demo-only login record for the mock auth layer.
 * Passwords are stored in plain text ONLY because this is local demo data
 * kept in the browser. Never do this with a real backend.
 */
export interface MockCredential {
  userId: string
  email: string
  password: string
}
