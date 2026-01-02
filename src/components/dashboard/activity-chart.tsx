"use client"

import * as React from "react"
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from "recharts"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const data = [
  { name: "Mon", tasks: 4, notes: 2 },
  { name: "Tue", tasks: 7, notes: 5 },
  { name: "Wed", tasks: 5, notes: 3 },
  { name: "Thu", tasks: 8, notes: 4 },
  { name: "Fri", tasks: 6, notes: 6 },
  { name: "Sat", tasks: 3, notes: 1 },
  { name: "Sun", tasks: 2, notes: 0 },
]

export function WeeklyActivityChart() {
  return (
    <Card className="col-span-4">
      <CardHeader>
        <CardTitle>Weekly Activity</CardTitle>
      </CardHeader>
      <CardContent className="pl-2">
        <ResponsiveContainer width="100%" height={350}>
          <BarChart data={data}>
            <XAxis
              dataKey="name"
              stroke="#888888"
              fontSize={12}
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              stroke="#888888"
              fontSize={12}
              tickLine={false}
              axisLine={false}
              tickFormatter={(value) => `${value}`}
            />
            <Tooltip 
                cursor={{fill: 'transparent'}}
                contentStyle={{ borderRadius: '8px', border: 'none', background: '#333', color: '#fff'}}
            />
            <Bar dataKey="tasks" fill="#10b981" radius={[4, 4, 0, 0]} name="Tasks" />
            <Bar dataKey="notes" fill="#3b82f6" radius={[4, 4, 0, 0]} name="Notes" />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
