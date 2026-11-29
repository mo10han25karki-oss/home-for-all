import { Eye, MoreHorizontal, Pencil, Star, StarOff, Trash2 } from "lucide-react"
import { useState } from "react"
import { useNavigate } from "react-router"

import { ConfirmDialog } from "@/components/common/confirm-dialog"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useAuth } from "@/hooks/use-auth"
import { useChangePropertyStatus, useDeleteProperty, useSetPropertyFeatured } from "@/hooks/use-properties"
import { transitionLabel } from "@/lib/labels"
import { getAllowedStatusTransitions, isAdmin } from "@/lib/permissions"
import type { Property } from "@/types"

interface PropertyActionsProps {
  property: Pick<Property, "id" | "title" | "status" | "agentId" | "listingType" | "isFeatured">
  /** Called after a successful delete (e.g. to navigate away). */
  onDeleted?: () => void
  showEdit?: boolean
  showView?: boolean
}

export function PropertyActions({ property, onDeleted, showEdit = true, showView = true }: PropertyActionsProps) {
  const { user } = useAuth()
  const navigate = useNavigate()
  const changeStatus = useChangePropertyStatus()
  const deleteProperty = useDeleteProperty()
  const setFeatured = useSetPropertyFeatured()
  const [confirmDelete, setConfirmDelete] = useState(false)

  const transitions = getAllowedStatusTransitions(user, property)
  const busy = changeStatus.isPending || deleteProperty.isPending || setFeatured.isPending

  function handleDelete() {
    deleteProperty.mutate(property.id, {
      onSuccess: () => {
        setConfirmDelete(false)
        onDeleted?.()
      },
    })
  }

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger
          render={<Button variant="ghost" size="icon" aria-label={`Actions for ${property.title}`} disabled={busy} />}
        >
          <MoreHorizontal aria-hidden="true" />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-60">
          {(showView || showEdit) && (
            <DropdownMenuGroup>
              {showView && (
                <DropdownMenuItem onClick={() => navigate(`/properties/${property.id}`)}>
                  <Eye aria-hidden="true" />
                  View listing
                </DropdownMenuItem>
              )}
              {showEdit && (
                <DropdownMenuItem onClick={() => navigate(`/dashboard/properties/${property.id}/edit`)}>
                  <Pencil aria-hidden="true" />
                  Edit
                </DropdownMenuItem>
              )}
            </DropdownMenuGroup>
          )}
          {transitions.length > 0 && (
            <>
              <DropdownMenuSeparator />
              <DropdownMenuGroup>
                <DropdownMenuLabel>Change status</DropdownMenuLabel>
                {transitions.map((status) => (
                  <DropdownMenuItem
                    key={status}
                    onClick={() => changeStatus.mutate({ id: property.id, status })}
                  >
                    {transitionLabel(property.status, status)}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuGroup>
            </>
          )}
          {isAdmin(user) && (
            <>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => setFeatured.mutate({ id: property.id, isFeatured: !property.isFeatured })}>
                {property.isFeatured ? <StarOff aria-hidden="true" /> : <Star aria-hidden="true" />}
                {property.isFeatured ? "Remove from featured" : "Feature on homepage"}
              </DropdownMenuItem>
            </>
          )}
          {(showView || showEdit || transitions.length > 0 || isAdmin(user)) && <DropdownMenuSeparator />}
          <DropdownMenuItem variant="destructive" onClick={() => setConfirmDelete(true)}>
            <Trash2 aria-hidden="true" />
            Delete
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <ConfirmDialog
        open={confirmDelete}
        onOpenChange={setConfirmDelete}
        title="Delete this listing?"
        description={`"${property.title}" and its photos, saved favorites and inquiries will be permanently deleted. This can't be undone.`}
        confirmLabel="Delete listing"
        destructive
        isPending={deleteProperty.isPending}
        onConfirm={handleDelete}
      />
    </>
  )
}
