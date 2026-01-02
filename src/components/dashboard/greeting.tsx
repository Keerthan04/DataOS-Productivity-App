"use client"

import * as React from "react"
import { format } from "date-fns"

export function Greeting() {
  const [date, setDate] = React.useState<Date | null>(null)

  React.useEffect(() => {
    setDate(new Date())
  }, [])

  if (!date) return <div className="h-20" /> // Prevention of hydration mismatch

  return (
    <div className="flex flex-col space-y-2">
      <h1 className="text-3xl font-bold tracking-tight">Hello, Keerthan.</h1>
      <p className="text-muted-foreground">
        It&apos;s {format(date, "EEEE, MMMM do, yyyy")}. Ready for deep work?
      </p>
    </div>
  )
}
