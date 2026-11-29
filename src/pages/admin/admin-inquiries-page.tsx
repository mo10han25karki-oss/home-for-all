import { InquiriesView } from "@/components/common/inquiries-view"
import { PageHeader } from "@/components/common/page-header"
import { useAllInquiries } from "@/hooks/use-inquiries"

export default function AdminInquiriesPage() {
  const inquiries = useAllInquiries()
  return (
    <div className="space-y-6">
      <PageHeader title="All inquiries" description="Every message sent to agents on the platform." />
      <InquiriesView query={inquiries} emptyDescription="No one has contacted an agent yet." />
    </div>
  )
}
