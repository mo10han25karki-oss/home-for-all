import {
  AirVent,
  ArrowUpDown,
  Car,
  CircleCheck,
  Dumbbell,
  Fence,
  PawPrint,
  ShieldCheck,
  Sofa,
  Sun,
  Trees,
  Waves,
  Wifi,
  type LucideIcon,
} from "lucide-react"

/**
 * Explicit name → component map. Importing every lucide icon would bloat the
 * bundle, so unknown names fall back to a generic check icon.
 */
const AMENITY_ICONS: Record<string, LucideIcon> = {
  AirVent,
  ArrowUpDown,
  Car,
  Dumbbell,
  Fence,
  PawPrint,
  ShieldCheck,
  Sofa,
  Sun,
  Trees,
  Waves,
  Wifi,
}

export function AmenityIcon({ name, className }: { name: string; className?: string }) {
  const Icon = Object.hasOwn(AMENITY_ICONS, name) ? AMENITY_ICONS[name] : CircleCheck
  return <Icon className={className} aria-hidden="true" />
}
