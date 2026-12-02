import {
  Building2,
  CheckCircle2,
  Clock,
  FileEdit,
  Handshake,
  KeyRound,
  MessageSquare,
  PlusCircle,
} from "lucide-react"
import { Link } from "react-router"

import { EmptyState } from "@/components/common/empty-state"
import { ErrorState } from "@/components/common/error-state"
import { StatCardsSkeleton, TableSkeleton } from "@/components/common/loading-skeletons"
import { PageHeader } from "@/components/common/page-header"
import { StatCard } from "@/components/common/stat-card"
import { ListingsTable } from "@/components/property/listings-table"
import { buttonVariants } from "@/components/ui/button"
import { useAuth } from "@/hooks/use-auth"
import { useAgentProperties } from "@/hooks/use-properties"
import { useAgentStats } from "@/hooks/use-stats"

export default function DashboardOverviewPage() {
  const { user } = useAuth()
  const stats = useAgentStats()
  const listings = useAgentProperties(user?.id ?? null)

  return (
    <div className="space-y-8">
      <PageHeader
        title={`Sawasdee, ${user?.fullName.split(" ")[0] ?? "there"}`}
        description="Here's how your listings are doing."
        actions={
          <Link to="/dashboard/properties/new" className={buttonVariants()}>
            <PlusCircle aria-hidden="true" />
            Add property
          </Link>
        }
      />

      <section aria-label="Statistics">
        {stats.isPending ? (
          <StatCardsSkeleton count={6} />
        ) : stats.isError ? (
          <ErrorState title="Couldn't load statistics" error={stats.error} onRetry={() => stats.refetch()} />
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
            <StatCard label="Total listings" value={stats.data.total} icon={Building2} href="/dashboard/properties" />
            <StatCard label="Active" value={stats.data.byStatus.active} icon={CheckCircle2} />
            <StatCard label="Pending review" value={stats.data.byStatus.pending} icon={Clock} tone="warning" />
            <StatCard label="Drafts" value={stats.data.byStatus.draft} icon={FileEdit} tone="default" />
            <StatCard
              label="Sold / Rented"
              value={stats.data.byStatus.sold + stats.data.byStatus.rented}
              icon={Handshake}
              hint={`${stats.data.byStatus.sold} sold · ${stats.data.byStatus.rented} rented`}
              tone="default"
            />
            <StatCard
              label="New inquiries"
              value={stats.data.inquiries.new}
              icon={MessageSquare}
              hint={`${stats.data.inquiries.total} total`}
              href="/dashboard/inquiries"
              tone={stats.data.inquiries.new > 0 ? "warning" : "primary"}
            />
          </div>
        )}
      </section>

      <section aria-labelledby="recent-heading" className="space-y-4">
        <div className="flex items-center justify-between gap-2">
          <h2 id="recent-heading" className="text-lg font-semibold">
            Recent listings
          </h2>
          <Link to="/dashboard/properties" className={buttonVariants({ variant: "link" })}>
            View all
          </Link>
        </div>
        {listings.isPending ? (
          <TableSkeleton rows={4} />
        ) : listings.isError ? (
          <ErrorState title="Couldn't load your listings" error={listings.error} onRetry={() => listings.refetch()} />
        ) : listings.data.length === 0 ? (
          <EmptyState
            icon={KeyRound}
            title="You have no listings yet"
            description="Add your first property to start receiving inquiries."
            action={
              <Link to="/dashboard/properties/new" className={buttonVariants()}>
                Add property
              </Link>
            }
          />
        ) : (
          <ListingsTable properties={listings.data.slice(0, 5)} caption="Your five most recent listings" />
        )}
      </section>
    </div>
  )
}
