/** Only allow same-site relative paths as post-login redirects. */
export function safeRedirect(value: string | null, fallback = "/"): string {
  if (!value) return fallback
  if (!value.startsWith("/") || value.startsWith("//") || value.startsWith("/\\")) return fallback
  return value
}
