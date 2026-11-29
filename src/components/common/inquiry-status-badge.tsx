import { Badge } from "@/components/ui/badge"
import { INQUIRY_STATUS_LABELS } from "@/lib/labels"
import { cn } from "@/lib/utils"
import type { InquiryStatus } from "@/types"

const CLASSES: Record<InquiryStatus, string> = {
  new: "bg-amber-100 text-amber-800",
  contacted: "bg-sky-100 text-sky-800",
  closed: "bg-muted text-muted-foreground",
}

export function InquiryStatusBadge({ status }: { status: InquiryStatus }) {
  return (
    <Badge variant="outline" className={cn("border-transparent", CLASSES[status])}>
      {INQUIRY_STATUS_LABELS[status]}
    </Badge>
  )
}
