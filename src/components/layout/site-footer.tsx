import { useQueryClient } from "@tanstack/react-query"
import { RotateCcw } from "lucide-react"
import { useState } from "react"
import { Link } from "react-router"
import { toast } from "sonner"

import { ConfirmDialog } from "@/components/common/confirm-dialog"
import { Logo } from "@/components/common/logo"
import { Button } from "@/components/ui/button"
import { getErrorMessage } from "@/lib/errors"
import { resetDb } from "@/lib/mock-db"

const CURRENT_YEAR = new Date().getFullYear()

export function SiteFooter() {
  const queryClient = useQueryClient()
  const [confirmOpen, setConfirmOpen] = useState(false)

  async function handleReset() {
    try {
      resetDb()
      await queryClient.invalidateQueries()
      toast.success("Demo data has been reset")
      setConfirmOpen(false)
    } catch (error) {
      toast.error(getErrorMessage(error))
    }
  }

  return (
    <footer className="border-t bg-muted/30">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-3">
        <div className="space-y-3">
          <Logo />
          <p className="max-w-xs text-sm text-muted-foreground">
            Find homes, apartments, land and commercial spaces for sale and rent across Thailand.
          </p>
        </div>
        <nav aria-label="Footer" className="grid grid-cols-2 gap-2 text-sm">
          <Link to="/properties?listingType=sale" className="text-muted-foreground hover:text-foreground">Buy</Link>
          <Link to="/properties?listingType=rent" className="text-muted-foreground hover:text-foreground">Rent</Link>
          <Link to="/properties?propertyType=land" className="text-muted-foreground hover:text-foreground">Land</Link>
          <Link to="/properties?propertyType=commercial" className="text-muted-foreground hover:text-foreground">Commercial</Link>
          <Link to="/register" className="text-muted-foreground hover:text-foreground">Create account</Link>
          <Link to="/login" className="text-muted-foreground hover:text-foreground">Log in</Link>
        </nav>
        <div className="space-y-2 text-sm md:text-right">
          <p className="text-muted-foreground">
            Demo app: all data is stored in your browser.
          </p>
          <Button variant="outline" size="sm" onClick={() => setConfirmOpen(true)}>
            <RotateCcw aria-hidden="true" />
            Reset demo data
          </Button>
        </div>
      </div>
      <div className="border-t py-4 text-center text-xs text-muted-foreground">
        © {CURRENT_YEAR} House For All
      </div>
      <ConfirmDialog
        open={confirmOpen}
        onOpenChange={setConfirmOpen}
        title="Reset demo data?"
        description="All listings, inquiries, favorites and accounts you created will be replaced with the original demo data. Your login session stays as it is."
        confirmLabel="Reset data"
        destructive
        onConfirm={handleReset}
      />
    </footer>
  )
}
