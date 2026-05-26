import { Navigation } from "@/components/layout/navigation"
import { AdminDashboard } from "@/components/admin/admin-dashboard"

export const metadata = {
  title: "Admin Dashboard | Fix My Road",
  description: "Manage and track pothole complaints across the city",
}

export default function AdminPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main>
        <AdminDashboard />
      </main>
    </div>
  )
}
