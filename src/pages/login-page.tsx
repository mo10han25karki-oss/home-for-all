import { zodResolver } from "@hookform/resolvers/zod"
import { Loader2, LogIn } from "lucide-react"
import { useForm } from "react-hook-form"
import { Link, Navigate, useNavigate, useSearchParams } from "react-router"

import { TextField } from "@/components/common/form-fields"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { FieldGroup } from "@/components/ui/field"
import { DEMO_PASSWORD } from "@/data"
import { useAuth, useLogin } from "@/hooks/use-auth"
import { safeRedirect } from "@/lib/safe-redirect"
import { loginSchema, type LoginFormValues } from "@/schemas/auth.schema"

const DEMO_ACCOUNTS = [
  { role: "Admin", email: "admin@demo.com" },
  { role: "Agent", email: "agent1@demo.com" },
  { role: "Agent", email: "agent2@demo.com" },
  { role: "User", email: "user1@demo.com" },
]

export default function LoginPage() {
  const [searchParams] = useSearchParams()
  const redirectTo = safeRedirect(searchParams.get("redirect"))
  const navigate = useNavigate()
  const { isAuthenticated } = useAuth()
  const login = useLogin()

  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  })
  const { errors } = form.formState

  if (isAuthenticated && !login.isPending) return <Navigate to={redirectTo} replace />

  function onSubmit(values: LoginFormValues) {
    login.mutate(values, { onSuccess: () => navigate(redirectTo, { replace: true }) })
  }

  function fillDemo(email: string) {
    form.setValue("email", email, { shouldValidate: true })
    form.setValue("password", DEMO_PASSWORD, { shouldValidate: true })
  }

  return (
    <div className="mx-auto grid w-full max-w-5xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-2 md:py-16">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">Log in</CardTitle>
          <CardDescription>Welcome back. Log in to save properties and manage listings.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={form.handleSubmit(onSubmit)} noValidate>
            <FieldGroup>
              <TextField
                id="email"
                label="Email"
                type="email"
                autoComplete="email"
                error={errors.email?.message}
                {...form.register("email")}
              />
              <TextField
                id="password"
                label="Password"
                type="password"
                autoComplete="current-password"
                error={errors.password?.message}
                {...form.register("password")}
              />
              <Button type="submit" size="lg" disabled={login.isPending}>
                {login.isPending ? <Loader2 className="animate-spin" aria-hidden="true" /> : <LogIn aria-hidden="true" />}
                Log in
              </Button>
              <p className="text-center text-sm text-muted-foreground">
                No account yet?{" "}
                <Link
                  to={`/register${searchParams.get("redirect") ? `?redirect=${encodeURIComponent(redirectTo)}` : ""}`}
                  className="font-medium text-primary underline-offset-4 hover:underline"
                >
                  Sign up
                </Link>
              </p>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>

      <Card className="bg-muted/40">
        <CardHeader>
          <CardTitle>Demo accounts</CardTitle>
          <CardDescription>
            Every demo account uses the password <code className="rounded bg-background px-1.5 py-0.5 font-mono text-foreground">{DEMO_PASSWORD}</code>.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2">
            {DEMO_ACCOUNTS.map((account) => (
              <li key={account.email} className="flex items-center justify-between gap-3 rounded-lg border bg-background p-3">
                <div className="min-w-0">
                  <p className="text-sm font-medium">{account.role}</p>
                  <p className="truncate text-sm text-muted-foreground">{account.email}</p>
                </div>
                <Button variant="outline" size="sm" onClick={() => fillDemo(account.email)} aria-label={`Use ${account.role} account ${account.email}`}>
                  Use
                </Button>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-xs text-muted-foreground">
            Also available: agent3@demo.com and user2@demo.com.
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
