import { lazy } from "react"
import { Route, Routes } from "react-router"

import { DashboardLayout } from "@/layouts/dashboard-layout"
import { PublicLayout } from "@/layouts/public-layout"

import { ProtectedRoute } from "./protected-route"
import { RoleRoute } from "./role-route"

// Public
const HomePage = lazy(() => import("@/pages/home-page"))
const PropertiesPage = lazy(() => import("@/pages/properties-page"))
const PropertyDetailPage = lazy(() => import("@/pages/property-detail-page"))
const LoginPage = lazy(() => import("@/pages/login-page"))
const RegisterPage = lazy(() => import("@/pages/register-page"))
const NotFoundPage = lazy(() => import("@/pages/not-found-page"))
// Logged in
const ProfilePage = lazy(() => import("@/pages/profile-page"))
const FavoritesPage = lazy(() => import("@/pages/favorites-page"))
// Agent dashboard (agents + admins)
const DashboardOverviewPage = lazy(() => import("@/pages/dashboard/overview-page"))
const MyListingsPage = lazy(() => import("@/pages/dashboard/my-listings-page"))
const NewPropertyPage = lazy(() => import("@/pages/dashboard/new-property-page"))
const EditPropertyPage = lazy(() => import("@/pages/dashboard/edit-property-page"))
const InquiriesPage = lazy(() => import("@/pages/dashboard/inquiries-page"))
const AgentProfilePage = lazy(() => import("@/pages/dashboard/agent-profile-page"))
// Admin
const AdminOverviewPage = lazy(() => import("@/pages/admin/admin-overview-page"))
const AdminListingsPage = lazy(() => import("@/pages/admin/admin-listings-page"))
const AdminUsersPage = lazy(() => import("@/pages/admin/admin-users-page"))
const AdminCategoriesPage = lazy(() => import("@/pages/admin/admin-categories-page"))
const AdminInquiriesPage = lazy(() => import("@/pages/admin/admin-inquiries-page"))

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route index element={<HomePage />} />
        <Route path="properties" element={<PropertiesPage />} />
        <Route path="properties/:id" element={<PropertyDetailPage />} />
        <Route path="login" element={<LoginPage />} />
        <Route path="register" element={<RegisterPage />} />

        <Route element={<ProtectedRoute />}>
          <Route path="profile" element={<ProfilePage />} />
          <Route path="favorites" element={<FavoritesPage />} />
        </Route>

        <Route path="*" element={<NotFoundPage />} />
      </Route>

      <Route element={<RoleRoute allowed={["agent", "admin"]} />}>
        <Route path="dashboard" element={<DashboardLayout />}>
          <Route index element={<DashboardOverviewPage />} />
          <Route path="properties" element={<MyListingsPage />} />
          <Route path="properties/new" element={<NewPropertyPage />} />
          <Route path="properties/:id/edit" element={<EditPropertyPage />} />
          <Route path="inquiries" element={<InquiriesPage />} />
          <Route path="profile" element={<AgentProfilePage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Route>

      <Route element={<RoleRoute allowed={["admin"]} />}>
        <Route path="admin" element={<DashboardLayout />}>
          <Route index element={<AdminOverviewPage />} />
          <Route path="listings" element={<AdminListingsPage />} />
          <Route path="users" element={<AdminUsersPage />} />
          <Route path="categories" element={<AdminCategoriesPage />} />
          <Route path="inquiries" element={<AdminInquiriesPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Route>
    </Routes>
  )
}
