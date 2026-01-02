"use server"

import { db } from "@/db"
import { notes } from "@/db/schema"
import { generateEmbedding } from "@/lib/ai"
import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"
import { eq } from "drizzle-orm"


export async function createNote(prevState: any, formData: FormData) {
  const title = formData.get("title") as string
  const content = formData.get("content") as string
  const category = formData.get("category") as string
  const description = formData.get("description") as string

  const tagsString = (formData.get("tags") as string) || "";
  const tags = tagsString.split(",").map(t => t.trim()).filter(Boolean)

  if (!title) return { error: "Title is required" }

  // Generate embedding
  let embedding = null;
  try {
    if (description || content) {
        embedding = await generateEmbedding(`${title}: ${description || ''} \n ${content || ''}`)
    }
  } catch (error) {
    console.error("Embedding generation failed:", error)
  }

  await db.insert(notes).values({
    title,
    content,
    category,
    description,
    tags,
    embedding
  })

  revalidatePath("/notes")
  redirect("/notes")
}

export async function deleteNote(id: string) {
  await db.delete(notes).where(eq(notes.id, id))
  revalidatePath("/notes")
}
