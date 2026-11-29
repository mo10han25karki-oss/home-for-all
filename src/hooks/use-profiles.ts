import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { toast } from "sonner"

import { useAuth } from "@/hooks/use-auth"
import { getErrorMessage } from "@/lib/errors"
import { queryKeys } from "@/lib/query-keys"
import type { ProfileFormValues } from "@/schemas/profile.schema"
import { deleteUser, listProfiles, updateProfile, updateUserRole } from "@/services/profile.service"
import type { Role } from "@/types"

function useActorId(): string {
  return useAuth().userId ?? ""
}

export function useUpdateOwnProfile() {
  const queryClient = useQueryClient()
  const actorId = useActorId()
  return useMutation({
    mutationFn: (values: ProfileFormValues) => updateProfile(actorId, actorId, values),
    onSuccess: (profile) => {
      queryClient.setQueryData(queryKeys.auth.currentUser(profile.id), profile)
      queryClient.invalidateQueries({ queryKey: queryKeys.profiles.all })
      queryClient.invalidateQueries({ queryKey: queryKeys.properties.all })
      toast.success("Profile updated")
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  })
}

export function useProfiles() {
  const actorId = useActorId()
  return useQuery({
    queryKey: queryKeys.profiles.list,
    queryFn: () => listProfiles(actorId),
    enabled: !!actorId,
  })
}

export function useUpdateUserRole() {
  const queryClient = useQueryClient()
  const actorId = useActorId()
  return useMutation({
    mutationFn: ({ userId, role }: { userId: string; role: Role }) =>
      updateUserRole(actorId, userId, role),
    onSuccess: (profile) => {
      queryClient.invalidateQueries({ queryKey: queryKeys.profiles.all })
      queryClient.invalidateQueries({ queryKey: queryKeys.stats.all })
      toast.success(`${profile.fullName} is now ${profile.role === "admin" ? "an admin" : `a ${profile.role}`}`)
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  })
}

export function useDeleteUser() {
  const queryClient = useQueryClient()
  const actorId = useActorId()
  return useMutation({
    mutationFn: (userId: string) => deleteUser(actorId, userId),
    onSuccess: () => {
      queryClient.invalidateQueries()
      toast.success("User deleted")
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  })
}
