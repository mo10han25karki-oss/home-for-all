import type { MockCredential } from "@/types"

/**
 * Demo credentials only. Plain-text passwords are acceptable here solely
 * because this is fake data stored in the browser for a demo.
 */
export const DEMO_PASSWORD = "password123"

export const seedCredentials: MockCredential[] = [
  { userId: "user-admin", email: "admin@demo.com", password: DEMO_PASSWORD },
  { userId: "agent-1", email: "agent1@demo.com", password: DEMO_PASSWORD },
  { userId: "agent-2", email: "agent2@demo.com", password: DEMO_PASSWORD },
  { userId: "agent-3", email: "agent3@demo.com", password: DEMO_PASSWORD },
  { userId: "user-1", email: "user1@demo.com", password: DEMO_PASSWORD },
  { userId: "user-2", email: "user2@demo.com", password: DEMO_PASSWORD },
]
