import {
  Heart,
  LayoutDashboard,
  LogIn,
  LogOut,
  Menu,
  Search,
  ShieldCheck,
  User,
} from "lucide-react"
import { useState } from "react"
import { Link, NavLink, useNavigate } from "react-router"

import { Logo } from "@/components/common/logo"
import { CurrencySwitcher } from "@/components/layout/currency-switcher"
import { UserAvatar } from "@/components/common/user-avatar"
import { Button, buttonVariants } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Separator } from "@/components/ui/separator"
import { Skeleton } from "@/components/ui/skeleton"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { useAuth, useLogout } from "@/hooks/use-auth"
import { canAccessDashboard, isAdmin } from "@/lib/permissions"
import { cn } from "@/lib/utils"

const NAV_ITEMS = [
  { to: "/", label: "Home", end: true },
  { to: "/properties", label: "All properties", end: true },
  { to: "/properties?listingType=sale", label: "Buy", end: false },
  { to: "/properties?listingType=rent", label: "Rent", end: false },
]

function navLinkClass(isActive: boolean) {
  return cn(
    "rounded-md px-3 py-2 text-sm font-medium transition-colors outline-none hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50",
    isActive ? "text-primary" : "text-muted-foreground hover:text-foreground"
  )
}

export function SiteHeader() {
  const { user, isLoading } = useAuth()
  const logout = useLogout()
  const navigate = useNavigate()
  const [mobileOpen, setMobileOpen] = useState(false)

  const accountLinks = user
    ? [
        { to: "/profile", label: "My profile", icon: User },
        { to: "/favorites", label: "Saved properties", icon: Heart },
        ...(canAccessDashboard(user)
          ? [{ to: "/dashboard", label: "Agent dashboard", icon: LayoutDashboard }]
          : []),
        ...(isAdmin(user) ? [{ to: "/admin", label: "Admin panel", icon: ShieldCheck }] : []),
      ]
    : []

  function handleLogout() {
    setMobileOpen(false)
    logout.mutate(undefined, { onSuccess: () => navigate("/") })
  }

  return (
    <header className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4 sm:px-6">
        <Logo />

        <nav aria-label="Main" className="ml-4 hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                // Query-string links ("Buy", "Rent") never count as active by path alone.
                navLinkClass(isActive && !item.to.includes("?"))
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <Link
            to="/properties"
            className={buttonVariants({ variant: "ghost", size: "icon" })}
            aria-label="Search properties"
          >
            <Search aria-hidden="true" />
          </Link>

          {isLoading ? (
            <Skeleton className="hidden size-8 rounded-full md:block" aria-hidden="true" />
          ) : user ? (
            <DropdownMenu>
              <DropdownMenuTrigger
                render={
                  <Button variant="ghost" className="hidden h-9 gap-2 px-1.5 md:inline-flex" aria-label="Account menu" />
                }
              >
                <UserAvatar name={user.fullName} src={user.avatarUrl} className="size-7" />
                <span className="max-w-32 truncate text-sm">{user.fullName.split(" ")[0]}</span>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuGroup>
                  <DropdownMenuLabel>
                    <span className="block truncate font-medium text-foreground">{user.fullName}</span>
                    <span className="block truncate text-xs">{user.email}</span>
                  </DropdownMenuLabel>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                {accountLinks.map((link) => (
                  <DropdownMenuItem key={link.to} onClick={() => navigate(link.to)}>
                    <link.icon aria-hidden="true" />
                    {link.label}
                  </DropdownMenuItem>
                ))}
                <DropdownMenuSeparator />
                <DropdownMenuItem variant="destructive" onClick={handleLogout}>
                  <LogOut aria-hidden="true" />
                  Log out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <div className="hidden items-center gap-2 md:flex">
              <Link to="/login" className={buttonVariants({ variant: "ghost" })}>
                Log in
              </Link>
              <Link to="/register" className={buttonVariants()}>
                Sign up
              </Link>
            </div>
          )}

          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger
              render={<Button variant="ghost" size="icon" className="md:hidden" aria-label="Open menu" />}
            >
              <Menu aria-hidden="true" />
            </SheetTrigger>
            <SheetContent side="right" className="w-72">
              <SheetHeader>
                <SheetTitle>Menu</SheetTitle>
              </SheetHeader>
              <nav aria-label="Mobile" className="flex flex-col gap-1 px-4">
                {NAV_ITEMS.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => setMobileOpen(false)}
                    className={navLinkClass(false)}
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
              <Separator />
              <div className="flex flex-col gap-1 px-4 pb-4">
                {user ? (
                  <>
                    <div className="flex items-center gap-3 px-3 py-2">
                      <UserAvatar name={user.fullName} src={user.avatarUrl} className="size-8" />
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium">{user.fullName}</p>
                        <p className="truncate text-xs text-muted-foreground">{user.email}</p>
                      </div>
                    </div>
                    {accountLinks.map((link) => (
                      <Link
                        key={link.to}
                        to={link.to}
                        onClick={() => setMobileOpen(false)}
                        className={cn(navLinkClass(false), "flex items-center gap-2")}
                      >
                        <link.icon className="size-4" aria-hidden="true" />
                        {link.label}
                      </Link>
                    ))}
                    <Button variant="ghost" className="justify-start text-destructive" onClick={handleLogout}>
                      <LogOut aria-hidden="true" />
                      Log out
                    </Button>
                  </>
                ) : (
                  <>
                    <Link
                      to="/login"
                      onClick={() => setMobileOpen(false)}
                      className={buttonVariants({ variant: "outline" })}
                    >
                      <LogIn aria-hidden="true" />
                      Log in
                    </Link>
                    <Link to="/register" onClick={() => setMobileOpen(false)} className={buttonVariants()}>
                      Sign up
                    </Link>
                  </>
                )}
              </div>
            </SheetContent>
          </Sheet>

          <CurrencySwitcher />
        </div>
      </div>
    </header>
  )
}
