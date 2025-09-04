"use client"

import { motion } from "framer-motion"
import { Bookmark, BookmarkCheck } from "lucide-react"

type NewsArticle = {
  id?: string
  title: string
  url: string
  summary: string
  source?: string
}

export function NewsCard({
  article,
  bookmarked,
  onToggleBookmark,
}: {
  article: NewsArticle
  bookmarked?: boolean
  onToggleBookmark?: () => void
}) {
  return (
    <motion.article
      className="bg-card text-card-foreground shadow-sm border rounded-xl p-4 max-w-xl w-full aspect-square flex flex-col justify-between hover-lift glass-effect"
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      whileHover={{
        scale: 1.02,
        boxShadow: "0 8px 25px rgba(139, 92, 246, 0.15)",
      }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      layout
    >
      <div className="flex-1">
        <div className="flex items-start justify-between gap-4 mb-3">
          <motion.h2
            className="text-lg font-bold mb-2 text-pretty line-clamp-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
          >
            {article.title}
          </motion.h2>
          {onToggleBookmark && (
            <motion.button
              onClick={onToggleBookmark}
              className="flex-shrink-0 p-1 rounded-md hover:bg-muted transition-colors"
              aria-pressed={!!bookmarked}
              aria-label={bookmarked ? "Remove bookmark" : "Add bookmark"}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <motion.div animate={{ rotate: bookmarked ? 0 : 0 }} transition={{ type: "spring", stiffness: 400 }}>
                {bookmarked ? (
                  <BookmarkCheck className="h-5 w-5 text-primary" />
                ) : (
                  <Bookmark className="h-5 w-5 text-muted-foreground" />
                )}
              </motion.div>
            </motion.button>
          )}
        </div>
        <motion.p
          className="text-sm text-muted-foreground leading-relaxed line-clamp-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          {article.summary}
        </motion.p>
      </div>

      <motion.div
        className="flex items-center justify-between pt-4 border-t mt-4"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        {article.source ? (
          <motion.span
            className="text-xs text-muted-foreground font-medium"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            {article.source}
          </motion.span>
        ) : (
          <span aria-hidden className="text-xs" />
        )}
        <motion.a
          href={article.url}
          target="_blank"
          rel="noreferrer noopener"
          className="text-primary hover:text-primary/80 text-sm font-medium px-3 py-1 rounded-md hover:bg-primary/10 transition-colors"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          Read More
        </motion.a>
      </motion.div>
    </motion.article>
  )
}
