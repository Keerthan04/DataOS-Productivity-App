"use server"

import { db } from "@/db"
import { careerLogs } from "@/db/schema"
import { revalidatePath } from "next/cache"
import { eq } from "drizzle-orm"

export async function createCareerLog(formData: FormData) {
  const type = formData.get("type") as "win" | "error" | "meeting"
  const details = formData.get("details") as string
  const impactScore = Number(formData.get("impactScore")) || 0

  if (!details) return

  await db.insert(careerLogs).values({
    type,
    details,
    impactScore
  })
  revalidatePath("/career")
}

export async function deleteCareerLog(id: string) {
  await db.delete(careerLogs).where(eq(careerLogs.id, id))
  revalidatePath("/career")
}
