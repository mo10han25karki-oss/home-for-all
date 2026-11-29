import { create } from "zustand"
import { createJSONStorage, persist } from "zustand/middleware"

import { BASE_CURRENCY, isCurrencyCode, type CurrencyCode } from "@/lib/currency"

interface CurrencyState {
  /** Currency prices are displayed in. Stored prices are always THB. */
  currency: CurrencyCode
  setCurrency: (currency: CurrencyCode) => void
}

/** Remembers the visitor's display currency in localStorage ("hfa-currency"). */
export const useCurrencyStore = create<CurrencyState>()(
  persist(
    (set) => ({
      currency: BASE_CURRENCY,
      setCurrency: (currency) => set({ currency }),
    }),
    {
      name: "hfa-currency",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ currency: state.currency }),
      // Ignore an unknown saved code (e.g. a currency that was removed).
      merge: (persisted, current) => {
        const saved = (persisted as Partial<CurrencyState> | undefined)?.currency
        return { ...current, currency: isCurrencyCode(saved) ? saved : current.currency }
      },
    }
  )
)
