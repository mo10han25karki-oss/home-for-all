import { House } from "lucide-react"
import { Link } from "react-router"

import { cn } from "@/lib/utils"

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      to="/"
      className={cn(
        "flex items-center gap-2 rounded-md font-semibold tracking-tight outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
        className
      )}
      aria-label="House For All home"
    >
      <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
        <House className="size-5" aria-hidden="true" />
      </span>
      <span className="text-lg">House For All</span>
    </Link>
  )
}
