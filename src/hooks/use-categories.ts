import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { toast } from "sonner"

import { useAuth } from "@/hooks/use-auth"
import { getErrorMessage } from "@/lib/errors"
import { queryKeys } from "@/lib/query-keys"
import { listAmenities } from "@/services/amenity.service"
import { listCategories, updateCategory, type CategoryUpdate } from "@/services/category.service"
import type { PropertyType } from "@/types"

export function useCategories(activeOnly = true) {
  return useQuery({
    queryKey: queryKeys.categories.list(activeOnly),
    queryFn: () => listCategories({ activeOnly }),
  })
}

export function useUpdateCategory() {
  const { userId } = useAuth()
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, values }: { id: PropertyType; values: CategoryUpdate }) =>
      updateCategory(userId ?? "", id, values),
    onSuccess: (category) => {
      queryClient.invalidateQueries({ queryKey: queryKeys.categories.all })
      toast.success(`Category "${category.label}" saved`)
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  })
}

export function useAmenities() {
  return useQuery({ queryKey: queryKeys.amenities, queryFn: listAmenities, staleTime: Infinity })
}
