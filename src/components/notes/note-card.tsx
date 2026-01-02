"use client"

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { deleteNote } from "@/actions/notes"


interface Note {
  id: string
  title: string
  category: string
  tags: string[]
  date: string
}

export function NoteCard({ note }: { note: Note }) {
  return (
    <Card className="flex flex-col">
      <CardHeader>
        <CardTitle>{note.title}</CardTitle>
        <CardDescription>{note.date}</CardDescription>
      </CardHeader>
      <CardContent className="flex-1">
        <Badge variant="secondary" className="mb-2 mr-2">{note.category}</Badge>
        <div className="flex flex-wrap gap-2">
            {note.tags.map(tag => <Badge key={tag} variant="outline" className="text-xs">{tag}</Badge>)}
        </div>
      </CardContent>
      <CardFooter className="flex gap-2">
        <Button variant="outline" className="w-full" onClick={() => deleteNote(note.id)}>Delete</Button>
        <Link href={`/notes/${note.id}`} className="w-full">
            <Button variant="outline" className="w-full">View</Button>
        </Link>
      </CardFooter>
    </Card>
  )
}
