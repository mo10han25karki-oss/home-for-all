import { Building2, Clock, Heart, MessageSquare, ShieldCheck, Star, UserCheck, Users } from "lucide-react"

import { ErrorState } from "@/components/common/error-state"
import { StatCardsSkeleton } from "@/components/common/loading-skeletons"
import { PageHeader } from "@/components/common/page-header"
import { StatCard } from "@/components/common/stat-card"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import { usePlatformStats } from "@/hooks/use-stats"
import { INQUIRY_STATUS_LABELS, STATUS_LABELS } from "@/lib/labels"
import type { InquiryStatus, PropertyStatus } from "@/types"

const STATUS_ORDER: PropertyStatus[] = ["active", "pending", "draft", "sold", "rented", "rejected"]
const STATUS_BAR: Record<PropertyStatus, string> = {
  active: "bg-primary",
  pending: "bg-amber-500",
  draft: "bg-neutral-400",
  sold: "bg-sky-500",
  rented: "bg-violet-500",
  rejected: "bg-destructive",
}

/** Simple accessible horizontal bar chart (no chart library needed). */
function BarList({ rows }: { rows: { label: string; value: number; barClass: string }[] }) {
  const max = Math.max(1, ...rows.map((row) => row.value))
  return (
    <ul className="space-y-3">
      {rows.map((row) => (
        <li key={row.label} className="grid grid-cols-[7.5rem_1fr_2rem] items-center gap-3 text-sm">
          <span className="truncate text-muted-foreground">{row.label}</span>
          <span className="h-2.5 overflow-hidden rounded-full bg-muted" aria-hidden="true">
            <span className={`block h-full rounded-full ${row.barClass}`} style={{ width: `${(row.value / max) * 100}%` }} />
          </span>
          <span className="text-right font-medium tabular-nums">{row.value}</span>
        </li>
      ))}
    </ul>
  )
}

export default function AdminOverviewPage() {
  const stats = usePlatformStats()

  return (
    <div className="space-y-8">
      <PageHeader title="Admin overview" description="Platform-wide numbers at a glance." />
      {stats.isPending ? (
        <>
          <StatCardsSkeleton count={6} />
          <div className="grid gap-4 lg:grid-cols-2">
            <Skeleton className="h-64 rounded-xl" />
            <Skeleton className="h-64 rounded-xl" />
          </div>
        </>
      ) : stats.isError ? (
        <ErrorState title="Couldn't load platform stats" error={stats.error} onRetry={() => stats.refetch()} />
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
            <StatCard label="Users" value={stats.data.users.total} icon={Users} href="/admin/users" hint={`${stats.data.users.user} regular users`} />
            <StatCard label="Agents" value={stats.data.users.agent} icon={UserCheck} href="/admin/users" />
            <StatCard label="Admins" value={stats.data.users.admin} icon={ShieldCheck} tone="default" />
            <StatCard label="Listings" value={stats.data.listings.total} icon={Building2} href="/admin/listings" />
            <StatCard
              label="Awaiting approval"
              value={stats.data.listings.byStatus.pending}
              icon={Clock}
              href="/admin/listings?status=pending"
              tone={stats.data.listings.byStatus.pending > 0 ? "warning" : "primary"}
            />
            <StatCard label="Inquiries" value={stats.data.inquiries.total} icon={MessageSquare} href="/admin/inquiries" hint={`${stats.data.inquiries.new} new`} />
          </div>
          <div className="grid gap-4 lg:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Listings by status</CardTitle>
                <CardDescription>
                  {stats.data.listings.total} listings · {stats.data.listings.featured} featured
                </CardDescription>
              </CardHeader>
              <CardContent>
                <BarList
                  rows={STATUS_ORDER.map((status) => ({
                    label: STATUS_LABELS[status],
                    value: stats.data.listings.byStatus[status],
                    barClass: STATUS_BAR[status],
                  }))}
                />
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Inquiries and engagement</CardTitle>
                <CardDescription>How visitors interact with listings</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <BarList
                  rows={(["new", "contacted", "closed"] as InquiryStatus[]).map((status) => ({
                    label: INQUIRY_STATUS_LABELS[status],
                    value: stats.data.inquiries[status],
                    barClass: status === "new" ? "bg-amber-500" : status === "contacted" ? "bg-sky-500" : "bg-neutral-400",
                  }))}
                />
                <div className="flex flex-wrap gap-6 text-sm">
                  <span className="flex items-center gap-2">
                    <Heart className="size-4 text-red-500" aria-hidden="true" />
                    {stats.data.favorites} saved favorites
                  </span>
                  <span className="flex items-center gap-2">
                    <Star className="size-4 text-amber-500" aria-hidden="true" />
                    {stats.data.listings.featured} featured listings
                  </span>
                </div>
              </CardContent>
            </Card>
          </div>
        </>
      )}
    </div>
  )
}
