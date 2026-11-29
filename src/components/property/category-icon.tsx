import { Building, Building2, House, LandPlot, Store, type LucideIcon } from "lucide-react"

import type { PropertyType } from "@/types"

export const CATEGORY_ICONS: Record<PropertyType, LucideIcon> = {
  house: House,
  apartment: Building2,
  condo: Building,
  land: LandPlot,
  commercial: Store,
}
