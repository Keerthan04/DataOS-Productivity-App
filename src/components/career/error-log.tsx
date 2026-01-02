"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { AlertTriangle, Plus, Trash } from "lucide-react"
import { createCareerLog, deleteCareerLog } from "@/actions/career"

interface ErrorLogProps {
    logs: any[]
}

export function ErrorLog({ logs }: ErrorLogProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <AlertTriangle className="h-5 w-5 text-red-500" />
          Technical Error Log
        </CardTitle>
        <CardDescription>
          Document bugs, errors, and the solutions you found.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <form action={createCareerLog} className="space-y-4 rounded-lg border p-4 bg-muted/50">
            <input type="hidden" name="type" value="error" />
            <div className="grid gap-2">
                <Label htmlFor="details">Error Description & Fix</Label>
                <Textarea id="details" name="details" placeholder="Describe the error and how you fixed it..." required />
            </div>
            <div className="grid gap-2">
                <Label htmlFor="impactScore">Severity (1-10)</Label>
                <Input id="impactScore" name="impactScore" type="number" min="1" max="10" placeholder="5" className="w-[100px]" />
            </div>
            <Button type="submit" size="sm" variant="destructive">
                <Plus className="mr-2 h-4 w-4" /> Log Error
            </Button>
        </form>

        <div className="space-y-4">
          {logs.map((log) => (
            <div key={log.id} className="flex items-start justify-between rounded-lg border p-3">
              <div className="space-y-1">
                <p className="text-sm font-medium leading-none">{log.details}</p>
                <p className="text-xs text-muted-foreground">{new Date(log.date).toLocaleDateString()}</p>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex items-center justify-center h-6 w-6 rounded-full bg-red-500/10 text-xs font-bold text-red-500">
                    {log.impactScore}
                </div>
                <Button variant="ghost" size="icon" className="h-6 w-6 text-destructive" onClick={() => deleteCareerLog(log.id)}>
                    <Trash className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ))}
          {logs.length === 0 && <p className="text-sm text-muted-foreground">No errors logged yet.</p>}
        </div>
      </CardContent>
    </Card>
  )
}
