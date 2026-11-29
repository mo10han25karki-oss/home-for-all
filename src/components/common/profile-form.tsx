import { zodResolver } from "@hookform/resolvers/zod"
import { Loader2, Save } from "lucide-react"
import { useForm, useWatch } from "react-hook-form"

import { TextareaField, TextField } from "@/components/common/form-fields"
import { UserAvatar } from "@/components/common/user-avatar"
import { Button } from "@/components/ui/button"
import { FieldGroup } from "@/components/ui/field"
import { useUpdateOwnProfile } from "@/hooks/use-profiles"
import { profileFormSchema, type ProfileFormValues } from "@/schemas/profile.schema"
import type { Profile } from "@/types"

interface ProfileFormProps {
  profile: Profile
  /** Show agency name and bio (agents/admins). */
  showAgentFields?: boolean
}

export function ProfileForm({ profile, showAgentFields = false }: ProfileFormProps) {
  const update = useUpdateOwnProfile()
  const form = useForm<ProfileFormValues>({
    resolver: zodResolver(profileFormSchema),
    defaultValues: {
      fullName: profile.fullName,
      phone: profile.phone,
      avatarUrl: profile.avatarUrl ?? "",
      bio: profile.bio ?? "",
      agencyName: profile.agencyName ?? "",
    },
  })
  const { errors, isDirty } = form.formState
  const [fullName, avatarUrl] = useWatch({ control: form.control, name: ["fullName", "avatarUrl"] })

  function onSubmit(values: ProfileFormValues) {
    update.mutate(values, { onSuccess: (saved) => form.reset({ ...values, avatarUrl: saved.avatarUrl ?? "" }) })
  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} noValidate>
      <FieldGroup>
        <div className="flex items-center gap-4">
          <UserAvatar name={fullName || profile.fullName} src={avatarUrl || null} className="size-16" />
          <div className="min-w-0 text-sm">
            <p className="truncate font-medium">{profile.email}</p>
            <p className="text-muted-foreground capitalize">{profile.role} account</p>
          </div>
        </div>
        <TextField id="fullName" label="Full name" autoComplete="name" error={errors.fullName?.message} {...form.register("fullName")} />
        <TextField id="phone" label="Phone" type="tel" autoComplete="tel" error={errors.phone?.message} {...form.register("phone")} />
        <TextField
          id="avatarUrl"
          label="Avatar URL"
          type="url"
          placeholder="https://..."
          description="Optional. Link to a square photo."
          error={errors.avatarUrl?.message}
          {...form.register("avatarUrl")}
        />
        {showAgentFields && (
          <>
            <TextField id="agencyName" label="Agency name" error={errors.agencyName?.message} {...form.register("agencyName")} />
            <TextareaField
              id="bio"
              label="Bio"
              rows={5}
              description="Shown to buyers on your listings."
              error={errors.bio?.message}
              {...form.register("bio")}
            />
          </>
        )}
        <div>
          <Button type="submit" disabled={update.isPending || !isDirty}>
            {update.isPending ? <Loader2 className="animate-spin" aria-hidden="true" /> : <Save aria-hidden="true" />}
            Save changes
          </Button>
        </div>
      </FieldGroup>
    </form>
  )
}
