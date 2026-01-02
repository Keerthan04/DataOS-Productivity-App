

import { NoteCard } from "@/components/notes/note-card"
import { AskAI } from "@/components/notes/ask-ai"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Plus, Search } from "lucide-react"
import Link from "next/link"
import { db } from "@/db"
import { notes } from "@/db/schema"
import { eq } from "drizzle-orm"
import { desc } from "drizzle-orm"

export const deleteNote = async (id: string) => {
    await db.delete(notes).where(eq(notes.id, id))
}

export default async function NotesPage() {
  const allNotes = await db.select().from(notes).orderBy(desc(notes.created_at))

  return (
    <div className="flex-1 space-y-4 p-8 pt-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold tracking-tight">Second Brain</h2>
        <Link href="/notes/new">
            <Button>
                <Plus className="mr-2 h-4 w-4" /> New Note
            </Button>
        </Link>
      </div>
      <div className="flex items-center space-x-2">
        <Input placeholder="Search notes..." className="h-9 w-[150px] lg:w-[250px]" />
        <Button variant="outline"  size="icon">
            <Search className="h-4 w-4" />
        </Button>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <div className="col-span-full mb-6">
            <AskAI />
        </div>
        {allNotes.map(note => (
            // @ts-ignore
            <NoteCard key={note.id} note={{...note, date: note.created_at.toLocaleDateString()}} />
        ))}
        {allNotes.length === 0 && (
            <div className="col-span-3 text-center text-muted-foreground p-8">
                No notes found. Create one to get started or run the seed script.
            </div>
        )}
      </div>
    </div>
  );
}
