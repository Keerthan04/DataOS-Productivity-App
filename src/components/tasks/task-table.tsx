"use client"

import * as React from "react"
import { format } from "date-fns"
import { Calendar as CalendarIcon, Check, ChevronsUpDown } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
    Command,
    CommandEmpty,
    CommandGroup,
    CommandInput,
    CommandItem,
    CommandList,
  } from "@/components/ui/command"
import { updateTaskStatus } from "@/actions/tasks"
import { useRouter } from "next/navigation"

interface Task {
    id: string
    title: string
    status: "todo" | "doing" | "done"
    createdAt: Date | null
}

interface TaskTableProps {
    tasks: Task[]
    currentDate: Date
}

const statuses = [
  {
    value: "todo",
    label: "Todo",
  },
  {
    value: "doing",
    label: "Doing",
  },
  {
    value: "done",
    label: "Completed",
  },
]

export function TaskTable({ tasks, currentDate }: TaskTableProps) {
  const router = useRouter()
  const [date, setDate] = React.useState<Date | undefined>(currentDate)

  React.useEffect(() => {
    if (date && date.getTime() !== currentDate.getTime()) {
        router.push(`/tasks?date=${date.toISOString()}`)
    }
  }, [date, router, currentDate])

  const handleStatusChange = async (taskId: string, newStatus: string) => {
      // Optimistic update could happen here, but for now we'll just call the server action
      // and let the page revalidate.
      await updateTaskStatus(taskId, newStatus as "todo" | "doing" | "done")
  }

  return (
    <div className="space-y-4">
        <div className="flex items-center gap-2">
            <Popover>
                <PopoverTrigger asChild>
                    <Button
                        variant={"outline"}
                        className={cn(
                            "w-[240px] justify-start text-left font-normal",
                            !date && "text-muted-foreground"
                        )}
                    >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {date ? format(date, "PPP") : <span>Pick a date</span>}
                    </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                        mode="single"
                        selected={date}
                        onSelect={setDate}
                        autoFocus
                        className="rounded-lg border shadow-sm"
                        
                    />
                </PopoverContent>
            </Popover>
        </div>
        
        <div className="rounded-md border">
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead className="w-[100px]">Status</TableHead>
                        <TableHead>Title</TableHead>
                        <TableHead className="text-right">Created At</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {tasks.length === 0 ? (
                         <TableRow>
                            <TableCell colSpan={3} className="h-24 text-center">
                                No tasks found for this date.
                            </TableCell>
                        </TableRow>
                    ) : (
                        tasks.map((task) => (
                            <TableRow key={task.id}>
                                <TableCell>
                                     <Popover>
                                        <PopoverTrigger asChild>
                                            <Button
                                            variant="outline"
                                            role="combobox"
                                            className="w-[110px] justify-between"
                                            >
                                            {task.status ? statuses.find((status) => status.value === task.status)?.label : "Select status..."}
                                            {/* <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" /> */}
                                            </Button>
                                        </PopoverTrigger>
                                        <PopoverContent className="w-[200px] p-0">
                                            <Command>
                                            <CommandInput placeholder="Search status..." />
                                            <CommandList>
                                                <CommandEmpty>No status found.</CommandEmpty>
                                                <CommandGroup>
                                                {statuses.map((status) => (
                                                    <CommandItem
                                                    key={status.value}
                                                    value={status.value}
                                                    onSelect={(currentValue) => {
                                                        handleStatusChange(task.id, status.value)
                                                    }}
                                                    >
                                                    <Check
                                                        className={cn(
                                                        "mr-2 h-4 w-4",
                                                        task.status === status.value ? "opacity-100" : "opacity-0"
                                                        )}
                                                    />
                                                    {status.label}
                                                    </CommandItem>
                                                ))}
                                                </CommandGroup>
                                            </CommandList>
                                            </Command>
                                        </PopoverContent>
                                    </Popover>
                                </TableCell>
                                <TableCell className={`font-medium ${task.status === "todo" ? "text-gray-500" : task.status === "doing" ? "text-yellow-500" : "text-green-500"}`}>{task.title}</TableCell>
                                <TableCell className="text-right">{task.createdAt ? format(new Date(task.createdAt), "p") : "-"}</TableCell>
                            </TableRow>
                        ))
                    )}
                </TableBody>
            </Table>
        </div>
    </div>
  )
}
