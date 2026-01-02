"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Calendar, Plus, Trash } from "lucide-react"
import { createCareerLog, deleteCareerLog } from "@/actions/career"

interface MeetingRecapProps {
    logs: any[]
}

export function MeetingRecap({ logs }: MeetingRecapProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Calendar className="h-5 w-5 text-blue-500" />
          Meeting Recaps
        </CardTitle>
        <CardDescription>
          Log key takeaways and action items from meetings.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <form action={createCareerLog} className="space-y-4 rounded-lg border p-4 bg-muted/50">
            <input type="hidden" name="type" value="meeting" />
            <div className="grid gap-2">
                <Label htmlFor="details">Meeting Notes</Label>
                <Textarea id="details" name="details" placeholder="Discussed Q4 goals..." required />
            </div>
            <Button type="submit" size="sm" variant="outline">
                <Plus className="mr-2 h-4 w-4" /> Log Meeting
            </Button>
        </form>

        <div className="space-y-4">
          {logs.map((log) => (
            <div key={log.id} className="flex items-start justify-between rounded-lg border p-3">
              <div className="space-y-1">
                <p className="text-sm font-medium leading-none">{log.details}</p>
                <p className="text-xs text-muted-foreground">{new Date(log.date).toLocaleDateString()}</p>
              </div>
              <Button variant="ghost" size="icon" className="h-6 w-6 text-destructive" onClick={() => deleteCareerLog(log.id)}>
                <Trash className="h-4 w-4" />
              </Button>
            </div>
          ))}
          {logs.length === 0 && <p className="text-sm text-muted-foreground">No meetings logged yet.</p>}
        </div>
      </CardContent>
    </Card>
  )
}
