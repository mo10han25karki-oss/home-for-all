/**
 * Currencies the visitor can view prices in. All prices are stored in Thai
 * baht (BASE_CURRENCY); other currencies are converted for display only.
 *
 * Rates are fixed approximations (units of the currency per 1 THB) — update
 * them here, or replace with a live rates API, before relying on them.
 */
export const BASE_CURRENCY = "THB"

export const CURRENCIES = [
  { code: "THB", name: "Thai baht", rate: 1 },
  { code: "USD", name: "US dollar", rate: 0.0308 },
  { code: "EUR", name: "Euro", rate: 0.0267 },
  { code: "GBP", name: "British pound", rate: 0.0233 },
  { code: "NPR", name: "Nepalese rupee", rate: 4.2 },
  { code: "INR", name: "Indian rupee", rate: 2.7 },
] as const

export type CurrencyCode = (typeof CURRENCIES)[number]["code"]

export const CURRENCY_CODES = CURRENCIES.map((currency) => currency.code) as CurrencyCode[]

export function isCurrencyCode(value: unknown): value is CurrencyCode {
  return typeof value === "string" && (CURRENCY_CODES as string[]).includes(value)
}

/** Converts an amount in THB to the given currency. */
export function convertFromBase(amountThb: number, currency: CurrencyCode): number {
  const rate = CURRENCIES.find((item) => item.code === currency)?.rate ?? 1
  return amountThb * rate
}
