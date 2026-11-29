import { create } from "zustand"

import { getSessionUserId } from "@/services/auth.service"

interface AuthState {
  /** Id of the logged-in user (mirrors the "hfa-session" storage entry). */
  userId: string | null
  setUserId: (userId: string) => void
  clear: () => void
}

export const useAuthStore = create<AuthState>((set) => ({
  userId: getSessionUserId(),
  setUserId: (userId) => set({ userId }),
  clear: () => set({ userId: null }),
}))
