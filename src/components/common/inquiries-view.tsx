import type { UseQueryResult } from "@tanstack/react-query"
import { ExternalLink, Mail, MessageSquare, Phone } from "lucide-react"
import { useState } from "react"
import { Link } from "react-router"

import { EmptyState } from "@/components/common/empty-state"
import { ErrorState } from "@/components/common/error-state"
import { InquiryStatusBadge } from "@/components/common/inquiry-status-badge"
import { TableSkeleton } from "@/components/common/loading-skeletons"
import { SimpleSelect } from "@/components/common/simple-select"
import { Button, buttonVariants } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useUpdateInquiryStatus } from "@/hooks/use-inquiries"
import { formatDate } from "@/lib/format"
import { INQUIRY_STATUS_LABELS, optionsFrom } from "@/lib/labels"
import { cn } from "@/lib/utils"
import type { InquiryWithProperty } from "@/services/inquiry.service"
import type { InquiryStatus } from "@/types"

type Filter = InquiryStatus | "all"
const STATUS_OPTIONS = optionsFrom(INQUIRY_STATUS_LABELS)
const NEXT_STATUS: Partial<Record<InquiryStatus, InquiryStatus>> = { new: "contacted", contacted: "closed" }

interface InquiriesViewProps {
  query: UseQueryResult<InquiryWithProperty[]>
  emptyDescription: string
}

/** Inquiry list with status filter, detail dialog and status changes. */
export function InquiriesView({ query, emptyDescription }: InquiriesViewProps) {
  const [filter, setFilter] = useState<Filter>("all")
  const [openId, setOpenId] = useState<string | null>(null)
  const updateStatus = useUpdateInquiryStatus()

  const all = query.data ?? []
  const counts: Record<Filter, number> = { all: all.length, new: 0, contacted: 0, closed: 0 }
  for (const inquiry of all) counts[inquiry.status] += 1
  const visible = filter === "all" ? all : all.filter((inquiry) => inquiry.status === filter)
  const open = all.find((inquiry) => inquiry.id === openId) ?? null

  function setStatus(id: string, status: InquiryStatus) {
    updateStatus.mutate({ id, status })
  }

  return (
    <div className="space-y-5">
      <Tabs value={filter} onValueChange={(value) => setFilter(value as Filter)}>
        <div className="-mx-1 overflow-x-auto px-1 pb-1">
          <TabsList aria-label="Filter by status">
            <TabsTrigger value="all">All ({counts.all})</TabsTrigger>
            {STATUS_OPTIONS.map((option) => (
              <TabsTrigger key={option.value} value={option.value}>
                {option.label} ({counts[option.value]})
              </TabsTrigger>
            ))}
          </TabsList>
        </div>
      </Tabs>

      {query.isPending ? (
        <TableSkeleton rows={4} />
      ) : query.isError ? (
        <ErrorState title="Couldn't load inquiries" error={query.error} onRetry={() => query.refetch()} />
      ) : visible.length === 0 ? (
        <EmptyState
          icon={MessageSquare}
          title={filter === "all" ? "No inquiries yet" : `No ${INQUIRY_STATUS_LABELS[filter].toLowerCase()} inquiries`}
          description={filter === "all" ? emptyDescription : "Try another status filter."}
        />
      ) : (
        <ul className="divide-y rounded-xl border">
          {visible.map((inquiry) => {
            const next = NEXT_STATUS[inquiry.status]
            return (
              <li key={inquiry.id} className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center">
                <div className="min-w-0 flex-1 space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className={cn("font-medium", inquiry.status === "new" && "font-semibold")}>{inquiry.name}</p>
                    <InquiryStatusBadge status={inquiry.status} />
                    <span className="text-xs text-muted-foreground">{formatDate(inquiry.createdAt)}</span>
                  </div>
                  <p className="truncate text-sm text-muted-foreground">
                    Re: {inquiry.property ? inquiry.property.title : "Deleted listing"}
                  </p>
                  <p className="line-clamp-1 text-sm">{inquiry.message}</p>
                </div>
                <div className="flex shrink-0 flex-wrap gap-2">
                  <Button variant="outline" size="sm" onClick={() => setOpenId(inquiry.id)}>
                    View message
                  </Button>
                  {next && (
                    <Button
                      size="sm"
                      variant="secondary"
                      disabled={updateStatus.isPending}
                      onClick={() => setStatus(inquiry.id, next)}
                    >
                      Mark {INQUIRY_STATUS_LABELS[next].toLowerCase()}
                    </Button>
                  )}
                </div>
              </li>
            )
          })}
        </ul>
      )}

      <Dialog open={!!open} onOpenChange={(isOpen) => !isOpen && setOpenId(null)}>
        {open && (
          <DialogContent className="sm:max-w-lg">
            <DialogHeader>
              <DialogTitle>Inquiry from {open.name}</DialogTitle>
              <DialogDescription>
                {formatDate(open.createdAt)} · {open.property ? open.property.title : "Deleted listing"}
              </DialogDescription>
            </DialogHeader>
            <p className="rounded-lg bg-muted p-3 text-sm whitespace-pre-line">{open.message}</p>
            <div className="grid gap-2 sm:grid-cols-2">
              <a href={`mailto:${open.email}`} className={cn(buttonVariants({ variant: "outline" }), "justify-start")}>
                <Mail aria-hidden="true" />
                <span className="truncate">{open.email}</span>
              </a>
              <a href={`tel:${open.phone.replace(/\s/g, "")}`} className={cn(buttonVariants({ variant: "outline" }), "justify-start")}>
                <Phone aria-hidden="true" />
                {open.phone}
              </a>
            </div>
            <div className="flex items-center gap-3">
              <label htmlFor="inquiry-status" className="text-sm font-medium">
                Status
              </label>
              <SimpleSelect
                id="inquiry-status"
                value={open.status}
                onValueChange={(value) => value && value !== open.status && setStatus(open.id, value as InquiryStatus)}
                options={STATUS_OPTIONS}
                disabled={updateStatus.isPending}
                className="w-40"
              />
            </div>
            <DialogFooter>
              {open.property && (
                <Link to={`/properties/${open.property.id}`} className={buttonVariants({ variant: "ghost" })}>
                  <ExternalLink aria-hidden="true" />
                  View listing
                </Link>
              )}
              <Button variant="outline" onClick={() => setOpenId(null)}>
                Close
              </Button>
            </DialogFooter>
          </DialogContent>
        )}
      </Dialog>
    </div>
  )
}
