import { Building2, PlusCircle } from "lucide-react"
import { useState } from "react"
import { Link } from "react-router"

import { EmptyState } from "@/components/common/empty-state"
import { ErrorState } from "@/components/common/error-state"
import { TableSkeleton } from "@/components/common/loading-skeletons"
import { PageHeader } from "@/components/common/page-header"
import { ListingsTable } from "@/components/property/listings-table"
import { StatusFilterTabs, type StatusFilter } from "@/components/property/status-filter-tabs"
import { Button, buttonVariants } from "@/components/ui/button"
import { useAuth } from "@/hooks/use-auth"
import { useAgentProperties } from "@/hooks/use-properties"
import { STATUS_LABELS } from "@/lib/labels"

export default function MyListingsPage() {
  const { user } = useAuth()
  const listings = useAgentProperties(user?.id ?? null)
  const [status, setStatus] = useState<StatusFilter>("all")

  const all = listings.data ?? []
  const counts: Partial<Record<StatusFilter, number>> = { all: all.length }
  for (const property of all) counts[property.status] = (counts[property.status] ?? 0) + 1
  const visible = status === "all" ? all : all.filter((property) => property.status === status)

  return (
    <div className="space-y-6">
      <PageHeader
        title="My listings"
        description="Edit, publish, unpublish or mark your properties as sold or rented."
        actions={
          <Link to="/dashboard/properties/new" className={buttonVariants()}>
            <PlusCircle aria-hidden="true" />
            Add property
          </Link>
        }
      />
      <StatusFilterTabs value={status} onValueChange={setStatus} counts={counts} />
      {listings.isPending ? (
        <TableSkeleton />
      ) : listings.isError ? (
        <ErrorState title="Couldn't load your listings" error={listings.error} onRetry={() => listings.refetch()} />
      ) : visible.length === 0 ? (
        <EmptyState
          icon={Building2}
          title={status === "all" ? "You have no listings yet" : `No ${STATUS_LABELS[status].toLowerCase()} listings`}
          description={status === "all" ? "Add your first property to get started." : "Try another status filter."}
          action={
            status === "all" ? (
              <Link to="/dashboard/properties/new" className={buttonVariants()}>
                Add property
              </Link>
            ) : (
              <Button variant="outline" onClick={() => setStatus("all")}>
                Show all listings
              </Button>
            )
          }
        />
      ) : (
        <ListingsTable properties={visible} caption="Your listings" />
      )}
    </div>
  )
}
