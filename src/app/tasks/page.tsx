
import { TaskTable } from "@/components/tasks/task-table"
import { CreateTaskForm } from "@/components/tasks/create-task-form"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Plus } from "lucide-react"
import Link from "next/link"
import { db } from "@/db"
import { tasks } from "@/db/schema"
import { createTask } from "@/actions/tasks"
import { desc, and, gte, lte } from "drizzle-orm"
import { startOfDay, endOfDay } from "date-fns"

export default async function TasksPage(props: { searchParams: Promise<{ date?: string }> }) {
  const searchParams = await props.searchParams
  const dateStr = searchParams.date
  
  const currentDate = dateStr ? new Date(dateStr) : new Date()
  
  // Filter by date (createdAt). Note: This assumes we care about CREATION date.
  // Ideally we'd have a scheduled_for date, but per current schema/request we use what we have.
  const start = startOfDay(currentDate)
  const end = endOfDay(currentDate)

  // @ts-ignore
  const dailyTasks = await db.select().from(tasks).where(
    and(
        gte(tasks.createdAt, start),
        lte(tasks.createdAt, end)
    )
  ).orderBy(desc(tasks.createdAt));

  return (
    <div className="flex-1 space-y-4 p-8 pt-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold tracking-tight">Deep Work Tracker</h2>
        <div className="flex gap-2">
            <CreateTaskForm />
            <Link href="/tasks/focus">
                <Button variant="secondary">Focus Mode</Button>
            </Link>
        </div>
      </div>
      <div className="grid gap-4 md:grid-cols-4 h-[calc(100vh-12rem)]">
        <div className="md:col-span-4">
             {/* @ts-ignore */}
            <TaskTable tasks={dailyTasks} currentDate={currentDate} />
        </div>
      </div>
    </div>
  )
}
