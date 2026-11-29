import { Badge } from "@/components/ui/badge"
import { STATUS_LABELS } from "@/lib/labels"
import { cn } from "@/lib/utils"
import type { PropertyStatus } from "@/types"

const STATUS_CLASSES: Record<PropertyStatus, string> = {
  active: "bg-primary/10 text-primary",
  pending: "bg-amber-100 text-amber-800",
  draft: "bg-muted text-muted-foreground",
  rejected: "bg-destructive/10 text-destructive",
  sold: "bg-sky-100 text-sky-800",
  rented: "bg-violet-100 text-violet-800",
}

export function PropertyStatusBadge({ status, className }: { status: PropertyStatus; className?: string }) {
  return (
    <Badge variant="outline" className={cn("border-transparent", STATUS_CLASSES[status], className)}>
      {STATUS_LABELS[status]}
    </Badge>
  )
}
