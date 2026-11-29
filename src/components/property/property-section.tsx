import type { UseQueryResult } from "@tanstack/react-query"
import { ArrowRight, Building2 } from "lucide-react"
import type { ReactNode } from "react"
import { Link } from "react-router"

import { EmptyState } from "@/components/common/empty-state"
import { ErrorState } from "@/components/common/error-state"
import { PropertyGridSkeleton } from "@/components/common/loading-skeletons"
import { buttonVariants } from "@/components/ui/button"
import type { PropertyWithDetails } from "@/types"

import { PropertyGrid } from "./property-grid"

interface PropertySectionProps {
  id: string
  title: string
  description?: ReactNode
  query: UseQueryResult<PropertyWithDetails[]>
  viewAllHref?: string
  skeletonCount?: number
  emptyTitle?: string
}

/** A titled grid of properties with loading, error and empty states. */
export function PropertySection({
  id,
  title,
  description,
  query,
  viewAllHref,
  skeletonCount = 3,
  emptyTitle = "No properties yet",
}: PropertySectionProps) {
  return (
    <section aria-labelledby={id} className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-1">
          <h2 id={id} className="text-2xl font-semibold tracking-tight">
            {title}
          </h2>
          {description && <p className="text-muted-foreground">{description}</p>}
        </div>
        {viewAllHref && (
          <Link to={viewAllHref} className={buttonVariants({ variant: "outline" })}>
            View all
            <ArrowRight aria-hidden="true" />
          </Link>
        )}
      </div>
      {query.isPending ? (
        <PropertyGridSkeleton count={skeletonCount} />
      ) : query.isError ? (
        <ErrorState title="Couldn't load properties" error={query.error} onRetry={() => query.refetch()} />
      ) : query.data.length === 0 ? (
        <EmptyState icon={Building2} title={emptyTitle} description="Check back soon for new listings." />
      ) : (
        <PropertyGrid properties={query.data} />
      )}
    </section>
  )
}
