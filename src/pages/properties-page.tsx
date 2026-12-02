import { SearchX, SlidersHorizontal } from "lucide-react"
import { useState } from "react"
import { useSearchParams } from "react-router"

import { EmptyState } from "@/components/common/empty-state"
import { ErrorState } from "@/components/common/error-state"
import { PropertyGridSkeleton } from "@/components/common/loading-skeletons"
import { PageHeader } from "@/components/common/page-header"
import { PaginationBar } from "@/components/common/pagination-bar"
import { SimpleSelect } from "@/components/common/simple-select"
import { PropertyFiltersPanel } from "@/components/property/property-filters-panel"
import { PropertyGrid } from "@/components/property/property-grid"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { usePropertyList } from "@/hooks/use-properties"
import { countActiveFilters, filtersToParams, parseFilterParams } from "@/lib/filter-params"
import { optionsFrom, SORT_LABELS } from "@/lib/labels"
import type { PropertyFilters, PropertySort } from "@/types"

const SORT_OPTIONS = optionsFrom(SORT_LABELS)

export default function PropertiesPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const filters = parseFilterParams(searchParams)
  const query = usePropertyList(filters)
  const [sheetOpen, setSheetOpen] = useState(false)
  const activeCount = countActiveFilters(filters)
  // Re-mount filter panels whenever the URL filters change (e.g. "Clear filters").
  const panelKey = filtersToParams({ ...filters, sort: undefined, page: undefined }).toString()

  function applyFilters(next: PropertyFilters) {
    // New filters always start on page 1; keep the current sort.
    setSearchParams(filtersToParams({ ...next, sort: filters.sort }))
    setSheetOpen(false)
  }

  function clearFilters() {
    setSearchParams(filtersToParams({ sort: filters.sort }))
    setSheetOpen(false)
  }

  function changeSort(sort: string) {
    setSearchParams(filtersToParams({ ...filters, sort: (sort || "newest") as PropertySort, page: undefined }))
  }

  function hrefForPage(page: number) {
    const params = filtersToParams({ ...filters, page })
    const qs = params.toString()
    return qs ? `/properties?${qs}` : "/properties"
  }

  const title =
    filters.listingType === "rent"
      ? "Properties for rent"
      : filters.listingType === "sale"
        ? "Properties for sale"
        : "All properties"

  return (
    <div className="mx-auto w-full max-w-7xl space-y-6 px-4 py-8 sm:px-6 md:py-10">
      <PageHeader title={title} description="Search active listings across Thailand." />

      <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
        <aside className="hidden lg:block" aria-label="Filters">
          <div className="sticky top-20 rounded-xl border p-5">
            <h2 className="mb-4 font-semibold">Filters</h2>
            <PropertyFiltersPanel key={panelKey} filters={filters} onApply={applyFilters} onClear={clearFilters} idPrefix="desktop" />
          </div>
        </aside>

        <section aria-labelledby="results-heading" className="min-w-0 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
                <SheetTrigger render={<Button variant="outline" className="lg:hidden" />}>
                  <SlidersHorizontal aria-hidden="true" />
                  Filters
                  {activeCount > 0 && <Badge className="ml-1">{activeCount}</Badge>}
                </SheetTrigger>
                <SheetContent side="left" className="w-[88vw] max-w-sm overflow-y-auto">
                  <SheetHeader>
                    <SheetTitle>Filters</SheetTitle>
                    <SheetDescription>Narrow down the listings.</SheetDescription>
                  </SheetHeader>
                  <div className="px-4 pb-6">
                    <PropertyFiltersPanel key={panelKey} filters={filters} onApply={applyFilters} onClear={clearFilters} idPrefix="mobile" />
                  </div>
                </SheetContent>
              </Sheet>
              <h2 id="results-heading" className="text-sm text-muted-foreground" aria-live="polite">
                {query.data
                  ? `${query.data.total} ${query.data.total === 1 ? "property" : "properties"} found`
                  : "Searching…"}
              </h2>
            </div>
            <div className="flex items-center gap-2">
              <label htmlFor="sort" className="text-sm text-muted-foreground">
                Sort by
              </label>
              <SimpleSelect id="sort" value={filters.sort ?? "newest"} onValueChange={changeSort} options={SORT_OPTIONS} className="w-40" />
            </div>
          </div>

          {query.isPending ? (
            <PropertyGridSkeleton count={6} />
          ) : query.isError ? (
            <ErrorState title="Couldn't load properties" error={query.error} onRetry={() => query.refetch()} />
          ) : query.data.items.length === 0 ? (
            <EmptyState
              icon={SearchX}
              title="No properties match your filters"
              description="Try removing some filters or searching a different area."
              action={
                activeCount > 0 ? (
                  <Button variant="outline" onClick={clearFilters}>
                    Clear filters
                  </Button>
                ) : undefined
              }
            />
          ) : (
            <div className={query.isFetching ? "opacity-60 transition-opacity" : "transition-opacity"} aria-busy={query.isFetching}>
              <PropertyGrid properties={query.data.items} className="lg:grid-cols-2 xl:grid-cols-3" />
            </div>
          )}

          {query.data && (
            <PaginationBar page={query.data.page} totalPages={query.data.totalPages} hrefFor={hrefForPage} className="pt-4" />
          )}
        </section>
      </div>
    </div>
  )
}
