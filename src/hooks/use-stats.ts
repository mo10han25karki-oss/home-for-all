import { useQuery } from "@tanstack/react-query"

import { useAuth } from "@/hooks/use-auth"
import { queryKeys } from "@/lib/query-keys"
import { getAgentStats, getPlatformStats } from "@/services/stats.service"

export function useAgentStats() {
  const { userId } = useAuth()
  return useQuery({
    queryKey: queryKeys.stats.agent(userId ?? ""),
    queryFn: () => getAgentStats(userId ?? ""),
    enabled: !!userId,
  })
}

export function usePlatformStats() {
  const { userId } = useAuth()
  return useQuery({
    queryKey: queryKeys.stats.platform,
    queryFn: () => getPlatformStats(userId ?? ""),
    enabled: !!userId,
  })
}
