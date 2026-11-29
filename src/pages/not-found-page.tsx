import { MapPinOff } from "lucide-react"
import { Link } from "react-router"

import { EmptyState } from "@/components/common/empty-state"
import { buttonVariants } from "@/components/ui/button"

export default function NotFoundPage() {
  return (
    <div className="mx-auto w-full max-w-xl px-4 py-16">
      <EmptyState
        icon={MapPinOff}
        title="Page not found"
        description="The page you are looking for doesn't exist or has been moved."
        action={
          <Link to="/" className={buttonVariants()}>
            Back to home
          </Link>
        }
      />
    </div>
  )
}
