import { zodResolver } from "@hookform/resolvers/zod"
import { Loader2, UserPlus } from "lucide-react"
import { useForm } from "react-hook-form"
import { Link, Navigate, useNavigate, useSearchParams } from "react-router"

import { TextField } from "@/components/common/form-fields"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { FieldGroup } from "@/components/ui/field"
import { useAuth, useRegister } from "@/hooks/use-auth"
import { safeRedirect } from "@/lib/safe-redirect"
import { registerSchema, type RegisterFormValues } from "@/schemas/auth.schema"

export default function RegisterPage() {
  const [searchParams] = useSearchParams()
  const redirectTo = safeRedirect(searchParams.get("redirect"))
  const navigate = useNavigate()
  const { isAuthenticated } = useAuth()
  const register = useRegister()

  const form = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: { fullName: "", email: "", phone: "", password: "", confirmPassword: "" },
  })
  const { errors } = form.formState

  if (isAuthenticated && !register.isPending) return <Navigate to={redirectTo} replace />

  function onSubmit(values: RegisterFormValues) {
    register.mutate(values, { onSuccess: () => navigate(redirectTo, { replace: true }) })
  }

  return (
    <div className="mx-auto w-full max-w-lg px-4 py-10 sm:px-6 md:py-16">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">Create an account</CardTitle>
          <CardDescription>Save your favorite properties and contact agents faster.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={form.handleSubmit(onSubmit)} noValidate>
            <FieldGroup>
              <TextField id="fullName" label="Full name" autoComplete="name" error={errors.fullName?.message} {...form.register("fullName")} />
              <TextField id="email" label="Email" type="email" autoComplete="email" error={errors.email?.message} {...form.register("email")} />
              <TextField id="phone" label="Phone" type="tel" autoComplete="tel" placeholder="+977 98XXXXXXXX" error={errors.phone?.message} {...form.register("phone")} />
              <TextField
                id="password"
                label="Password"
                type="password"
                autoComplete="new-password"
                description="At least 8 characters."
                error={errors.password?.message}
                {...form.register("password")}
              />
              <TextField
                id="confirmPassword"
                label="Confirm password"
                type="password"
                autoComplete="new-password"
                error={errors.confirmPassword?.message}
                {...form.register("confirmPassword")}
              />
              <Button type="submit" size="lg" disabled={register.isPending}>
                {register.isPending ? <Loader2 className="animate-spin" aria-hidden="true" /> : <UserPlus aria-hidden="true" />}
                Create account
              </Button>
              <p className="text-center text-sm text-muted-foreground">
                Already have an account?{" "}
                <Link to="/login" className="font-medium text-primary underline-offset-4 hover:underline">
                  Log in
                </Link>
              </p>
              <p className="text-center text-xs text-muted-foreground">
                New accounts are regular users. An admin can upgrade you to an agent.
              </p>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
