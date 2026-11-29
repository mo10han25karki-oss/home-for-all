import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { STATUS_LABELS } from "@/lib/labels"
import type { PropertyStatus } from "@/types"

export type StatusFilter = PropertyStatus | "all"

const STATUSES: PropertyStatus[] = ["active", "pending", "draft", "sold", "rented", "rejected"]

interface StatusFilterTabsProps {
  value: StatusFilter
  onValueChange: (value: StatusFilter) => void
  counts: Partial<Record<StatusFilter, number>>
}

/** Scrollable status tabs with counts. */
export function StatusFilterTabs({ value, onValueChange, counts }: StatusFilterTabsProps) {
  return (
    <Tabs value={value} onValueChange={(next) => onValueChange(next as StatusFilter)}>
      <div className="-mx-1 overflow-x-auto px-1 pb-1">
        <TabsList aria-label="Filter by status">
          <TabsTrigger value="all">All ({counts.all ?? 0})</TabsTrigger>
          {STATUSES.map((status) => (
            <TabsTrigger key={status} value={status}>
              {STATUS_LABELS[status]} ({counts[status] ?? 0})
            </TabsTrigger>
          ))}
        </TabsList>
      </div>
    </Tabs>
  )
}
