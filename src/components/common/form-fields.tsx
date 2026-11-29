import type { ComponentProps, ReactNode } from "react"

import { Field, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

interface BaseFieldProps {
  id: string
  label: ReactNode
  error?: string
  description?: ReactNode
  className?: string
}

function describedBy(id: string, error?: string, description?: ReactNode) {
  const ids = [error ? `${id}-error` : null, description ? `${id}-description` : null].filter(Boolean)
  return ids.length ? ids.join(" ") : undefined
}

type TextFieldProps = BaseFieldProps & Omit<ComponentProps<typeof Input>, "id">

/** Labelled input with accessible error/description wiring. Works with RHF register(). */
export function TextField({ id, label, error, description, className, ...props }: TextFieldProps) {
  return (
    <Field data-invalid={!!error || undefined} className={className}>
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      <Input
        id={id}
        aria-invalid={!!error || undefined}
        aria-describedby={describedBy(id, error, description)}
        {...props}
      />
      {description && <FieldDescription id={`${id}-description`}>{description}</FieldDescription>}
      <FieldError id={`${id}-error`}>{error}</FieldError>
    </Field>
  )
}

type TextareaFieldProps = BaseFieldProps & Omit<ComponentProps<typeof Textarea>, "id">

export function TextareaField({ id, label, error, description, className, ...props }: TextareaFieldProps) {
  return (
    <Field data-invalid={!!error || undefined} className={className}>
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      <Textarea
        id={id}
        aria-invalid={!!error || undefined}
        aria-describedby={describedBy(id, error, description)}
        {...props}
      />
      {description && <FieldDescription id={`${id}-description`}>{description}</FieldDescription>}
      <FieldError id={`${id}-error`}>{error}</FieldError>
    </Field>
  )
}
