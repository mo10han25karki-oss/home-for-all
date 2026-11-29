import { Outlet } from "react-router"

import { PageLoader } from "@/components/common/loading-skeletons"
import { useAuth } from "@/hooks/use-auth"
import ForbiddenPage from "@/pages/forbidden-page"
import type { Role } from "@/types"

import { ProtectedRoute } from "./protected-route"

interface RoleRouteProps {
  allowed: Role[]
}

/** Requires login and one of the allowed roles (read from the stored profile). */
export function RoleRoute({ allowed }: RoleRouteProps) {
  const { role, isLoading, isAuthenticated } = useAuth()
  if (isLoading) return <PageLoader />
  if (!isAuthenticated) return <ProtectedRoute />
  if (!role || !allowed.includes(role)) return <ForbiddenPage />
  return <Outlet />
}
