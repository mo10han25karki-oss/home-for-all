import { Link } from "react-router"

import { usePriceFormatter } from "@/hooks/use-currency"
import { formatDate } from "@/lib/format"
import { PROPERTY_TYPE_LABELS } from "@/lib/labels"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import type { PropertyWithDetails } from "@/types"

import { PropertyActions } from "./property-actions"
import { PropertyImage } from "./property-image"
import { PropertyStatusBadge } from "./property-status-badge"

interface ListingsTableProps {
  properties: PropertyWithDetails[]
  /** Show the agent column (admin view) */
  showAgent?: boolean
  caption: string
}

export function ListingsTable({ properties, showAgent = false, caption }: ListingsTableProps) {
  const formatPrice = usePriceFormatter()
  return (
    <div className="overflow-hidden rounded-xl border">
      <Table>
        <caption className="sr-only">{caption}</caption>
        <TableHeader>
          <TableRow>
            <TableHead>Listing</TableHead>
            {showAgent && <TableHead className="hidden lg:table-cell">Agent</TableHead>}
            <TableHead className="hidden sm:table-cell">Price</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="hidden md:table-cell">Listed</TableHead>
            <TableHead className="w-12">
              <span className="sr-only">Actions</span>
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {properties.map((property) => (
            <TableRow key={property.id}>
              <TableCell className="max-w-0 min-w-48 whitespace-normal">
                <div className="flex items-center gap-3">
                  <PropertyImage
                    src={property.primaryImage?.url}
                    alt=""
                    className="hidden size-12 shrink-0 rounded-md sm:block"
                  />
                  <div className="min-w-0">
                    <Link
                      to={`/properties/${property.id}`}
                      className="line-clamp-1 font-medium hover:text-primary hover:underline"
                    >
                      {property.title}
                    </Link>
                    <p className="truncate text-xs text-muted-foreground">
                      {PROPERTY_TYPE_LABELS[property.propertyType]} · {property.city}
                      {property.isFeatured && " · Featured"}
                    </p>
                    <p className="text-xs font-medium sm:hidden">{formatPrice(property.price, property.listingType)}</p>
                  </div>
                </div>
              </TableCell>
              {showAgent && (
                <TableCell className="hidden text-sm lg:table-cell">{property.agent?.fullName ?? "—"}</TableCell>
              )}
              <TableCell className="hidden text-sm sm:table-cell">{formatPrice(property.price, property.listingType)}</TableCell>
              <TableCell>
                <PropertyStatusBadge status={property.status} />
              </TableCell>
              <TableCell className="hidden text-sm text-muted-foreground md:table-cell">{formatDate(property.createdAt)}</TableCell>
              <TableCell>
                <PropertyActions property={property} />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
