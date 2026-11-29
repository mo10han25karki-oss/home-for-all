import { Heart } from "lucide-react"
import { Link } from "react-router"

import { EmptyState } from "@/components/common/empty-state"
import { ErrorState } from "@/components/common/error-state"
import { PropertyGridSkeleton } from "@/components/common/loading-skeletons"
import { PageHeader } from "@/components/common/page-header"
import { PropertyGrid } from "@/components/property/property-grid"
import { buttonVariants } from "@/components/ui/button"
import { useFavorites } from "@/hooks/use-favorites"

export default function FavoritesPage() {
  const favorites = useFavorites()
  return (
    <div className="mx-auto w-full max-w-7xl space-y-6 px-4 py-8 sm:px-6 md:py-10">
      <PageHeader title="Saved properties" description="Listings you've saved with the heart button." />
      {favorites.isPending ? (
        <PropertyGridSkeleton count={3} />
      ) : favorites.isError ? (
        <ErrorState title="Couldn't load your favorites" error={favorites.error} onRetry={() => favorites.refetch()} />
      ) : favorites.data.length === 0 ? (
        <EmptyState
          icon={Heart}
          title="No saved properties yet"
          description="Tap the heart on any listing to save it here."
          action={
            <Link to="/properties" className={buttonVariants()}>
              Browse properties
            </Link>
          }
        />
      ) : (
        <PropertyGrid properties={favorites.data} />
      )}
    </div>
  )
}
