import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { toast } from "sonner"

import { useAuth } from "@/hooks/use-auth"
import { getErrorMessage } from "@/lib/errors"
import { queryKeys } from "@/lib/query-keys"
import { listFavoriteIds, listFavorites, toggleFavorite } from "@/services/favorite.service"

/** Set of favorited property ids for the logged-in user (empty when logged out). */
export function useFavoriteIds() {
  const { userId } = useAuth()
  const query = useQuery({
    queryKey: queryKeys.favorites.ids(userId ?? ""),
    queryFn: () => listFavoriteIds(userId ?? ""),
    enabled: !!userId,
    select: (ids) => new Set(ids),
  })
  return query.data ?? new Set<string>()
}

export function useFavorites() {
  const { userId } = useAuth()
  return useQuery({
    queryKey: queryKeys.favorites.list(userId ?? ""),
    queryFn: () => listFavorites(userId ?? ""),
    enabled: !!userId,
  })
}

export function useToggleFavorite() {
  const { userId } = useAuth()
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (propertyId: string) => toggleFavorite(userId ?? "", propertyId),
    onMutate: async (propertyId) => {
      // Optimistic update of the heart icon.
      const key = queryKeys.favorites.ids(userId ?? "")
      await queryClient.cancelQueries({ queryKey: key })
      const previous = queryClient.getQueryData<string[]>(key)
      if (previous) {
        queryClient.setQueryData<string[]>(
          key,
          previous.includes(propertyId) ? previous.filter((id) => id !== propertyId) : [...previous, propertyId]
        )
      }
      return { previous, key }
    },
    onError: (error, _propertyId, context) => {
      if (context?.previous) queryClient.setQueryData(context.key, context.previous)
      toast.error(getErrorMessage(error))
    },
    onSuccess: ({ isFavorite }) => {
      toast.success(isFavorite ? "Saved to your favorites" : "Removed from your favorites")
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.favorites.all })
    },
  })
}
