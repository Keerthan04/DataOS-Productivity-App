"use client"

import { useState, useActionState } from "react"
import ReactMarkdown from "react-markdown"
import remarkGfm from "remark-gfm"
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter"
import { vscDarkPlus } from "react-syntax-highlighter/dist/esm/styles/prism"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Label } from "@/components/ui/label"
import { Sparkles } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { createNote } from "@/actions/notes"

interface NoteEditorProps {
  initialData?: {
    title: string
    content: string
    category: string
    description?: string
  }
}

export function NoteEditor({ initialData }: NoteEditorProps) {
  const [title, setTitle] = useState(initialData?.title || "")
  const [content, setContent] = useState(initialData?.content || "")
  const [category, setCategory] = useState(initialData?.category || "Snippet Library")
  const [state, formAction] = useActionState(createNote, { error: "" })
  const [question, setQuestion] = useState("")
  const [answer, setAnswer] = useState("")
  const [sources, setSources] = useState<string[]>([])
  const [isAsking, setIsAsking] = useState(false)

  const handleAskAI = async () => {
    if (!question.trim()) return;
    setIsAsking(true);
    setAnswer("");
    setSources([]);
    
    try {
        const response = await fetch("/api/ask-ai", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ question })
        });
        
        const data = await response.json();
        if (data.error) {
            setAnswer("Error: " + data.error);
        } else {
            setAnswer(data.answer);
            setSources(data.sources || []);
        }
    } catch (err) {
        setAnswer("Failed to get an answer. Please try again.");
    } finally {
        setIsAsking(false);
    }
  };

  return (
    <form action={formAction} className="flex h-[calc(100vh-8rem)] flex-col gap-4">
      <div className="flex items-center gap-4">
        <Input 
          name="title"
          className="text-lg font-bold" 
          placeholder="Note Title" 
          value={title} 
          onChange={e => setTitle(e.target.value)} 
        />
        <Select name="category" value={category} onValueChange={setCategory}>
            <SelectTrigger className="w-[200px]">
                <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent>
                <SelectItem value="Snippet Library">Snippet Library</SelectItem>
                <SelectItem value="Domain Knowledge">Domain Knowledge</SelectItem>
                <SelectItem value="Internal Tooling">Internal Tooling</SelectItem>
            </SelectContent>
        </Select>
         <Input 
          name="tags"
          className="w-[200px]" 
          placeholder="Tags (comma separated)" 
        />
        <Button type="submit">Save</Button>
      </div>

      {state.error && (
        <div className="text-red-500 text-sm">{state.error}</div>
      )}
      
      <Tabs defaultValue="content" className="flex-1 flex flex-col">
        <TabsList className="w-fit">
            <TabsTrigger value="content">Content</TabsTrigger>
            <TabsTrigger value="description">Description</TabsTrigger>
        </TabsList>
        
        <TabsContent value="content" className="flex-1 grid md:grid-cols-2 gap-4 h-full">
            <Textarea 
                name="content"
                className="h-full resize-none font-mono" 
                placeholder="Write markdown here..." 
                value={content}
                onChange={e => setContent(e.target.value)}
            />
            <div className="h-full overflow-auto rounded-md border p-4 bg-muted/30 prose dark:prose-invert max-w-none">
                {content ? (
                    <ReactMarkdown 
                        remarkPlugins={[remarkGfm]}
                        components={{
                            code({node, inline, className, children, ...props}: any) {
                                const match = /language-(\w+)/.exec(className || '')
                                return !inline && match ? (
                                    <SyntaxHighlighter
                                        style={vscDarkPlus}
                                        language={match[1]}
                                        PreTag="div"
                                        {...props}
                                    >
                                        {String(children).replace(/\n$/, '')}
                                    </SyntaxHighlighter>
                                ) : (
                                    <code className={className} {...props}>
                                        {children}
                                    </code>
                                )
                            }
                        }}
                    >
                        {content}
                    </ReactMarkdown>
                ) : (
                    <span className="text-muted-foreground">Preview will appear here...</span>
                )}
            </div>
        </TabsContent>
        
        <TabsContent value="description" className="flex-1 space-y-4">
            <div className="grid gap-2">
                <Label>Description (used for AI Search)</Label>
                <Textarea 
                    name="description"
                    placeholder="Describe what this note is about..."
                    className="h-[100px]"
                />
            </div>
            
            
        </TabsContent>
      </Tabs>
    </form>
  )
}
