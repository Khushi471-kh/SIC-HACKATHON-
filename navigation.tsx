"use client"

import { 
  AlertCircle, 
  TrendingUp, 
  Heart, 
  MapPin, 
  Clock,
  ChevronRight,
  Navigation
} from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"

const recentAlerts = [
  {
    id: 1,
    timestamp: "14:32:17",
    location: "40.7128°N, 74.0060°W",
    severity: "high",
    address: "Main St & 5th Ave"
  },
  {
    id: 2,
    timestamp: "14:28:45",
    location: "40.7135°N, 74.0055°W",
    severity: "medium",
    address: "Oak Boulevard"
  },
  {
    id: 3,
    timestamp: "14:25:12",
    location: "40.7142°N, 74.0048°W",
    severity: "high",
    address: "Pine Street"
  },
  {
    id: 4,
    timestamp: "14:21:33",
    location: "40.7118°N, 74.0072°W",
    severity: "low",
    address: "River Road"
  },
  {
    id: 5,
    timestamp: "14:18:09",
    location: "40.7155°N, 74.0065°W",
    severity: "medium",
    address: "Cedar Lane"
  },
  {
    id: 6,
    timestamp: "14:15:44",
    location: "40.7161°N, 74.0041°W",
    severity: "high",
    address: "Maple Avenue"
  },
]

export function IntelPanel() {
  return (
    <aside className="w-80 flex flex-col gap-4 h-full">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
          <TrendingUp className="h-4 w-4" />
          <span>LIVE INTEL</span>
        </div>
        <span className="text-xs text-muted-foreground font-mono">Updated 2s ago</span>
      </div>

      {/* Stat Cards */}
      <div className="grid gap-3">
        {/* Potholes Found */}
        <div className="glass rounded-xl p-4 group hover:border-primary/50 transition-colors">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs text-muted-foreground mb-1">Potholes Found</p>
              <p className="text-3xl font-bold text-foreground tracking-tight">12</p>
              <p className="text-xs text-primary mt-1 flex items-center gap-1">
                <TrendingUp className="h-3 w-3" />
                +3 this hour
              </p>
            </div>
            <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
              <AlertCircle className="h-6 w-6 text-primary" />
            </div>
          </div>
        </div>

        {/* High Severity */}
        <div className="glass rounded-xl p-4 group hover:border-danger/50 transition-colors">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs text-muted-foreground mb-1">High Severity</p>
              <p className="text-3xl font-bold text-danger tracking-tight">3</p>
              <p className="text-xs text-danger mt-1">Requires immediate action</p>
            </div>
            <div className="h-12 w-12 rounded-xl bg-danger/10 flex items-center justify-center group-hover:bg-danger/20 transition-colors">
              <AlertCircle className="h-6 w-6 text-danger" />
            </div>
          </div>
        </div>

        {/* Road Health */}
        <div className="glass rounded-xl p-4 group hover:border-success/50 transition-colors">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs text-muted-foreground mb-1">Road Health</p>
              <p className="text-3xl font-bold text-success tracking-tight">85%</p>
              <div className="mt-2 h-1.5 w-32 bg-secondary rounded-full overflow-hidden">
                <div className="h-full w-[85%] bg-success rounded-full" />
              </div>
            </div>
            <div className="h-12 w-12 rounded-xl bg-success/10 flex items-center justify-center group-hover:bg-success/20 transition-colors">
              <Heart className="h-6 w-6 text-success" />
            </div>
          </div>
        </div>
      </div>

      {/* Recent Alerts */}
      <div className="glass rounded-xl flex-1 flex flex-col overflow-hidden">
        <div className="p-4 border-b border-border flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm font-medium text-foreground">Recent Alerts</span>
          </div>
          <Badge variant="secondary" className="text-xs">
            {recentAlerts.length} new
          </Badge>
        </div>
        <ScrollArea className="flex-1 p-2">
          <div className="space-y-2">
            {recentAlerts.map((alert) => (
              <div
                key={alert.id}
                className="p-3 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors cursor-pointer group"
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono text-muted-foreground">{alert.timestamp}</span>
                    {alert.severity === "high" && (
                      <Badge variant="destructive" className="text-[10px] px-1.5 py-0">
                        HIGH DANGER
                      </Badge>
                    )}
                    {alert.severity === "medium" && (
                      <Badge variant="outline" className="text-[10px] px-1.5 py-0 text-warning border-warning">
                        MEDIUM
                      </Badge>
                    )}
                    {alert.severity === "low" && (
                      <Badge variant="outline" className="text-[10px] px-1.5 py-0 text-success border-success">
                        LOW
                      </Badge>
                    )}
                  </div>
                  <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:text-foreground transition-colors" />
                </div>
                <p className="text-sm text-foreground mb-1">{alert.address}</p>
                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  <MapPin className="h-3 w-3" />
                  <span className="font-mono">{alert.location}</span>
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
      </div>

      {/* GPS Map Placeholder */}
      <div className="glass rounded-xl overflow-hidden">
        <div className="p-3 border-b border-border flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Navigation className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium text-foreground">GPS View</span>
          </div>
          <span className="text-xs text-muted-foreground">Sector A7</span>
        </div>
        <div className="aspect-square relative bg-secondary/30">
          {/* Map grid */}
          <div className="absolute inset-0 opacity-30">
            <svg className="w-full h-full" viewBox="0 0 200 200">
              <defs>
                <pattern id="mapGrid" width="20" height="20" patternUnits="userSpaceOnUse">
                  <path d="M 20 0 L 0 0 0 20" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-border" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#mapGrid)" />
            </svg>
          </div>
          
          {/* Map elements */}
          <div className="absolute inset-0 flex items-center justify-center">
            {/* Roads */}
            <div className="absolute w-3/4 h-0.5 bg-muted-foreground/30" />
            <div className="absolute w-0.5 h-3/4 bg-muted-foreground/30" />
            <div className="absolute w-1/2 h-0.5 bg-muted-foreground/30 rotate-45 translate-x-8 translate-y-8" />
            
            {/* Current position */}
            <div className="relative">
              <div className="absolute -inset-4 bg-primary/20 rounded-full animate-ping" />
              <div className="h-4 w-4 rounded-full bg-primary border-2 border-background shadow-lg shadow-primary/50" />
            </div>
            
            {/* Pothole markers */}
            <div className="absolute top-1/4 left-1/3">
              <div className="h-2.5 w-2.5 rounded-full bg-danger border border-background" />
            </div>
            <div className="absolute top-1/2 right-1/4">
              <div className="h-2.5 w-2.5 rounded-full bg-danger border border-background" />
            </div>
            <div className="absolute bottom-1/3 left-1/2">
              <div className="h-2 w-2 rounded-full bg-warning border border-background" />
            </div>
          </div>

          {/* Coordinates overlay */}
          <div className="absolute bottom-2 left-2 right-2 bg-background/80 backdrop-blur-sm rounded px-2 py-1">
            <p className="text-[10px] font-mono text-muted-foreground text-center">
              40.7128°N, 74.0060°W
            </p>
          </div>
        </div>
      </div>
    </aside>
  )
}
