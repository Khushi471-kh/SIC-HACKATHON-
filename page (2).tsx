import { Navigation } from "@/components/layout/navigation"
import { ReportForm } from "@/components/report/report-form"

export const metadata = {
  title: "Report a Pothole | SafeRoute",
  description: "Submit a pothole report with photo and location for AI validation",
}

export default function ReportPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main>
        <ReportForm />
      </main>
    </div>
  )
}
