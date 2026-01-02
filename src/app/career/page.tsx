

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { WinsLog } from "@/components/career/wins-log"
import { ErrorLog } from "@/components/career/error-log"
import { MeetingRecap } from "@/components/career/meeting-recap"
import { db } from "@/db"
import { careerLogs } from "@/db/schema"
import { desc, eq } from "drizzle-orm"

export default async function CareerPage() {
  const allLogs = await db.select().from(careerLogs).orderBy(desc(careerLogs.date))
  
  const wins = allLogs.filter(l => l.type === 'win')
  const errors = allLogs.filter(l => l.type === 'error')
  const meetings = allLogs.filter(l => l.type === 'meeting')

  return (
    <div className="flex-1 space-y-4 p-8 pt-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold tracking-tight">Career Growth Hub</h2>
      </div>
      <Tabs defaultValue="wins" className="space-y-4">
        <TabsList>
          <TabsTrigger value="wins">Wins Log</TabsTrigger>
          <TabsTrigger value="errors">Error Log</TabsTrigger>
          <TabsTrigger value="meetings">Meeting Recaps</TabsTrigger>
        </TabsList>
        <TabsContent value="wins" className="space-y-4">
          <WinsLog logs={wins} />
        </TabsContent>
        <TabsContent value="errors" className="space-y-4">
           {/* @ts-ignore */}
          <ErrorLog logs={errors} />
        </TabsContent>
        <TabsContent value="meetings" className="space-y-4">
           {/* @ts-ignore */}
          <MeetingRecap logs={meetings} />
        </TabsContent>
      </Tabs>
    </div>
  )
}
