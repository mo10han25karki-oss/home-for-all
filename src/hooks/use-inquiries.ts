import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { toast } from "sonner"

import { useAuth } from "@/hooks/use-auth"
import { getErrorMessage } from "@/lib/errors"
import { INQUIRY_STATUS_LABELS } from "@/lib/labels"
import { queryKeys } from "@/lib/query-keys"
import {
  createInquiry,
  listAgentInquiries,
  listAllInquiries,
  updateInquiryStatus,
  type CreateInquiryInput,
} from "@/services/inquiry.service"
import type { InquiryStatus } from "@/types"

export function useCreateInquiry() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (input: CreateInquiryInput) => createInquiry(input),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.inquiries.all })
      queryClient.invalidateQueries({ queryKey: queryKeys.stats.all })
      toast.success("Message sent! The agent will contact you soon.")
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  })
}

export function useAgentInquiries() {
  const { userId } = useAuth()
  return useQuery({
    queryKey: queryKeys.inquiries.agent(userId ?? ""),
    queryFn: () => listAgentInquiries(userId ?? ""),
    enabled: !!userId,
  })
}

export function useAllInquiries(enabled = true) {
  const { userId } = useAuth()
  return useQuery({
    queryKey: queryKeys.inquiries.admin,
    queryFn: () => listAllInquiries(userId ?? ""),
    enabled: !!userId && enabled,
  })
}

export function useUpdateInquiryStatus() {
  const { userId } = useAuth()
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, status }: { id: string; status: InquiryStatus }) =>
      updateInquiryStatus(userId ?? "", id, status),
    onSuccess: (inquiry) => {
      queryClient.invalidateQueries({ queryKey: queryKeys.inquiries.all })
      queryClient.invalidateQueries({ queryKey: queryKeys.stats.all })
      toast.success(`Inquiry marked as "${INQUIRY_STATUS_LABELS[inquiry.status]}"`)
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  })
}
