import { ShieldAlert } from "lucide-react"
import { Link } from "react-router"

import { EmptyState } from "@/components/common/empty-state"
import { buttonVariants } from "@/components/ui/button"

export default function ForbiddenPage() {
  return (
    <div className="mx-auto w-full max-w-xl px-4 py-16">
      <EmptyState
        icon={ShieldAlert}
        title="403 – Access denied"
        description="You don't have permission to view this page. Log in with an account that has the right role."
        action={
          <Link to="/" className={buttonVariants()}>
            Back to home
          </Link>
        }
      />
    </div>
  )
}
