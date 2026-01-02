"use client"

import * as React from "react"
import { DndContext, DragOverlay, useSensors, useSensor, PointerSensor, KeyboardSensor, useDroppable } from "@dnd-kit/core"
import { SortableContext, sortableKeyboardCoordinates, verticalListSortingStrategy } from "@dnd-kit/sortable"
import { useSortable } from "@dnd-kit/sortable"
import { CSS } from "@dnd-kit/utilities"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { updateTaskStatus } from "@/actions/tasks"
import { Button } from "@/components/ui/button"
import { MoreHorizontal, Trash } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { deleteTask } from "@/actions/tasks"

// Types
export type Task = {
    id: string
    title: string
    status: 'todo' | 'doing' | 'done'
    priority: number | null
}

export function KanbanBoard({ initialTasks }: { initialTasks: Task[] }) {
    const [tasks, setTasks] = React.useState<Task[]>(initialTasks)
    const [activeId, setActiveId] = React.useState<string | null>(null)

    const sensors = useSensors(
        useSensor(PointerSensor),
        useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
    )

    const handleDragStart = (event: any) => setActiveId(event.active.id)

    const handleDragEnd = async (event: any) => {
        const { active, over } = event
        
        if (over && active.id !== over.id) {
             const taskId = active.id;
             const overId = over.id;
             
             // Check if overId is a column or a task
             let newStatus = overId as Task['status'];
             
             // If we dropped over a task, find that task's status
             if (!['todo', 'doing', 'done'].includes(overId)) {
                const overTask = tasks.find(t => t.id === overId);
                if (overTask) {
                    newStatus = overTask.status;
                }
             }

             if (['todo', 'doing', 'done'].includes(newStatus)) {
                 // Update local state
                 setTasks(tasks.map(t => t.id === taskId ? { ...t, status: newStatus } : t));
                 // Update DB
                 await updateTaskStatus(taskId, newStatus);
             }
        }
        setActiveId(null)
    }

    return (
        <DndContext sensors={sensors} onDragStart={handleDragStart} onDragEnd={handleDragEnd}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 h-full">
                <KanbanColumn title="To Do" status="todo" tasks={tasks.filter(t => t.status === 'todo')} />
                <KanbanColumn title="In Progress" status="doing" tasks={tasks.filter(t => t.status === 'doing')} />
                <KanbanColumn title="Done" status="done" tasks={tasks.filter(t => t.status === 'done')} />
                <DragOverlay>
                    {activeId ? <TaskCard task={tasks.find(t => t.id === activeId)!} /> : null}
                </DragOverlay>
            </div>
        </DndContext>
    )
}

function KanbanColumn({ title, status, tasks }: { title: string, status: string, tasks: Task[] }) {
    const { setNodeRef } = useDroppable({ id: status });

    return (
        <div ref={setNodeRef} className="flex flex-col gap-4 rounded-lg border bg-muted/50 p-4 min-h-[500px]">
            <div className="flex items-center justify-between">
                <h3 className="font-semibold">{title}</h3>
                <span className="rounded-full bg-primary/10 px-2 py-0.5 text-xs text-primary">{tasks.length}</span>
            </div>
            <SortableContext items={tasks.map(t => t.id)} strategy={verticalListSortingStrategy}>
                <div className="flex flex-1 flex-col gap-2">
                    {tasks.map(task => (
                        <TaskCard key={task.id} task={task} />
                    ))}
                </div>
            </SortableContext>
        </div>
    )
}

function TaskCard({ task }: { task: Task }) {
    const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id: task.id })
    const style = { transform: CSS.Transform.toString(transform), transition }
    
    return (
        <Card ref={setNodeRef} style={style} {...attributes} {...listeners} className="cursor-grab hover:bg-accent group relative">
            <CardContent className="p-3 flex justify-between items-start">
                <span className="font-medium text-sm">{task.title}</span>
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-6 w-6 opacity-0 group-hover:opacity-100">
                            <MoreHorizontal className="h-4 w-4" />
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent>
                        <DropdownMenuItem className="text-destructive" onClick={() => deleteTask(task.id)}>
                            Delete
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </CardContent>
        </Card>
    )
}
