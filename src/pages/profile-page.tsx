import { PageHeader } from "@/components/common/page-header"
import { ProfileForm } from "@/components/common/profile-form"
import { Card, CardContent } from "@/components/ui/card"
import { useAuth } from "@/hooks/use-auth"
import { canAccessDashboard } from "@/lib/permissions"

export default function ProfilePage() {
  const { user } = useAuth()
  if (!user) return null // ProtectedRoute guarantees a user

  return (
    <div className="mx-auto w-full max-w-2xl space-y-6 px-4 py-10 sm:px-6">
      <PageHeader title="My profile" description="Update your contact details." />
      <Card>
        <CardContent>
          <ProfileForm key={user.updatedAt} profile={user} showAgentFields={canAccessDashboard(user)} />
        </CardContent>
      </Card>
    </div>
  )
}
