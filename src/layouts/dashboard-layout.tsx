import {
  ArrowLeft,
  Building2,
  FolderKanban,
  Home,
  LayoutDashboard,
  ListChecks,
  LogOut,
  MessageSquare,
  PlusCircle,
  ShieldCheck,
  Tags,
  UserCircle,
  Users,
  type LucideIcon,
} from "lucide-react"
import { Suspense } from "react"
import { Link, NavLink, Outlet, useLocation, useNavigate } from "react-router"

import { FormSkeleton } from "@/components/common/loading-skeletons"
import { Logo } from "@/components/common/logo"
import { UserAvatar } from "@/components/common/user-avatar"
import { Separator } from "@/components/ui/separator"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar"
import { useAuth, useLogout } from "@/hooks/use-auth"
import { canAccessDashboard, isAdmin } from "@/lib/permissions"

interface NavItem {
  to: string
  label: string
  icon: LucideIcon
  end?: boolean
}

const AGENT_NAV: NavItem[] = [
  { to: "/dashboard", label: "Overview", icon: LayoutDashboard, end: true },
  { to: "/dashboard/properties", label: "My listings", icon: Building2, end: true },
  { to: "/dashboard/properties/new", label: "Add property", icon: PlusCircle },
  { to: "/dashboard/inquiries", label: "Inquiries", icon: MessageSquare },
  { to: "/dashboard/profile", label: "Agent profile", icon: UserCircle },
]

const ADMIN_NAV: NavItem[] = [
  { to: "/admin", label: "Admin overview", icon: ShieldCheck, end: true },
  { to: "/admin/listings", label: "All listings", icon: ListChecks },
  { to: "/admin/users", label: "Users", icon: Users },
  { to: "/admin/categories", label: "Categories", icon: Tags },
  { to: "/admin/inquiries", label: "All inquiries", icon: FolderKanban },
]

function NavGroup({ label, items }: { label: string; items: NavItem[] }) {
  const { setOpenMobile } = useSidebar()
  const { pathname } = useLocation()
  return (
    <SidebarGroup>
      <SidebarGroupLabel>{label}</SidebarGroupLabel>
      <SidebarGroupContent>
        <SidebarMenu>
          {items.map((item) => {
            const isActive = item.end ? pathname === item.to : pathname.startsWith(item.to)
            return (
              <SidebarMenuItem key={item.to}>
                <SidebarMenuButton
                  isActive={isActive}
                  tooltip={item.label}
                  render={<NavLink to={item.to} end={item.end} onClick={() => setOpenMobile(false)} />}
                >
                  <item.icon aria-hidden="true" />
                  <span>{item.label}</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            )
          })}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  )
}

export function DashboardLayout() {
  const { user } = useAuth()
  const logout = useLogout()
  const navigate = useNavigate()

  return (
    <SidebarProvider>
      <Sidebar collapsible="offcanvas" aria-label="Dashboard navigation">
        <SidebarHeader className="p-4">
          <Logo />
        </SidebarHeader>
        <SidebarContent>
          {canAccessDashboard(user) && <NavGroup label="Agent" items={AGENT_NAV} />}
          {isAdmin(user) && <NavGroup label="Admin" items={ADMIN_NAV} />}
          <SidebarGroup>
            <SidebarGroupContent>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton render={<Link to="/" />}>
                    <Home aria-hidden="true" />
                    <span>Back to website</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
        {user && (
          <SidebarFooter className="border-t p-3">
            <div className="flex items-center gap-3">
              <UserAvatar name={user.fullName} src={user.avatarUrl} className="size-8" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">{user.fullName}</p>
                <p className="truncate text-xs text-muted-foreground capitalize">{user.role}</p>
              </div>
            </div>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton onClick={() => logout.mutate(undefined, { onSuccess: () => navigate("/") })}>
                  <LogOut aria-hidden="true" />
                  <span>Log out</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarFooter>
        )}
      </Sidebar>
      <SidebarInset>
        <header className="sticky top-0 z-30 flex h-14 items-center gap-2 border-b bg-background/95 px-4 backdrop-blur">
          <SidebarTrigger aria-label="Toggle navigation" />
          <Separator orientation="vertical" className="h-5" />
          <Link to="/" className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
            <ArrowLeft className="size-4" aria-hidden="true" />
            Website
          </Link>
        </header>
        <div id="main-content" className="mx-auto w-full max-w-6xl flex-1 p-4 sm:p-6">
          <Suspense fallback={<FormSkeleton />}>
            <Outlet />
          </Suspense>
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
