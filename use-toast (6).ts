"use client"

import React from "react"

import { useState } from "react"
import { useSearchParams } from "next/navigation"
import {
  Search,
  Clock,
  MapPin,
  AlertTriangle,
  CheckCircle2,
  Wrench,
  XCircle,
  Loader2,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

type ComplaintStatus = "Submitted" | "Under Review" | "In Progress" | "Resolved" | "Rejected"

interface ComplaintDetails {
  ticketId: string
  status: ComplaintStatus
  createdAt: string
  updatedAt: string
  latitude: number
  longitude: number
  priority: "Low" | "Medium" | "High" | "Critical"
  confidence: number
  description?: string
  timeline: Array<{
    status: string
    timestamp: string
    note?: string
  }>
}

const statusConfig: Record<ComplaintStatus, { icon: React.ElementType; color: string; bgColor: string }> = {
  Submitted: { icon: Clock, color: "text-blue-400", bgColor: "bg-blue-500/20" },
  "Under Review": { icon: Search, color: "text-amber-400", bgColor: "bg-amber-500/20" },
  "In Progress": { icon: Wrench, color: "text-purple-400", bgColor: "bg-purple-500/20" },
  Resolved: { icon: CheckCircle2, color: "text-green-400", bgColor: "bg-green-500/20" },
  Rejected: { icon: XCircle, color: "text-red-400", bgColor: "bg-red-500/20" },
}

const priorityColors: Record<string, string> = {
  Low: "bg-slate-500",
  Medium: "bg-blue-500",
  High: "bg-amber-500",
  Critical: "bg-red-500",
}

export function TrackComplaint() {
  const searchParams = useSearchParams()
  const initialTicket = searchParams.get("ticket") || ""

  const [ticketId, setTicketId] = useState(initialTicket)
  const [isLoading, setIsLoading] = useState(false)
  const [complaint, setComplaint] = useState<ComplaintDetails | null>(null)
  const [error, setError] = useState<string | null>(null)

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!ticketId.trim()) return

    setIsLoading(true)
    setError(null)
    setComplaint(null)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500))

    // Mock data - in production this would come from the API
    if (ticketId.toUpperCase().startsWith("SR-")) {
      const statuses: ComplaintStatus[] = ["Submitted", "Under Review", "In Progress", "Resolved"]
      const randomStatus = statuses[Math.floor(Math.random() * statuses.length)]
      const priorities: Array<"Low" | "Medium" | "High" | "Critical"> = ["Low", "Medium", "High", "Critical"]

      setComplaint({
        ticketId: ticketId.toUpperCase(),
        status: randomStatus,
        createdAt: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000).toISOString(),
        updatedAt: new Date(Date.now() - Math.random() * 2 * 24 * 60 * 60 * 1000).toISOString(),
        latitude: 40.7128 + (Math.random() - 0.5) * 0.1,
        longitude: -74.006 + (Math.random() - 0.5) * 0.1,
        priority: priorities[Math.floor(Math.random() * priorities.length)],
        confidence: 0.85 + Math.random() * 0.14,
        description: "Large pothole near intersection, approximately 30cm diameter.",
        timeline: [
          { status: "Submitted", timestamp: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString() },
          { status: "Under Review", timestamp: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(), note: "Assigned to District 4 team" },
          ...(randomStatus === "In Progress" || randomStatus === "Resolved"
            ? [{ status: "In Progress", timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(), note: "Repair crew dispatched" }]
            : []),
          ...(randomStatus === "Resolved"
            ? [{ status: "Resolved", timestamp: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(), note: "Pothole repaired and verified" }]
            : []),
        ],
      })
    } else {
      setError("No complaint found with this ticket ID. Please check and try again.")
    }

    setIsLoading(false)
  }

  const formatDate = (iso: string) => {
    return new Date(iso).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-8 text-center">
        <h1 className="mb-2 text-3xl font-bold text-foreground">Track Your Complaint</h1>
        <p className="text-muted-foreground">
          Enter your ticket ID to check the status of your pothole report.
        </p>
      </div>

      {/* Search Form */}
      <Card className="mb-8">
        <CardContent className="pt-6">
          <form onSubmit={handleSearch} className="flex gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Enter Ticket ID (e.g., SR-ABC123)"
                value={ticketId}
                onChange={(e) => setTicketId(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button type="submit" disabled={isLoading || !ticketId.trim()}>
              {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Search"}
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Error State */}
      {error && (
        <Card className="border-destructive/50 bg-destructive/10">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <AlertTriangle className="h-5 w-5 text-destructive" />
              <p className="text-foreground">{error}</p>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Complaint Details */}
      {complaint && (
        <div className="space-y-6">
          {/* Status Header */}
          <Card>
            <CardContent className="pt-6">
              <div className="flex flex-col items-center text-center sm:flex-row sm:text-left">
                <div
                  className={`mb-4 flex h-16 w-16 items-center justify-center rounded-full sm:mb-0 sm:mr-6 ${statusConfig[complaint.status].bgColor}`}
                >
                  {(() => {
                    const StatusIcon = statusConfig[complaint.status].icon
                    return <StatusIcon className={`h-8 w-8 ${statusConfig[complaint.status].color}`} />
                  })()}
                </div>
                <div className="flex-1">
                  <div className="mb-2 flex flex-col items-center gap-2 sm:flex-row sm:items-start">
                    <h2 className="text-xl font-bold text-foreground">
                      Status: <span className={statusConfig[complaint.status].color}>{complaint.status}</span>
                    </h2>
                    <Badge className={priorityColors[complaint.priority]}>{complaint.priority} Priority</Badge>
                  </div>
                  <p className="font-mono text-sm text-muted-foreground">Ticket: {complaint.ticketId}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Details Grid */}
          <div className="grid gap-4 sm:grid-cols-2">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Location</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-primary" />
                  <span className="font-mono text-sm text-foreground">
                    {complaint.latitude.toFixed(4)}, {complaint.longitude.toFixed(4)}
                  </span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">AI Confidence</CardTitle>
              </CardHeader>
              <CardContent>
                <span className="text-2xl font-bold text-primary">
                  {(complaint.confidence * 100).toFixed(1)}%
                </span>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Submitted</CardTitle>
              </CardHeader>
              <CardContent>
                <span className="text-sm text-foreground">{formatDate(complaint.createdAt)}</span>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Last Updated</CardTitle>
              </CardHeader>
              <CardContent>
                <span className="text-sm text-foreground">{formatDate(complaint.updatedAt)}</span>
              </CardContent>
            </Card>
          </div>

          {/* Description */}
          {complaint.description && (
            <Card>
              <CardHeader>
                <CardTitle className="text-sm font-medium text-muted-foreground">Description</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-foreground">{complaint.description}</p>
              </CardContent>
            </Card>
          )}

          {/* Timeline */}
          <Card>
            <CardHeader>
              <CardTitle>Activity Timeline</CardTitle>
              <CardDescription>Track the progress of your complaint</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="relative">
                <div className="absolute left-[11px] top-0 h-full w-0.5 bg-border" />
                <div className="space-y-6">
                  {complaint.timeline.map((event, index) => {
                    const config = statusConfig[event.status as ComplaintStatus]
                    const Icon = config?.icon || Clock
                    return (
                      <div key={index} className="relative flex gap-4">
                        <div
                          className={`z-10 flex h-6 w-6 items-center justify-center rounded-full ${config?.bgColor || "bg-secondary"}`}
                        >
                          <Icon className={`h-3 w-3 ${config?.color || "text-muted-foreground"}`} />
                        </div>
                        <div className="flex-1 pb-2">
                          <p className="font-medium text-foreground">{event.status}</p>
                          <p className="text-sm text-muted-foreground">{formatDate(event.timestamp)}</p>
                          {event.note && (
                            <p className="mt-1 text-sm text-muted-foreground">{event.note}</p>
                          )}
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Empty State */}
      {!complaint && !error && !isLoading && (
        <Card className="border-dashed">
          <CardContent className="py-12 text-center">
            <Search className="mx-auto mb-4 h-12 w-12 text-muted-foreground" />
            <h3 className="mb-2 text-lg font-semibold text-foreground">No Ticket Selected</h3>
            <p className="text-muted-foreground">
              Enter your ticket ID above to view your complaint status.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
