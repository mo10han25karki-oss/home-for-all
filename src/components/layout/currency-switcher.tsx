import { ChevronDown } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { BASE_CURRENCY, CURRENCIES, isCurrencyCode } from "@/lib/currency"
import { useCurrencyStore } from "@/store/currency-store"

/** Header dropdown for choosing the display currency. */
export function CurrencySwitcher() {
  const currency = useCurrencyStore((state) => state.currency)
  const setCurrency = useCurrencyStore((state) => state.setCurrency)

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            variant="outline"
            size="sm"
            className="gap-1 px-2 font-mono text-xs"
            aria-label={`Display currency: ${currency}. Change currency`}
          />
        }
      >
        {currency}
        <ChevronDown className="size-3.5" aria-hidden="true" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56">
        <DropdownMenuGroup>
          <DropdownMenuLabel>Show prices in</DropdownMenuLabel>
          <DropdownMenuRadioGroup
            value={currency}
            onValueChange={(value) => {
              if (isCurrencyCode(value)) setCurrency(value)
            }}
          >
            {CURRENCIES.map((item) => (
              <DropdownMenuRadioItem key={item.code} value={item.code}>
                <span className="w-9 font-mono text-xs">{item.code}</span>
                {item.name}
              </DropdownMenuRadioItem>
            ))}
          </DropdownMenuRadioGroup>
        </DropdownMenuGroup>
        {currency !== BASE_CURRENCY && (
          <p className="px-2 py-1.5 text-xs text-muted-foreground">
            Approximate conversion. Listings are priced in Thai baht.
          </p>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
