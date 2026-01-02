"use client"

import { PomodoroTimer } from "@/components/tasks/pomodoro-timer"
import { Button } from "@/components/ui/button"
import { CheckCircle, ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function FocusModePage() {
  return (
    <div className="flex h-screen w-full flex-col items-center justify-center bg-background">
      <div className="absolute top-4 left-4">
        <Link href="/tasks">
            <Button variant="ghost"><ArrowLeft className="mr-2 h-4 w-4" /> Exit Focus Mode</Button>
        </Link>
      </div>
      <div className="flex flex-col items-center gap-8 max-w-md w-full p-4 text-center">
        <div className="space-y-2">
            <h2 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Current Focus</h2>
            <h1 className="text-3xl font-bold">Build Dashboard UI</h1>
        </div>
        
        <div className="w-full scale-125">
             <PomodoroTimer />
        </div>

        <div className="flex gap-4 mt-8">
            <Button size="lg" className="w-full bg-emerald-600 hover:bg-emerald-700">
                <CheckCircle className="mr-2 h-5 w-5" /> Mark as Done
            </Button>
        </div>
      </div>
    </div>
  )
}
