"use client"

import * as React from "react"
import { differenceInDays, differenceInHours, differenceInMinutes } from "date-fns"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Timer } from "lucide-react"

export function Countdown() {
  const [timeLeft, setTimeLeft] = React.useState({ days: 0, hours: 0, minutes: 0 })

  React.useEffect(() => {
    const target = new Date("2026-01-12T09:00:00")
    
    const calculate = () => {
      const now = new Date()
      const days = differenceInDays(target, now)
      const hours = differenceInHours(target, now) % 24
      const minutes = differenceInMinutes(target, now) % 60
      setTimeLeft({ days, hours, minutes })
    }

    calculate()
    const timer = setInterval(calculate, 60000)
    return () => clearInterval(timer)
  }, [])

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">Rystad Energy Start</CardTitle>
        <Timer className="h-4 w-4 text-emerald-500" />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{timeLeft.days} Days</div>
        <p className="text-xs text-muted-foreground">
          {timeLeft.hours} hours until Jan 12, 2026
        </p>
      </CardContent>
    </Card>
  )
}
