import { useCallback } from "react"

import { formatPrice } from "@/lib/format"
import { useCurrencyStore } from "@/store/currency-store"
import type { ListingType } from "@/types"

/** Returns formatPrice bound to the currency picked in the header. */
export function usePriceFormatter() {
  const currency = useCurrencyStore((state) => state.currency)
  return useCallback(
    (price: number, listingType?: ListingType) => formatPrice(price, listingType, currency),
    [currency]
  )
}
