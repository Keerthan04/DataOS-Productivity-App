"use server"

import { db } from "@/db"
import { tasks } from "@/db/schema"
import { revalidatePath } from "next/cache"
import { eq } from "drizzle-orm"

export async function updateTaskStatus(id: string, status: "todo" | "doing" | "done") {
  await db.update(tasks).set({ status }).where(eq(tasks.id, id))
  revalidatePath("/tasks")
}

export async function createTask(formData: FormData) {
  const title = formData.get("title") as string
  const dueDateStr = formData.get("dueDate") as string
  if (!title) return

  await db.insert(tasks).values({
    title,
    status: "todo",
    dueDate: dueDateStr ? new Date(dueDateStr) : null,
  })
  revalidatePath("/tasks")
}

export async function deleteTask(id: string) {
  await db.delete(tasks).where(eq(tasks.id, id))
  revalidatePath("/tasks")
}
