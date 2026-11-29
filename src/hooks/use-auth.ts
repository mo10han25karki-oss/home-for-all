import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { toast } from "sonner"

import { getErrorMessage } from "@/lib/errors"
import { queryKeys } from "@/lib/query-keys"
import {
  getCurrentUser,
  login,
  logout,
  register,
  type RegisterInput,
} from "@/services/auth.service"
import { useAuthStore } from "@/store/auth-store"
import type { Profile, Role } from "@/types"

export interface AuthInfo {
  user: Profile | null
  userId: string | null
  role: Role | null
  isAuthenticated: boolean
  /** True while the stored session is being resolved to a profile. */
  isLoading: boolean
}

export function useAuth(): AuthInfo {
  const userId = useAuthStore((state) => state.userId)
  const query = useQuery({
    queryKey: queryKeys.auth.currentUser(userId),
    queryFn: async () => {
      const user = await getCurrentUser()
      if (!user) useAuthStore.getState().clear()
      return user
    },
    enabled: !!userId,
    staleTime: 5 * 60_000,
  })
  const user = userId ? (query.data ?? null) : null
  return {
    user,
    userId: user?.id ?? null,
    role: user?.role ?? null,
    isAuthenticated: !!user,
    isLoading: !!userId && query.isPending,
  }
}

export function useLogin() {
  const queryClient = useQueryClient()
  const setUserId = useAuthStore((state) => state.setUserId)
  return useMutation({
    mutationFn: ({ email, password }: { email: string; password: string }) => login(email, password),
    onSuccess: (user) => {
      queryClient.setQueryData(queryKeys.auth.currentUser(user.id), user)
      setUserId(user.id)
      toast.success(`Welcome back, ${user.fullName.split(" ")[0]}!`)
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  })
}

export function useRegister() {
  const queryClient = useQueryClient()
  const setUserId = useAuthStore((state) => state.setUserId)
  return useMutation({
    mutationFn: (input: RegisterInput) => register(input),
    onSuccess: (user) => {
      queryClient.setQueryData(queryKeys.auth.currentUser(user.id), user)
      queryClient.invalidateQueries({ queryKey: queryKeys.profiles.all })
      setUserId(user.id)
      toast.success("Your account has been created")
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  })
}

export function useLogout() {
  const queryClient = useQueryClient()
  const clear = useAuthStore((state) => state.clear)
  return useMutation({
    mutationFn: logout,
    onSuccess: () => {
      clear()
      queryClient.removeQueries({ queryKey: ["auth"] })
      queryClient.removeQueries({ queryKey: queryKeys.favorites.all })
      toast.success("You have been logged out")
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  })
}
