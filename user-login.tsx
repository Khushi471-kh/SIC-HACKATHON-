"use client"

import { useState } from "react"
import { 
  Play, 
  Pause, 
  SkipBack, 
  SkipForward, 
  Volume2, 
  Maximize2, 
  AlertTriangle,
  Scan,
  Target
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"

export function VideoFeed() {
  const [isPlaying, setIsPlaying] = useState(true)
  const [progress, setProgress] = useState([34])
  const [volume, setVolume] = useState([80])

  return (
    <div className="flex-1 flex flex-col gap-4">
      {/* Feed Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
            <Scan className="h-4 w-4" />
            <span>MAIN FEED</span>
          </div>
          <span className="h-2 w-2 rounded-full bg-danger animate-pulse" />
          <span className="text-xs text-danger font-medium">LIVE</span>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className="text-xs gap-1.5 bg-transparent">
            <Target className="h-3.5 w-3.5" />
            Auto-Track
          </Button>
          <Button variant="outline" size="sm" className="text-xs gap-1.5 bg-transparent">
            <Maximize2 className="h-3.5 w-3.5" />
          </Button>
        </div>
      </div>

      {/* Video Player */}
      <div className="relative flex-1 glass rounded-xl overflow-hidden min-h-[400px]">
        {/* Simulated Road Image Background */}
        <div className="absolute inset-0 bg-gradient-to-b from-secondary/50 to-background">
          <div className="absolute inset-0 flex items-center justify-center">
            {/* Simulated road perspective */}
            <svg viewBox="0 0 800 500" className="w-full h-full opacity-30">
              <defs>
                <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-border" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid)" />
              {/* Road lines */}
              <line x1="200" y1="500" x2="350" y2="200" stroke="currentColor" strokeWidth="2" className="text-muted-foreground/30" strokeDasharray="20,20" />
              <line x1="600" y1="500" x2="450" y2="200" stroke="currentColor" strokeWidth="2" className="text-muted-foreground/30" strokeDasharray="20,20" />
              <line x1="400" y1="500" x2="400" y2="200" stroke="currentColor" strokeWidth="3" className="text-warning/30" strokeDasharray="30,20" />
            </svg>
          </div>
        </div>

        {/* AI Detection Overlay */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          {/* Scanning lines effect */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent animate-pulse" />
          </div>

          {/* Detection Bounding Box */}
          <div className="relative">
            {/* Outer glow */}
            <div className="absolute -inset-4 bg-danger/20 rounded-xl blur-xl animate-pulse" />
            
            {/* Bounding box */}
            <div className="relative border-2 border-danger rounded-lg p-1 animate-pulse">
              {/* Corner brackets */}
              <div className="absolute -top-1 -left-1 w-4 h-4 border-t-2 border-l-2 border-danger" />
              <div className="absolute -top-1 -right-1 w-4 h-4 border-t-2 border-r-2 border-danger" />
              <div className="absolute -bottom-1 -left-1 w-4 h-4 border-b-2 border-l-2 border-danger" />
              <div className="absolute -bottom-1 -right-1 w-4 h-4 border-b-2 border-r-2 border-danger" />
              
              {/* Pothole visual representation */}
              <div className="w-48 h-32 bg-secondary/50 rounded flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-4 bg-gradient-to-br from-muted to-background rounded-full blur-sm" />
                <div className="absolute inset-6 bg-gradient-to-br from-background to-muted rounded-full" />
                {/* Crosshair */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-full h-px bg-danger/50" />
                  <div className="absolute w-px h-full bg-danger/50" />
                  <div className="absolute w-3 h-3 border border-danger rounded-full" />
                </div>
              </div>
            </div>

            {/* Detection Label */}
            <div className="absolute -top-10 left-1/2 -translate-x-1/2 whitespace-nowrap">
              <div className="flex items-center gap-2 bg-danger text-destructive-foreground px-3 py-1.5 rounded-lg shadow-lg shadow-danger/25">
                <AlertTriangle className="h-4 w-4" />
                <span className="font-semibold text-sm">POTHOLE DETECTED</span>
                <span className="font-mono text-xs bg-destructive-foreground/20 px-1.5 py-0.5 rounded">98%</span>
              </div>
            </div>

            {/* Coordinate info */}
            <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap">
              <div className="text-xs font-mono text-muted-foreground bg-background/80 px-2 py-1 rounded">
                x: 342 y: 256 | 48×32cm
              </div>
            </div>
          </div>
        </div>

        {/* Timestamp overlay */}
        <div className="absolute top-4 left-4 flex items-center gap-4">
          <div className="bg-background/80 backdrop-blur-sm px-3 py-1.5 rounded-lg text-xs font-mono text-foreground">
            2026-01-22 14:32:17
          </div>
          <div className="bg-background/80 backdrop-blur-sm px-3 py-1.5 rounded-lg text-xs font-mono text-foreground">
            Frame: 2,847
          </div>
        </div>

        {/* AI Processing indicator */}
        <div className="absolute top-4 right-4 flex items-center gap-2 bg-primary/10 backdrop-blur-sm px-3 py-1.5 rounded-lg">
          <div className="h-2 w-2 rounded-full bg-primary animate-pulse" />
          <span className="text-xs font-medium text-primary">AI Processing</span>
        </div>
      </div>

      {/* Playback Controls */}
      <div className="glass rounded-xl p-4">
        {/* Progress bar */}
        <div className="mb-4 space-y-2">
          <Slider
            value={progress}
            onValueChange={setProgress}
            max={100}
            step={0.1}
            className="w-full"
          />
          <div className="flex justify-between text-xs text-muted-foreground font-mono">
            <span>01:23:47</span>
            <span>04:12:30</span>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" className="h-8 w-8">
              <SkipBack className="h-4 w-4" />
            </Button>
            <Button
              variant="default"
              size="icon"
              className="h-10 w-10"
              onClick={() => setIsPlaying(!isPlaying)}
            >
              {isPlaying ? (
                <Pause className="h-5 w-5" />
              ) : (
                <Play className="h-5 w-5 ml-0.5" />
              )}
            </Button>
            <Button variant="ghost" size="icon" className="h-8 w-8">
              <SkipForward className="h-4 w-4" />
            </Button>
            <span className="text-xs text-muted-foreground ml-2">1.0x</span>
          </div>

          <div className="flex items-center gap-2 w-32">
            <Volume2 className="h-4 w-4 text-muted-foreground" />
            <Slider
              value={volume}
              onValueChange={setVolume}
              max={100}
              className="w-full"
            />
          </div>
        </div>
      </div>
    </div>
  )
}
