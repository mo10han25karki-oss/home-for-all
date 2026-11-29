import { Building, Mail, Phone } from "lucide-react"

import { UserAvatar } from "@/components/common/user-avatar"
import { buttonVariants } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import type { Profile } from "@/types"

export function AgentCard({ agent }: { agent: Profile | null }) {
  if (!agent) {
    return (
      <Card>
        <CardContent className="text-sm text-muted-foreground">Agent details are not available.</CardContent>
      </Card>
    )
  }
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Listed by</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center gap-3">
          <UserAvatar name={agent.fullName} src={agent.avatarUrl} className="size-14" />
          <div className="min-w-0">
            <p className="truncate font-semibold">{agent.fullName}</p>
            {agent.agencyName && (
              <p className="flex items-center gap-1 truncate text-sm text-muted-foreground">
                <Building className="size-3.5 shrink-0" aria-hidden="true" />
                {agent.agencyName}
              </p>
            )}
          </div>
        </div>
        {agent.bio && <p className="line-clamp-4 text-sm text-muted-foreground">{agent.bio}</p>}
        <div className="grid gap-2">
          <a href={`tel:${agent.phone.replace(/\s/g, "")}`} className={cn(buttonVariants({ variant: "outline" }), "justify-start")}>
            <Phone aria-hidden="true" />
            {agent.phone}
          </a>
          <a href={`mailto:${agent.email}`} className={cn(buttonVariants({ variant: "outline" }), "justify-start")}>
            <Mail aria-hidden="true" />
            <span className="truncate">{agent.email}</span>
          </a>
        </div>
      </CardContent>
    </Card>
  )
}
