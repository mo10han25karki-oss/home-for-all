import { Heart } from "lucide-react"

import { Button } from "@/components/ui/button"
import { useAuth } from "@/hooks/use-auth"
import { useFavoriteIds, useToggleFavorite } from "@/hooks/use-favorites"
import { cn } from "@/lib/utils"

interface FavoriteButtonProps {
  propertyId: string
  propertyTitle: string
  className?: string
  /** "icon" for cards, "full" for detail pages */
  variant?: "icon" | "full"
}

/** Heart toggle. Renders nothing for logged-out visitors. */
export function FavoriteButton({ propertyId, propertyTitle, className, variant = "icon" }: FavoriteButtonProps) {
  const { isAuthenticated } = useAuth()
  const favoriteIds = useFavoriteIds()
  const toggle = useToggleFavorite()
  if (!isAuthenticated) return null

  const isFavorite = favoriteIds.has(propertyId)
  const label = isFavorite ? `Remove ${propertyTitle} from favorites` : `Save ${propertyTitle} to favorites`

  if (variant === "full") {
    return (
      <Button
        variant="outline"
        className={className}
        aria-pressed={isFavorite}
        aria-label={label}
        disabled={toggle.isPending}
        onClick={() => toggle.mutate(propertyId)}
      >
        <Heart className={cn(isFavorite && "fill-red-500 text-red-500")} aria-hidden="true" />
        {isFavorite ? "Saved" : "Save"}
      </Button>
    )
  }

  return (
    <Button
      variant="secondary"
      size="icon"
      className={cn("rounded-full bg-background/90 shadow-sm backdrop-blur hover:bg-background", className)}
      aria-pressed={isFavorite}
      aria-label={label}
      disabled={toggle.isPending}
      onClick={() => toggle.mutate(propertyId)}
    >
      <Heart className={cn("size-4", isFavorite && "fill-red-500 text-red-500")} aria-hidden="true" />
    </Button>
  )
}
