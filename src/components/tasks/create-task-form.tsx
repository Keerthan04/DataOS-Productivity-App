"use client"

import * as React from "react"
import { Calendar as CalendarIcon, Plus } from "lucide-react"
import { format } from "date-fns"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { Input } from "@/components/ui/input"
import { createTask } from "@/actions/tasks"

export function CreateTaskForm() {
  const [date, setDate] = React.useState<Date | undefined>(new Date())
  const [isOpen, setIsOpen] = React.useState(false)

  const handleSubmit = async (formData: FormData) => {
      if (date) {
          formData.append("dueDate", date.toISOString())
      }
      await createTask(formData)
      setIsOpen(false)
  }

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger asChild>
        <Button>
            <Plus className="mr-2 h-4 w-4" /> New Task
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-80" align="end">
        <form action={handleSubmit} className="grid gap-4">
          <div className="space-y-2">
            <h4 className="font-medium leading-none">Create Task</h4>
            <p className="text-sm text-muted-foreground">
              Add a new task to your list.
            </p>
          </div>
          <div className="grid gap-2">
            <div className="grid grid-cols-3 items-center gap-4">
              <Input
                name="title"
                placeholder="Task title"
                className="col-span-3"
                autoFocus
              />
            </div>
            <div className="grid grid-cols-3 items-center gap-4">
                <Popover>
                    <PopoverTrigger asChild>
                    <Button
                        variant={"outline"}
                        className={cn(
                        "col-span-3 justify-start text-left font-normal",
                        !date && "text-muted-foreground"
                        )}
                    >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {date ? format(date, "PPP") : <span>Pick a due date</span>}
                    </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                        mode="single"
                        selected={date}
                        onSelect={setDate}
                        initialFocus
                    />
                    </PopoverContent>
                </Popover>
            </div>
            <Button type="submit">Add Task</Button>
          </div>
        </form>
      </PopoverContent>
    </Popover>
  )
}
