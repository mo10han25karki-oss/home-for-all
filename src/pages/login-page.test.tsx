import { screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"

import { Toaster } from "@/components/ui/sonner"
import { renderWithProviders } from "@/test/utils"

import LoginPage from "./login-page"

vi.mock("@/lib/mock-db", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/lib/mock-db")>()
  return { ...actual, delay: () => Promise.resolve() }
})

describe("LoginPage", () => {
  it("shows validation errors for an empty form", async () => {
    const user = userEvent.setup()
    renderWithProviders(<LoginPage />, { route: "/login" })
    await user.click(screen.getByRole("button", { name: /^log in$/i }))
    expect(await screen.findByText("Enter a valid email address")).toBeInTheDocument()
    expect(screen.getByText("Password is required")).toBeInTheDocument()
  })

  it("fills in a demo account and logs in", async () => {
    const user = userEvent.setup()
    renderWithProviders(<LoginPage />, { route: "/login" })
    await user.click(screen.getByRole("button", { name: /use agent account agent1@demo.com/i }))
    expect(screen.getByLabelText("Email")).toHaveValue("agent1@demo.com")
    await user.click(screen.getByRole("button", { name: /^log in$/i }))
    await waitFor(() => expect(localStorage.getItem("hfa-session")).toContain("agent-1"))
  })

  it("rejects a wrong password", async () => {
    const user = userEvent.setup()
    renderWithProviders(
      <>
        <LoginPage />
        <Toaster />
      </>,
      { route: "/login" }
    )
    await user.type(screen.getByLabelText("Email"), "agent1@demo.com")
    await user.type(screen.getByLabelText("Password"), "wrong-password")
    await user.click(screen.getByRole("button", { name: /^log in$/i }))
    expect(await screen.findByText("Incorrect email or password.")).toBeInTheDocument()
    expect(localStorage.getItem("hfa-session")).toBeNull()
  })
})
