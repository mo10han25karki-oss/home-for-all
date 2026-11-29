import { Trash2, Users } from "lucide-react"
import { useState } from "react"

import { ConfirmDialog } from "@/components/common/confirm-dialog"
import { EmptyState } from "@/components/common/empty-state"
import { ErrorState } from "@/components/common/error-state"
import { TableSkeleton } from "@/components/common/loading-skeletons"
import { PageHeader } from "@/components/common/page-header"
import { SimpleSelect } from "@/components/common/simple-select"
import { UserAvatar } from "@/components/common/user-avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { useAuth } from "@/hooks/use-auth"
import { useDeleteUser, useProfiles, useUpdateUserRole } from "@/hooks/use-profiles"
import { formatDate } from "@/lib/format"
import { optionsFrom, ROLE_LABELS } from "@/lib/labels"
import type { Profile, Role } from "@/types"

const ROLE_OPTIONS = optionsFrom(ROLE_LABELS)

export default function AdminUsersPage() {
  const { userId } = useAuth()
  const profiles = useProfiles()
  const updateRole = useUpdateUserRole()
  const deleteUser = useDeleteUser()
  const [toDelete, setToDelete] = useState<Profile | null>(null)

  return (
    <div className="space-y-6">
      <PageHeader title="Users" description="Change roles or remove accounts. You can't change or delete your own account here." />
      {profiles.isPending ? (
        <TableSkeleton />
      ) : profiles.isError ? (
        <ErrorState title="Couldn't load users" error={profiles.error} onRetry={() => profiles.refetch()} />
      ) : profiles.data.length === 0 ? (
        <EmptyState icon={Users} title="No users" />
      ) : (
        <div className="overflow-hidden rounded-xl border">
          <Table>
            <caption className="sr-only">All user accounts</caption>
            <TableHeader>
              <TableRow>
                <TableHead>User</TableHead>
                <TableHead className="hidden md:table-cell">Phone</TableHead>
                <TableHead className="hidden lg:table-cell">Joined</TableHead>
                <TableHead>Role</TableHead>
                <TableHead className="w-12">
                  <span className="sr-only">Actions</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {profiles.data.map((profile) => {
                const isSelf = profile.id === userId
                return (
                  <TableRow key={profile.id}>
                    <TableCell className="max-w-0 min-w-44">
                      <div className="flex items-center gap-3">
                        <UserAvatar name={profile.fullName} src={profile.avatarUrl} className="size-8" />
                        <div className="min-w-0">
                          <p className="flex items-center gap-2 truncate font-medium">
                            {profile.fullName}
                            {isSelf && <Badge variant="secondary">You</Badge>}
                          </p>
                          <p className="truncate text-xs text-muted-foreground">{profile.email}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="hidden text-sm md:table-cell">{profile.phone}</TableCell>
                    <TableCell className="hidden text-sm text-muted-foreground lg:table-cell">{formatDate(profile.createdAt)}</TableCell>
                    <TableCell>
                      <SimpleSelect
                        value={profile.role}
                        onValueChange={(role) =>
                          role && role !== profile.role && updateRole.mutate({ userId: profile.id, role: role as Role })
                        }
                        options={ROLE_OPTIONS}
                        disabled={isSelf || updateRole.isPending}
                        aria-label={`Role for ${profile.fullName}`}
                        className="w-28"
                      />
                    </TableCell>
                    <TableCell>
                      <Button
                        variant="ghost"
                        size="icon"
                        disabled={isSelf}
                        onClick={() => setToDelete(profile)}
                        aria-label={`Delete ${profile.fullName}`}
                      >
                        <Trash2 className="text-destructive" aria-hidden="true" />
                      </Button>
                    </TableCell>
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>
        </div>
      )}
      <ConfirmDialog
        open={!!toDelete}
        onOpenChange={(open) => !open && setToDelete(null)}
        title={`Delete ${toDelete?.fullName ?? "user"}?`}
        description={
          toDelete?.role === "agent"
            ? "This agent's account and all of their listings (with photos and inquiries) will be permanently deleted."
            : "This account and its saved favorites will be permanently deleted."
        }
        confirmLabel="Delete user"
        destructive
        isPending={deleteUser.isPending}
        onConfirm={() => toDelete && deleteUser.mutate(toDelete.id, { onSuccess: () => setToDelete(null) })}
      />
    </div>
  )
}
