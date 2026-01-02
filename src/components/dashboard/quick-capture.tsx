"use client"

import * as React from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Zap } from "lucide-react"
import { createNote } from "@/actions/notes"

export function QuickCapture() {
  const handleSubmit = async (formData: FormData) => {
    await createNote(null, formData)
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">Quick Capture</CardTitle>
        <Zap className="h-4 w-4 text-yellow-500" />
      </CardHeader>
      <CardContent>
        <form action={handleSubmit} className="flex gap-2">
          <input type="hidden" name="title" value="Quick Note" /> 
           {/* Simple quick note default title, or we could handle it in action if missing */}
          <Input name="content" placeholder="Capture a thought..." required />
          <Button size="sm" type="submit">Save</Button>
        </form>
      </CardContent>
    </Card>
  )
}
