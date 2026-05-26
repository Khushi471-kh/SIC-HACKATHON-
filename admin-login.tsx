"use client"

import { useState } from "react"
import { Upload, Video, Camera, Activity, Settings, Zap } from "lucide-react"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"

export function ControlSidebar() {
  const [sensitivity, setSensitivity] = useState([75])
  const [webcamMode, setWebcamMode] = useState(false)
  const [isDragging, setIsDragging] = useState(false)

  return (
    <aside className="w-72 flex flex-col gap-4 h-full">
      {/* Header */}
      <div className="glass rounded-xl p-4">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-lg bg-primary/20 flex items-center justify-center">
            <Zap className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h1 className="font-semibold text-foreground text-lg tracking-tight">SafeRoute</h1>
            <p className="text-xs text-muted-foreground">AI Pothole Detection</p>
          </div>
        </div>
      </div>

      {/* Controls Panel */}
      <div className="glass rounded-xl p-4 flex-1 flex flex-col gap-6">
        <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
          <Settings className="h-4 w-4" />
          <span>CONTROLS</span>
        </div>

        {/* Video Upload */}
        <div className="space-y-2">
          <Label className="text-sm text-foreground flex items-center gap-2">
            <Video className="h-4 w-4 text-primary" />
            Video Input
          </Label>
          <div
            onDragOver={(e) => {
              e.preventDefault()
              setIsDragging(true)
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={(e) => {
              e.preventDefault()
              setIsDragging(false)
            }}
            className={`relative border-2 border-dashed rounded-lg p-6 transition-all duration-200 cursor-pointer group ${
              isDragging
                ? "border-primary bg-primary/10"
                : "border-border hover:border-primary/50 hover:bg-secondary/50"
            }`}
          >
            <div className="flex flex-col items-center gap-2 text-center">
              <div className="h-10 w-10 rounded-full bg-secondary flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                <Upload className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
              </div>
              <p className="text-sm text-muted-foreground">
                <span className="text-primary font-medium">Upload video</span>
                <br />
                or drag and drop
              </p>
              <p className="text-xs text-muted-foreground">MP4, AVI, MOV up to 500MB</p>
            </div>
            <input
              type="file"
              accept="video/*"
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            />
          </div>
        </div>

        {/* Sensitivity Slider */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <Label className="text-sm text-foreground flex items-center gap-2">
              <Activity className="h-4 w-4 text-primary" />
              Sensitivity
            </Label>
            <span className="text-sm font-mono text-primary">{sensitivity[0]}%</span>
          </div>
          <Slider
            value={sensitivity}
            onValueChange={setSensitivity}
            max={100}
            min={10}
            step={5}
            className="w-full"
          />
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>Low</span>
            <span>High</span>
          </div>
        </div>

        {/* Live Webcam Toggle */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <Label
              htmlFor="webcam-mode"
              className="text-sm text-foreground flex items-center gap-2 cursor-pointer"
            >
              <Camera className="h-4 w-4 text-primary" />
              Live Webcam Mode
            </Label>
            <Switch
              id="webcam-mode"
              checked={webcamMode}
              onCheckedChange={setWebcamMode}
            />
          </div>
          {webcamMode && (
            <div className="text-xs text-primary bg-primary/10 rounded-lg px-3 py-2 flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-primary animate-pulse" />
              Webcam active - streaming
            </div>
          )}
        </div>
      </div>

      {/* System Status */}
      <div className="glass rounded-xl p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-success opacity-75" />
              <span className="relative inline-flex rounded-full h-3 w-3 bg-success" />
            </span>
            <span className="text-sm font-medium text-foreground">System Status</span>
          </div>
          <span className="text-xs font-medium text-success bg-success/10 px-2 py-1 rounded-full">
            Online
          </span>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
          <div className="flex justify-between text-muted-foreground">
            <span>CPU:</span>
            <span className="text-foreground font-mono">23%</span>
          </div>
          <div className="flex justify-between text-muted-foreground">
            <span>GPU:</span>
            <span className="text-foreground font-mono">67%</span>
          </div>
          <div className="flex justify-between text-muted-foreground">
            <span>RAM:</span>
            <span className="text-foreground font-mono">4.2GB</span>
          </div>
          <div className="flex justify-between text-muted-foreground">
            <span>FPS:</span>
            <span className="text-foreground font-mono">30</span>
          </div>
        </div>
      </div>
    </aside>
  )
}
