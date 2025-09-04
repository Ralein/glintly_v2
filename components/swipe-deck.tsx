"use client"

import useSWR from "swr"
import { useCallback, useEffect, useMemo, useState } from "react"
import { VideoCard } from "./video-card"
import { DiscoveryAlgorithm } from "@/lib/discovery-algorithm"
import { useAuth } from "@/lib/auth-context"
import { Button } from "@/components/ui/button"
import { motion, AnimatePresence } from "framer-motion"

type Video = {
  id: string | number
  title: string
  url: string
  poster?: string
  topic?: string
  creator: {
    id: string
    username: string
    displayName: string
    avatar?: string
    verified?: boolean
  }
  likes: number
  comments: number
  shares: number
  description?: string
  hashtags?: string[]
  isLiked?: boolean
  isFollowing?: boolean
}

const fetcher = (url: string) => fetch(url).then((r) => r.json())

const INDEX_KEY = "lf:index"
const LIKES_KEY = "lf:likes"
const TOPIC_KEY = "lf:topic"
const HISTORY_KEY = "lf:history"
const PREFERENCES_KEY = "lf:preferences"
const FEED_TYPE_KEY = "lf:feedType"

export function SwipeDeck() {
  const { data, isLoading, error } = useSWR<Video[]>("/api/videos", fetcher, { revalidateOnFocus: false })
  const { user } = useAuth()

  const [feedType, setFeedType] = useState<"foryou" | "following">(() => {
    if (typeof window === "undefined") return "foryou"
    try {
      return JSON.parse(localStorage.getItem(FEED_TYPE_KEY) || '"foryou"')
    } catch {
      return "foryou"
    }
  })

  const [topic, setTopic] = useState<string>(() => {
    if (typeof window === "undefined") return "All"
    try {
      return JSON.parse(localStorage.getItem(TOPIC_KEY) || '"All"')
    } catch {
      return "All"
    }
  })

  const [index, setIndex] = useState<number>(() => {
    if (typeof window === "undefined") return 0
    try {
      return JSON.parse(localStorage.getItem(INDEX_KEY) || "0")
    } catch {
      return 0
    }
  })

  const [likes, setLikes] = useState<Set<string | number>>(() => {
    if (typeof window === "undefined") return new Set()
    try {
      const arr = JSON.parse(localStorage.getItem(LIKES_KEY) || "[]") as Array<string | number>
      return new Set(arr)
    } catch {
      return new Set()
    }
  })

  const [history, setHistory] = useState<number[]>(() => {
    if (typeof window === "undefined") return []
    try {
      return JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]") as number[]
    } catch {
      return []
    }
  })

  const [userPreferences, setUserPreferences] = useState(() => {
    if (typeof window === "undefined")
      return { likedTopics: {}, followedCreators: [], likedHashtags: {}, interactions: [] }
    try {
      return JSON.parse(
        localStorage.getItem(PREFERENCES_KEY) ||
          '{"likedTopics":{},"followedCreators":[],"likedHashtags":{},"interactions":[]}',
      )
    } catch {
      return { likedTopics: {}, followedCreators: [], likedHashtags: {}, interactions: [] }
    }
  })

  useEffect(() => {
    if (typeof window === "undefined") return
    localStorage.setItem(FEED_TYPE_KEY, JSON.stringify(feedType))
  }, [feedType])

  useEffect(() => {
    if (typeof window === "undefined") return
    localStorage.setItem(TOPIC_KEY, JSON.stringify(topic))
  }, [topic])

  useEffect(() => {
    if (typeof window === "undefined") return
    localStorage.setItem(INDEX_KEY, JSON.stringify(index))
  }, [index])

  useEffect(() => {
    if (typeof window === "undefined") return
    localStorage.setItem(LIKES_KEY, JSON.stringify(Array.from(likes)))
  }, [likes])

  useEffect(() => {
    if (typeof window === "undefined") return
    localStorage.setItem(HISTORY_KEY, JSON.stringify(history))
  }, [history])

  useEffect(() => {
    if (typeof window === "undefined") return
    localStorage.setItem(PREFERENCES_KEY, JSON.stringify(userPreferences))
  }, [userPreferences])

  const allVideos = useMemo(() => data ?? [], [data])
  const topics = useMemo(() => {
    const set = new Set<string>()
    allVideos.forEach((v) => v.topic && set.add(v.topic))
    return ["All", ...Array.from(set)]
  }, [allVideos])

  const personalizedVideos = useMemo(() => {
    if (!allVideos.length) return []

    if (feedType === "following") {
      return DiscoveryAlgorithm.getFollowingFeed(allVideos, userPreferences)
    } else {
      return DiscoveryAlgorithm.getPersonalizedFeed(allVideos, userPreferences, user?.id)
    }
  }, [allVideos, feedType, userPreferences, user?.id])

  const filtered = useMemo(() => {
    const videosToFilter = personalizedVideos.length ? personalizedVideos : allVideos
    return topic === "All" ? videosToFilter : videosToFilter.filter((v) => v.topic === topic)
  }, [personalizedVideos, allVideos, topic])

  const maxIndex = Math.max(0, filtered.length - 1)
  const clampedIndex = Math.min(index, maxIndex)
  const current = filtered[clampedIndex]

  const handleSwipe = useCallback(
    (liked: boolean) => {
      if (!current) return

      setHistory((h) => [...h, clampedIndex])
      if (liked) setLikes((prev) => new Set(prev).add(current.id))

      const interaction = {
        videoId: current.id,
        liked,
        viewed: true,
        timestamp: Date.now(),
      }

      setUserPreferences((prev) => DiscoveryAlgorithm.updateUserPreferences(prev, interaction, current))

      setIndex((i) => Math.min(i + 1, maxIndex))
    },
    [current, clampedIndex, maxIndex],
  )

  const handleRewind = useCallback(() => {
    setHistory((h) => {
      if (h.length === 0) return h
      const next = [...h]
      const prevIndex = next.pop()!
      setIndex(prevIndex)
      return next
    })
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault()
        handleSwipe(false)
      } else if (e.key === "ArrowRight") {
        e.preventDefault()
        handleSwipe(true)
      } else if (e.key === "ArrowUp") {
        e.preventDefault()
        handleRewind()
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [handleSwipe, handleRewind])

  if (error) {
    return (
      <motion.p className="text-red-600" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        Failed to load videos.
      </motion.p>
    )
  }

  if (isLoading) {
    return (
      <motion.div className="w-full max-w-xl grid gap-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={i}
            className={`${i === 0 ? "h-6 w-40" : i === 1 ? "h-[70vh]" : "h-10 w-full"} bg-muted rounded${i === 1 ? "-2xl" : ""}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          />
        ))}
      </motion.div>
    )
  }

  if (!filtered.length) {
    return (
      <motion.div
        className="w-full max-w-xl grid gap-4"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
      >
        <Controls
          topics={topics}
          topic={topic}
          onTopicChange={setTopic}
          onRewind={handleRewind}
          canRewind={history.length > 0}
          likedCount={likes.size}
          progress={{ current: 0, total: 0 }}
          feedType={feedType}
          onFeedTypeChange={setFeedType}
          user={user}
        />
        <motion.p
          className="text-muted-foreground"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          No videos found for this topic.
        </motion.p>
      </motion.div>
    )
  }

  const progress = {
    current: Math.min(clampedIndex + 1, filtered.length),
    total: filtered.length,
  }

  return (
    <motion.section
      className="w-full max-w-xl mx-auto grid gap-4"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Controls
        topics={topics}
        topic={topic}
        onTopicChange={(t) => {
          setTopic(t)
          setIndex(0)
          setHistory([])
        }}
        onRewind={handleRewind}
        canRewind={history.length > 0}
        likedCount={likes.size}
        progress={progress}
        feedType={feedType}
        onFeedTypeChange={setFeedType}
        user={user}
      />

      <AnimatePresence mode="wait">
        {current ? (
          <VideoCard key={current.id} video={current} onSwipe={handleSwipe} />
        ) : (
          <motion.div
            className="h-[70vh] rounded-2xl bg-muted flex items-center justify-center"
            aria-label="No more videos"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.p
              className="text-muted-foreground"
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring" }}
            >
              No more videos
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>

      <ProgressBar current={progress.current} total={progress.total} />
    </motion.section>
  )
}

function Controls(props: {
  topics: string[]
  topic: string
  onTopicChange: (t: string) => void
  onRewind: () => void
  canRewind: boolean
  likedCount: number
  progress: { current: number; total: number }
  feedType: "foryou" | "following"
  onFeedTypeChange: (type: "foryou" | "following") => void
  user: any
}) {
  const { topics, topic, onTopicChange, onRewind, canRewind, likedCount, progress, feedType, onFeedTypeChange, user } =
    props

  return (
    <motion.div
      className="w-full space-y-3"
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      {user && (
        <motion.div
          className="flex items-center gap-2"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
        >
          {["foryou", "following"].map((type) => (
            <motion.div key={type} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                variant={feedType === type ? "default" : "outline"}
                size="sm"
                onClick={() => onFeedTypeChange(type as "foryou" | "following")}
              >
                {type === "foryou" ? "For You" : "Following"}
              </Button>
            </motion.div>
          ))}
        </motion.div>
      )}

      <motion.div
        className="flex items-center justify-between gap-3"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <label className="flex items-center gap-2">
          <span className="sr-only">Topic</span>
          <select
            className="h-9 rounded-md border bg-background px-2 text-sm"
            value={topic}
            onChange={(e) => onTopicChange(e.target.value)}
            aria-label="Filter by topic"
          >
            {topics.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </label>

        <div className="flex items-center gap-3">
          <span className="text-xs text-muted-foreground" aria-live="polite">
            Liked: {likedCount}
          </span>
          <button
            onClick={onRewind}
            disabled={!canRewind}
            className="h-9 px-3 rounded-md border text-sm bg-background disabled:opacity-50"
            aria-label="Rewind"
          >
            Rewind ↑
          </button>
          <span className="text-xs text-muted-foreground">
            {progress.current}/{progress.total}
          </span>
        </div>
      </motion.div>
    </motion.div>
  )
}

function ProgressBar({ current, total }: { current: number; total: number }) {
  const pct = total === 0 ? 0 : Math.round((current / total) * 100)
  return (
    <motion.div
      aria-label="Progress"
      aria-valuenow={pct}
      aria-valuemin={0}
      aria-valuemax={100}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.3 }}
    >
      <div className="h-2 w-full rounded bg-muted">
        <motion.div
          className="h-2 rounded bg-blue-600"
          role="progressbar"
          aria-valuenow={pct}
          aria-valuemin={0}
          aria-valuemax={100}
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ type: "spring", stiffness: 100, damping: 20 }}
        />
      </div>
    </motion.div>
  )
}
