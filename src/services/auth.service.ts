/**
 * Mock authentication. Only the logged-in user's id is stored in the browser
 * ("hfa-session"); the role is always read from the stored profile.
 * Demo only — passwords are compared in plain text.
 */
import { ApiError } from "@/lib/errors"
import { createId, delay, nowIso, readDb, writeDb } from "@/lib/mock-db"
import { loginSchema, registerSchema } from "@/schemas/auth.schema"
import { validate } from "@/schemas/validate"
import type { Profile } from "@/types"

export const SESSION_STORAGE_KEY = "hfa-session"

interface StoredSession {
  userId: string
}

export function getSessionUserId(): string | null {
  try {
    const raw = localStorage.getItem(SESSION_STORAGE_KEY)
    if (!raw) return null
    const parsed: unknown = JSON.parse(raw)
    if (
      typeof parsed === "object" &&
      parsed !== null &&
      typeof (parsed as Partial<StoredSession>).userId === "string"
    ) {
      return (parsed as StoredSession).userId
    }
  } catch {
    // ignore corrupted session
  }
  return null
}

function saveSession(userId: string): void {
  const session: StoredSession = { userId }
  localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(session))
}

function clearSession(): void {
  localStorage.removeItem(SESSION_STORAGE_KEY)
}

export async function login(email: string, password: string): Promise<Profile> {
  await delay()
  const values = validate(loginSchema, { email, password })
  const db = readDb()
  const credential = db.credentials.find(
    (item) => item.email.toLowerCase() === values.email.toLowerCase()
  )
  const profile = credential && db.profiles.find((item) => item.id === credential.userId)
  if (!credential || credential.password !== values.password || !profile) {
    throw new ApiError("UNAUTHENTICATED", "Incorrect email or password.")
  }
  saveSession(profile.id)
  return profile
}

export interface RegisterInput {
  fullName: string
  email: string
  password: string
  confirmPassword: string
  phone: string
}

/** Creates a normal "user" account. The client can never choose the role. */
export async function register(input: RegisterInput): Promise<Profile> {
  await delay()
  const values = validate(registerSchema, input)
  const db = readDb()
  const email = values.email.toLowerCase()
  if (db.credentials.some((item) => item.email.toLowerCase() === email)) {
    throw new ApiError("CONFLICT", "An account with this email already exists.")
  }
  const now = nowIso()
  const profile: Profile = {
    id: createId(),
    fullName: values.fullName,
    email,
    phone: values.phone,
    avatarUrl: null,
    role: "user",
    bio: null,
    agencyName: null,
    createdAt: now,
    updatedAt: now,
  }
  db.profiles.push(profile)
  db.credentials.push({ userId: profile.id, email, password: values.password })
  writeDb(db)
  saveSession(profile.id)
  return { ...profile }
}

export async function logout(): Promise<void> {
  await delay(150)
  clearSession()
}

/** The logged-in profile, or null. Clears a session whose user no longer exists. */
export async function getCurrentUser(): Promise<Profile | null> {
  await delay(150)
  const userId = getSessionUserId()
  if (!userId) return null
  const profile = readDb().profiles.find((item) => item.id === userId)
  if (!profile) {
    clearSession()
    return null
  }
  return profile
}
