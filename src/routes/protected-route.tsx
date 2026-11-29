import { Navigate, Outlet, useLocation } from "react-router"

import { PageLoader } from "@/components/common/loading-skeletons"
import { useAuth } from "@/hooks/use-auth"

/** Requires a logged-in user; otherwise redirects to /login?redirect=... */
export function ProtectedRoute() {
  const { isAuthenticated, isLoading } = useAuth()
  const location = useLocation()

  if (isLoading) return <PageLoader />
  if (!isAuthenticated) {
    const redirect = encodeURIComponent(location.pathname + location.search)
    return <Navigate to={`/login?redirect=${redirect}`} replace />
  }
  return <Outlet />
}
