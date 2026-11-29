import { BASE_CURRENCY, convertFromBase, type CurrencyCode } from "@/lib/currency"
import type { ListingType } from "@/types"

export const LOCALE = "en-US"

const priceFormatters = new Map<CurrencyCode, Intl.NumberFormat>()

function getPriceFormatter(currency: CurrencyCode): Intl.NumberFormat {
  let formatter = priceFormatters.get(currency)
  if (!formatter) {
    formatter = new Intl.NumberFormat(LOCALE, {
      style: "currency",
      currency,
      currencyDisplay: "narrowSymbol", // ฿, $, €, £, Rs, ₹
      maximumFractionDigits: 0,
    })
    priceFormatters.set(currency, formatter)
  }
  return formatter
}

const numberFormatter = new Intl.NumberFormat(LOCALE, { maximumFractionDigits: 0 })

const dateFormatter = new Intl.DateTimeFormat(LOCALE, {
  year: "numeric",
  month: "short",
  day: "numeric",
})

/**
 * Formats a stored price (THB) in the given display currency.
 * In components, prefer usePriceFormatter() so the price follows the
 * currency switcher in the header.
 */
export function formatPrice(
  price: number,
  listingType?: ListingType,
  currency: CurrencyCode = BASE_CURRENCY
): string {
  const formatted = getPriceFormatter(currency).format(convertFromBase(price, currency))
  return listingType === "rent" ? `${formatted}/month` : formatted
}

export function formatNumber(value: number): string {
  return numberFormatter.format(value)
}

export function formatArea(areaSqm: number): string {
  return `${numberFormatter.format(areaSqm)} m²`
}

export function formatDate(iso: string): string {
  return dateFormatter.format(new Date(iso))
}

/** "Ramesh Adhikari" → "RA" */
export function initials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("")
}
