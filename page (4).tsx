import { Suspense } from "react"
import { Navigation } from "@/components/layout/navigation"
import { TrackComplaint } from "@/components/track/track-complaint"

export const metadata = {
  title: "Track Complaint | SafeRoute",
  description: "Track the status of your pothole complaint using your ticket ID",
}

export default function TrackPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main>
        <Suspense fallback={<div className="p-8 text-center text-muted-foreground">Loading...</div>}>
          <TrackComplaint />
        </Suspense>
      </main>
    </div>
  )
}
