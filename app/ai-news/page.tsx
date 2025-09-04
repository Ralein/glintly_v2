"use client"

type NewsArticle = {
  title: string
  url: string
  summary: string
  source?: string
}

async function getNews(): Promise<NewsArticle[]> {
  const res = await fetch("/api/news", { cache: "no-store" })
  if (!res.ok) return []
  return res.json()
}

export default async function AINewsPage() {
  const newsArticles = await getNews()
  return (
    <section className="max-w-4xl mx-auto px-4 py-8 flex flex-col gap-6">
      <header>
        <h1 className="text-2xl font-semibold text-balance">AI News</h1>
        <p className="text-sm text-muted-foreground leading-relaxed">
          Fresh articles summarized with a motivational learning spin.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {newsArticles.map((article, index) => (
          <div
            key={index}
            className="aspect-square bg-card border rounded-lg shadow-sm hover:shadow-md transition-all duration-200 hover:-translate-y-1 p-6 flex flex-col justify-between group cursor-pointer"
          >
            <div className="space-y-3">
              <h3 className="font-bold text-lg leading-tight line-clamp-2 group-hover:text-primary transition-colors">
                {article.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3">{article.summary}</p>
            </div>

            <div className="space-y-3 mt-auto">
              {article.source && (
                <p className="text-xs text-muted-foreground uppercase tracking-wide">{article.source}</p>
              )}
              <button
                onClick={() => window.open(article.url, "_blank")}
                className="w-full bg-primary text-primary-foreground py-2 px-4 rounded-md text-sm font-medium hover:bg-primary/90 transition-colors"
              >
                Read More
              </button>
            </div>
          </div>
        ))}
      </div>

      {newsArticles.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground">No news articles available at the moment.</p>
        </div>
      )}
    </section>
  )
}
