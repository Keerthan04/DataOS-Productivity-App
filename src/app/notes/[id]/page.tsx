import { NoteEditor } from "@/components/notes/note-editor"
import { db } from "@/db"
import { notes } from "@/db/schema"
import { eq } from "drizzle-orm"

export default async function NotePage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const isNew = resolvedParams.id === "new"
  
  const mockData = isNew ? undefined : {
    title: "Python Pandas Cheatsheet",
    category: "Snippet Library",
    content: "# Pandas Basics\n\n```python\nimport pandas as pd\n\ndf = pd.read_csv('data.csv')\nprint(df.head())\n```"
  }
  const note = await db.select().from(notes).where(eq(notes.id, resolvedParams.id))
  const requiredData = {title: note[0].title!, category: note[0].category!, content: note[0].content!, description: note[0].description!}

  return (
    <div className="flex-1 p-8 pt-6">
      <NoteEditor initialData={requiredData || mockData} />
    </div>
  )
}
