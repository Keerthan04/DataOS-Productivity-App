import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Newspaper } from "lucide-react"
import Link from "next/link"

/*
  Note: This is a Server Component. 
  It fetches data on the server, keeping the API key secure.
*/

interface Article {
  source: { id: string | null; name: string }
  author: string | null
  title: string
  description: string | null
  url: string
  urlToImage: string | null
  publishedAt: string
  content: string | null
}

async function getNews() {
  const apiKey = process.env.NEWS_API_KEY
  if (!apiKey) return []

  try {
    const res = await fetch(
      `https://newsapi.org/v2/top-headlines?category=business&q=energy&language=en&pageSize=5&apiKey=${apiKey}`,
      { next: { revalidate: 3600 } } // Cache for 1 hour
    )
    const data = await res.json()
    if (data.status === "error") {
        console.error("News API Error:", data.message)
        return []
    }
    return (data.articles as Article[]) || []
  } catch (error) {
    console.error("Failed to fetch news:", error)
    return []
  }
}

export async function NewsCard() {
  const articles = await getNews()

  return (
    <Card className="col-span-2 md:col-span-1 h-[300px] flex flex-col">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-base">
          <Newspaper className="h-4 w-4" />
          Energy Sector News
        </CardTitle>
      </CardHeader>
      <CardContent className="flex-1 overflow-hidden p-0">
        <ScrollArea className="h-full px-6 pb-4">
            {articles.length === 0 ? (
                <div className="text-sm text-muted-foreground">
                    {process.env.NEWS_API_KEY ? "No news found." : "News API Key missing."}
                </div>
            ) : (
                <div className="space-y-4">
                    {articles.map((article, i) => (
                        <div key={i} className="flex flex-col gap-1 border-b pb-2 last:border-0 last:pb-0">
                            <Link href={article.url} target="_blank" className="font-medium text-sm hover:underline line-clamp-2">
                                {article.title}
                            </Link>
                            <div className="flex justify-between text-xs text-muted-foreground">
                                <span>{article.source.name}</span>
                                <span>{new Date(article.publishedAt).toLocaleDateString()}</span>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </ScrollArea>
      </CardContent>
    </Card>
  )
}
