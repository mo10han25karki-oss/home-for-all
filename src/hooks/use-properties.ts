import { keepPreviousData, useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { toast } from "sonner"

import { useAuth } from "@/hooks/use-auth"
import { getErrorMessage, isApiError } from "@/lib/errors"
import { STATUS_LABELS } from "@/lib/labels"
import { queryKeys } from "@/lib/query-keys"
import type { PropertyFormValues } from "@/schemas/property.schema"
import {
  addPropertyImages,
  changePropertyStatus,
  createProperty,
  deleteProperty,
  getFeaturedProperties,
  getLatestProperties,
  getPropertyById,
  getSimilarProperties,
  listAgentProperties,
  listAllProperties,
  listCities,
  listProperties,
  removePropertyImage,
  setPrimaryImage,
  setPropertyFeatured,
  updateProperty,
  type NewPropertyImage,
} from "@/services/property.service"
import type { PropertyFilters, PropertyStatus, PropertyWithDetails } from "@/types"

// ---------------------------------------------------------------------------
// Queries
// ---------------------------------------------------------------------------

export function usePropertyList(filters: PropertyFilters) {
  return useQuery({
    queryKey: queryKeys.properties.list(filters),
    queryFn: () => listProperties(filters),
    placeholderData: keepPreviousData,
  })
}

export function useProperty(id: string | undefined) {
  const { userId, isLoading } = useAuth()
  return useQuery({
    queryKey: [...queryKeys.properties.detail(id ?? ""), userId] as const,
    queryFn: () => getPropertyById(id ?? "", userId),
    enabled: !!id && !isLoading,
    // A missing listing will not appear on retry.
    retry: (count, error) => !(isApiError(error) && error.code === "NOT_FOUND") && count < 1,
  })
}

export function useFeaturedProperties(limit = 6) {
  return useQuery({
    queryKey: queryKeys.properties.featured(limit),
    queryFn: () => getFeaturedProperties(limit),
  })
}

export function useLatestProperties(limit = 6) {
  return useQuery({
    queryKey: queryKeys.properties.latest(limit),
    queryFn: () => getLatestProperties(limit),
  })
}

export function useSimilarProperties(property: PropertyWithDetails | undefined, limit = 3) {
  return useQuery({
    queryKey: queryKeys.properties.similar(property?.id ?? ""),
    queryFn: () => getSimilarProperties(property!, limit),
    enabled: !!property,
  })
}

export function useAgentProperties(agentId: string | null) {
  return useQuery({
    queryKey: queryKeys.properties.agent(agentId ?? ""),
    queryFn: () => listAgentProperties(agentId ?? ""),
    enabled: !!agentId,
  })
}

export function useAllProperties() {
  const { userId } = useAuth()
  return useQuery({
    queryKey: queryKeys.properties.admin,
    queryFn: () => listAllProperties(userId ?? ""),
    enabled: !!userId,
  })
}

export function useCities() {
  return useQuery({ queryKey: queryKeys.properties.cities, queryFn: listCities })
}

// ---------------------------------------------------------------------------
// Mutations (all show a toast on success and failure)
// ---------------------------------------------------------------------------

function useInvalidateListings() {
  const queryClient = useQueryClient()
  return () => {
    queryClient.invalidateQueries({ queryKey: queryKeys.properties.all })
    queryClient.invalidateQueries({ queryKey: queryKeys.stats.all })
    queryClient.invalidateQueries({ queryKey: queryKeys.favorites.all })
  }
}

export function useCreateProperty() {
  const { userId } = useAuth()
  const invalidate = useInvalidateListings()
  return useMutation({
    mutationFn: ({ values, images }: { values: PropertyFormValues; images: NewPropertyImage[] }) =>
      createProperty(userId ?? "", values, images),
    onSuccess: (property) => {
      invalidate()
      toast.success(
        property.status === "pending"
          ? "Listing created and sent for admin review"
          : "Listing created and published"
      )
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  })
}

export function useUpdateProperty() {
  const { userId } = useAuth()
  const invalidate = useInvalidateListings()
  return useMutation({
    mutationFn: ({ id, values }: { id: string; values: PropertyFormValues }) =>
      updateProperty(userId ?? "", id, values),
    onSuccess: () => {
      invalidate()
      toast.success("Listing updated")
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  })
}

export function useDeleteProperty() {
  const { userId } = useAuth()
  const queryClient = useQueryClient()
  const invalidate = useInvalidateListings()
  return useMutation({
    mutationFn: (id: string) => deleteProperty(userId ?? "", id),
    onSuccess: () => {
      invalidate()
      queryClient.invalidateQueries({ queryKey: queryKeys.inquiries.all })
      toast.success("Listing deleted")
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  })
}

export function useChangePropertyStatus() {
  const { userId } = useAuth()
  const invalidate = useInvalidateListings()
  return useMutation({
    mutationFn: ({ id, status }: { id: string; status: PropertyStatus }) =>
      changePropertyStatus(userId ?? "", id, status),
    onSuccess: (property) => {
      invalidate()
      toast.success(`Status changed to "${STATUS_LABELS[property.status]}"`)
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  })
}

export function useSetPropertyFeatured() {
  const { userId } = useAuth()
  const invalidate = useInvalidateListings()
  return useMutation({
    mutationFn: ({ id, isFeatured }: { id: string; isFeatured: boolean }) =>
      setPropertyFeatured(userId ?? "", id, isFeatured),
    onSuccess: (property) => {
      invalidate()
      toast.success(property.isFeatured ? "Listing featured on the homepage" : "Listing removed from featured")
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  })
}

export function useAddPropertyImages() {
  const { userId } = useAuth()
  const invalidate = useInvalidateListings()
  return useMutation({
    mutationFn: ({ propertyId, images }: { propertyId: string; images: NewPropertyImage[] }) =>
      addPropertyImages(userId ?? "", propertyId, images),
    onSuccess: (_images, { images }) => {
      invalidate()
      toast.success(images.length === 1 ? "Photo added" : `${images.length} photos added`)
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  })
}

export function useRemovePropertyImage() {
  const { userId } = useAuth()
  const invalidate = useInvalidateListings()
  return useMutation({
    mutationFn: ({ propertyId, imageId }: { propertyId: string; imageId: string }) =>
      removePropertyImage(userId ?? "", propertyId, imageId),
    onSuccess: () => {
      invalidate()
      toast.success("Photo removed")
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  })
}

export function useSetPrimaryImage() {
  const { userId } = useAuth()
  const invalidate = useInvalidateListings()
  return useMutation({
    mutationFn: ({ propertyId, imageId }: { propertyId: string; imageId: string }) =>
      setPrimaryImage(userId ?? "", propertyId, imageId),
    onSuccess: () => {
      invalidate()
      toast.success("Cover photo updated")
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  })
}
