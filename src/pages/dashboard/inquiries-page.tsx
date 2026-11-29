import { InquiriesView } from "@/components/common/inquiries-view"
import { PageHeader } from "@/components/common/page-header"
import { useAgentInquiries } from "@/hooks/use-inquiries"

export default function InquiriesPage() {
  const inquiries = useAgentInquiries()
  return (
    <div className="space-y-6">
      <PageHeader title="Inquiries" description="Messages from buyers and tenants about your listings." />
      <InquiriesView
        query={inquiries}
        emptyDescription="When someone contacts you about one of your listings, it will show up here."
      />
    </div>
  )
}
