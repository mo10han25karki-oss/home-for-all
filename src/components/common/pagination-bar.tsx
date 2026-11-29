import { ChevronLeft, ChevronRight } from "lucide-react"
import { Link } from "react-router"

import { buttonVariants } from "@/components/ui/button"
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
} from "@/components/ui/pagination"
import { getPageItems } from "@/lib/pagination"
import { cn } from "@/lib/utils"

interface PaginationBarProps {
  page: number
  totalPages: number
  /** Builds the link for a page number */
  hrefFor: (page: number) => string
  className?: string
}

export function PaginationBar({ page, totalPages, hrefFor, className }: PaginationBarProps) {
  if (totalPages <= 1) return null
  const linkClass = (active: boolean) =>
    buttonVariants({ variant: active ? "outline" : "ghost", size: "icon" })
  const navClass = (disabled: boolean) =>
    cn(buttonVariants({ variant: "ghost" }), "gap-1 px-2.5", disabled && "pointer-events-none opacity-50")

  return (
    <Pagination className={className}>
      <PaginationContent>
        <PaginationItem>
          <Link
            to={hrefFor(page - 1)}
            aria-label="Go to previous page"
            aria-disabled={page <= 1}
            tabIndex={page <= 1 ? -1 : undefined}
            className={navClass(page <= 1)}
          >
            <ChevronLeft aria-hidden="true" />
            <span className="hidden sm:inline">Previous</span>
          </Link>
        </PaginationItem>
        {getPageItems(page, totalPages).map((item, index) =>
          item === "ellipsis" ? (
            <PaginationItem key={`ellipsis-${index}`}>
              <PaginationEllipsis />
            </PaginationItem>
          ) : (
            <PaginationItem key={item}>
              <Link
                to={hrefFor(item)}
                aria-label={`Page ${item}`}
                aria-current={item === page ? "page" : undefined}
                className={linkClass(item === page)}
              >
                {item}
              </Link>
            </PaginationItem>
          )
        )}
        <PaginationItem>
          <Link
            to={hrefFor(page + 1)}
            aria-label="Go to next page"
            aria-disabled={page >= totalPages}
            tabIndex={page >= totalPages ? -1 : undefined}
            className={navClass(page >= totalPages)}
          >
            <span className="hidden sm:inline">Next</span>
            <ChevronRight aria-hidden="true" />
          </Link>
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  )
}
