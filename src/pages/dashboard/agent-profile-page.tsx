import { PageHeader } from "@/components/common/page-header"
import { ProfileForm } from "@/components/common/profile-form"
import { Card, CardContent } from "@/components/ui/card"
import { useAuth } from "@/hooks/use-auth"

export default function AgentProfilePage() {
  const { user } = useAuth()
  if (!user) return null // guarded by RoleRoute
  return (
    <div className="max-w-2xl space-y-6">
      <PageHeader
        title="Agent profile"
        description="This information is shown to buyers and tenants on your listings."
      />
      <Card>
        <CardContent>
          <ProfileForm key={user.updatedAt} profile={user} showAgentFields />
        </CardContent>
      </Card>
    </div>
  )
}
