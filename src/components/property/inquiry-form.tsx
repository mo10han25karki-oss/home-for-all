import { zodResolver } from "@hookform/resolvers/zod"
import { CheckCircle2, Loader2, Send } from "lucide-react"
import { useState } from "react"
import { useForm } from "react-hook-form"

import { TextareaField, TextField } from "@/components/common/form-fields"
import { Button } from "@/components/ui/button"
import { FieldGroup } from "@/components/ui/field"
import { useAuth } from "@/hooks/use-auth"
import { useCreateInquiry } from "@/hooks/use-inquiries"
import { inquiryFormSchema, type InquiryFormValues } from "@/schemas/inquiry.schema"
import type { Property } from "@/types"

interface InquiryFormProps {
  property: Pick<Property, "id" | "title">
}

/** "Contact agent" form. Prefilled from the logged-in user's profile. */
export function InquiryForm({ property }: InquiryFormProps) {
  const { user } = useAuth()
  const createInquiry = useCreateInquiry()
  const [sent, setSent] = useState(false)

  const form = useForm<InquiryFormValues>({
    resolver: zodResolver(inquiryFormSchema),
    defaultValues: {
      name: user?.fullName ?? "",
      email: user?.email ?? "",
      phone: user?.phone ?? "",
      message: `Hello, I'm interested in "${property.title}". Is it still available?`,
    },
  })
  const { errors } = form.formState

  function onSubmit(values: InquiryFormValues) {
    createInquiry.mutate(
      { ...values, propertyId: property.id, userId: user?.id ?? null },
      {
        onSuccess: () => {
          setSent(true)
          form.reset({ ...values, message: "" })
        },
      }
    )
  }

  if (sent) {
    return (
      <div role="status" className="space-y-3 text-center">
        <CheckCircle2 className="mx-auto size-10 text-primary" aria-hidden="true" />
        <p className="font-medium">Your message was sent.</p>
        <p className="text-sm text-muted-foreground">The agent will get back to you by email or phone.</p>
        <Button variant="outline" onClick={() => setSent(false)}>
          Send another message
        </Button>
      </div>
    )
  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} noValidate aria-label="Contact the agent">
      <FieldGroup className="gap-4">
        <TextField id="inquiry-name" label="Name" autoComplete="name" error={errors.name?.message} {...form.register("name")} />
        <TextField id="inquiry-email" label="Email" type="email" autoComplete="email" error={errors.email?.message} {...form.register("email")} />
        <TextField id="inquiry-phone" label="Phone" type="tel" autoComplete="tel" error={errors.phone?.message} {...form.register("phone")} />
        <TextareaField id="inquiry-message" label="Message" rows={4} error={errors.message?.message} {...form.register("message")} />
        <Button type="submit" disabled={createInquiry.isPending}>
          {createInquiry.isPending ? <Loader2 className="animate-spin" aria-hidden="true" /> : <Send aria-hidden="true" />}
          Send message
        </Button>
      </FieldGroup>
    </form>
  )
}
