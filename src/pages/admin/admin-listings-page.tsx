import { Check, ListChecks, X } from "lucide-react"
import { Link, useSearchParams } from "react-router"

import { EmptyState } from "@/components/common/empty-state"
import { ErrorState } from "@/components/common/error-state"
import { TableSkeleton } from "@/components/common/loading-skeletons"
import { PageHeader } from "@/components/common/page-header"
import { ListingsTable } from "@/components/property/listings-table"
import { StatusFilterTabs, type StatusFilter } from "@/components/property/status-filter-tabs"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useAllProperties, useChangePropertyStatus } from "@/hooks/use-properties"
import { usePriceFormatter } from "@/hooks/use-currency"
import { STATUS_LABELS } from "@/lib/labels"
import type { PropertyStatus, PropertyWithDetails } from "@/types"

const STATUSES = Object.keys(STATUS_LABELS) as PropertyStatus[]

function PendingQueue({ pending }: { pending: PropertyWithDetails[] }) {
  const formatPrice = usePriceFormatter()
  const changeStatus = useChangePropertyStatus()
  if (pending.length === 0) return null
  return (
    <section aria-labelledby="queue-heading" className="space-y-3 rounded-xl border border-amber-300 bg-amber-50 p-4">
      <h2 id="queue-heading" className="font-semibold text-amber-900">
        Waiting for approval ({pending.length})
      </h2>
      <ul className="space-y-2">
        {pending.map((property) => (
          <li key={property.id} className="flex flex-col gap-2 rounded-lg bg-background p-3 sm:flex-row sm:items-center">
            <div className="min-w-0 flex-1">
              <Link to={`/properties/${property.id}`} className="line-clamp-1 font-medium hover:underline">
                {property.title}
              </Link>
              <p className="text-xs text-muted-foreground">
                {property.agent?.fullName ?? "Unknown agent"} · {property.city} · {formatPrice(property.price, property.listingType)}
              </p>
            </div>
            <div className="flex gap-2">
              <Button
                size="sm"
                disabled={changeStatus.isPending}
                onClick={() => changeStatus.mutate({ id: property.id, status: "active" })}
                aria-label={`Approve ${property.title}`}
              >
                <Check aria-hidden="true" />
                Approve
              </Button>
              <Button
                size="sm"
                variant="destructive"
                disabled={changeStatus.isPending}
                onClick={() => changeStatus.mutate({ id: property.id, status: "rejected" })}
                aria-label={`Reject ${property.title}`}
              >
                <X aria-hidden="true" />
                Reject
              </Button>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default function AdminListingsPage() {
  const listings = useAllProperties()
  const [searchParams, setSearchParams] = useSearchParams()
  const rawStatus = searchParams.get("status")
  const status: StatusFilter = rawStatus && (STATUSES as string[]).includes(rawStatus) ? (rawStatus as PropertyStatus) : "all"
  const search = searchParams.get("q") ?? ""

  function update(next: { status?: StatusFilter; q?: string }) {
    const params = new URLSearchParams(searchParams)
    const s = next.status ?? status
    const q = next.q ?? search
    if (s === "all") params.delete("status")
    else params.set("status", s)
    if (q) params.set("q", q)
    else params.delete("q")
    setSearchParams(params, { replace: true })
  }

  const all = listings.data ?? []
  const counts: Partial<Record<StatusFilter, number>> = { all: all.length }
  for (const property of all) counts[property.status] = (counts[property.status] ?? 0) + 1
  const term = search.trim().toLowerCase()
  const visible = all.filter(
    (property) =>
      (status === "all" || property.status === status) &&
      (!term ||
        [property.title, property.city, property.agent?.fullName ?? ""].join(" ").toLowerCase().includes(term))
  )

  return (
    <div className="space-y-6">
      <PageHeader title="All listings" description="Approve or reject new listings and remove inappropriate ones." />
      {listings.data && <PendingQueue pending={all.filter((property) => property.status === "pending")} />}
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <StatusFilterTabs value={status} onValueChange={(value) => update({ status: value })} counts={counts} />
        <Input
          type="search"
          aria-label="Search listings by title, city or agent"
          placeholder="Search title, city, agent…"
          value={search}
          onChange={(event) => update({ q: event.target.value })}
          className="md:w-64"
        />
      </div>
      {listings.isPending ? (
        <TableSkeleton />
      ) : listings.isError ? (
        <ErrorState title="Couldn't load listings" error={listings.error} onRetry={() => listings.refetch()} />
      ) : visible.length === 0 ? (
        <EmptyState icon={ListChecks} title="No listings match" description="Try another status or search term." />
      ) : (
        <ListingsTable properties={visible} showAgent caption="All listings" />
      )}
    </div>
  )
}
