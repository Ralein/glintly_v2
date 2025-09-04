"use client"

import { useRef, useState } from "react"
import { Heart, MessageCircle, Share, MoreHorizontal, Play, Copy, Send } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useAuth } from "@/lib/auth-context"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { CommentsModal } from "./comments-modal"
import { ShareModal } from "./share-modal"
import { motion, AnimatePresence } from "framer-motion"

type Creator = {
  id: string
  username: string
  displayName: string
  avatar?: string
  verified?: boolean
}

type Video = {
  id: string | number
  title: string
  url: string
  poster?: string
  topic?: string
  creator: Creator
  likes: number
  comments: number
  shares: number
  description?: string
  hashtags?: string[]
  isLiked?: boolean
  isFollowing?: boolean
}

export function VideoCard({
  video,
  onSwipe,
}: {
  video: Video
  onSwipe: (liked: boolean) => void
}) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [isPlaying, setIsPlaying] = useState(true)
  const [isLiked, setIsLiked] = useState(video.isLiked || false)
  const [isFollowing, setIsFollowing] = useState(video.isFollowing || false)
  const [likesCount, setLikesCount] = useState(video.likes)
  const [showComments, setShowComments] = useState(false)
  const [showShare, setShowShare] = useState(false)
  const [commentsCount, setCommentsCount] = useState(video.comments)
  const [sharesCount, setSharesCount] = useState(video.shares)
  const { user } = useAuth()

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause()
      } else {
        videoRef.current.play()
      }
      setIsPlaying(!isPlaying)
    }
  }

  const handleLike = () => {
    setIsLiked(!isLiked)
    setLikesCount((prev) => (isLiked ? prev - 1 : prev + 1))
  }

  const handleFollow = () => {
    setIsFollowing(!isFollowing)
    // TODO: Update backend with follow/unfollow
  }

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: video.title,
        text: `Check out this video by @${video.creator.username}`,
        url: window.location.href,
      })
    } else {
      setShowShare(true)
    }
  }

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href)
      // TODO: Show toast notification
    } catch (err) {
      console.error("Failed to copy link:", err)
    }
  }

  const handleReport = () => {
    // TODO: Implement report functionality
    console.log("Report video:", video.id)
  }

  const handleNotInterested = () => {
    // TODO: Implement not interested functionality
    console.log("Not interested in video:", video.id)
  }

  return (
    <>
      <motion.div
        className="relative w-full h-[70vh] md:h-[78vh] max-w-sm mx-auto overflow-hidden rounded-2xl bg-black"
        initial={{ opacity: 0, scale: 0.9, y: 50 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: -50 }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        whileHover={{ scale: 1.02 }}
        layout
      >
        <video
          ref={videoRef}
          className="w-full h-full object-cover"
          src={video.url}
          poster={video.poster}
          autoPlay
          loop
          playsInline
          muted
          onClick={togglePlay}
        />

        <AnimatePresence>
          {!isPlaying && (
            <motion.div
              className="absolute inset-0 flex items-center justify-center bg-black/20"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0 }}
                transition={{ type: "spring", stiffness: 400 }}
              >
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-16 w-16 rounded-full bg-black/50 text-white hover:bg-black/70"
                  onClick={togglePlay}
                >
                  <Play className="h-8 w-8" />
                </Button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.div
          className="absolute top-4 left-4 right-4 flex items-center justify-between"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="flex items-center gap-2">
            <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
              <Avatar className="h-8 w-8 border-2 border-white">
                <AvatarImage src={video.creator.avatar || "/placeholder.svg"} />
                <AvatarFallback className="text-xs">{video.creator.displayName.charAt(0).toUpperCase()}</AvatarFallback>
              </Avatar>
            </motion.div>
            <div className="flex items-center gap-1">
              <span className="text-white text-sm font-medium">@{video.creator.username}</span>
              {video.creator.verified && (
                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ delay: 0.3, type: "spring" }}
                >
                  <Badge variant="secondary" className="h-4 px-1 text-xs">
                    ✓
                  </Badge>
                </motion.div>
              )}
            </div>
            {user && user.id !== video.creator.id && (
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  size="sm"
                  variant={isFollowing ? "secondary" : "default"}
                  className="h-6 px-2 text-xs"
                  onClick={handleFollow}
                >
                  {isFollowing ? "Following" : "Follow"}
                </Button>
              </motion.div>
            )}
          </div>
          <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="h-8 w-8 text-white">
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={handleCopyLink}>
                  <Copy className="h-4 w-4 mr-2" />
                  Copy link
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setShowShare(true)}>
                  <Send className="h-4 w-4 mr-2" />
                  Send to...
                </DropdownMenuItem>
                <DropdownMenuItem onClick={handleNotInterested}>Not interested</DropdownMenuItem>
                <DropdownMenuItem onClick={handleReport} className="text-red-600">
                  Report
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </motion.div>
        </motion.div>

        <motion.div
          className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/80 via-black/40 to-transparent"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div className="space-y-2">
            <motion.h2
              className="text-white text-lg font-medium text-pretty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              {video.title}
            </motion.h2>
            {video.description && (
              <motion.p
                className="text-white/80 text-sm line-clamp-2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                {video.description}
              </motion.p>
            )}
            {video.hashtags && video.hashtags.length > 0 && (
              <motion.div
                className="flex flex-wrap gap-1"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
              >
                {video.hashtags.map((tag, i) => (
                  <motion.span
                    key={i}
                    className="text-blue-300 text-sm cursor-pointer hover:text-blue-200"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.6 + i * 0.1 }}
                    whileHover={{ scale: 1.1 }}
                  >
                    #{tag}
                  </motion.span>
                ))}
              </motion.div>
            )}
          </div>
        </motion.div>

        <motion.div
          className="absolute right-4 bottom-20 flex flex-col gap-4"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
        >
          {[
            { icon: Heart, count: likesCount, onClick: handleLike, active: isLiked, color: "text-red-500" },
            { icon: MessageCircle, count: commentsCount, onClick: () => setShowComments(true) },
            { icon: Share, count: sharesCount, onClick: handleShare },
          ].map((action, index) => (
            <motion.div
              key={index}
              className="flex flex-col items-center gap-1"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + index * 0.1 }}
            >
              <motion.div whileHover={{ scale: 1.2, rotate: 5 }} whileTap={{ scale: 0.8 }}>
                <Button
                  variant="ghost"
                  size="icon"
                  className={`h-12 w-12 rounded-full ${action.active ? action.color : "text-white"} hover:bg-white/20`}
                  onClick={action.onClick}
                >
                  <action.icon className={`h-6 w-6 ${action.active ? "fill-current" : ""}`} />
                </Button>
              </motion.div>
              <motion.span
                className="text-white text-xs font-medium"
                animate={{ scale: action.active ? 1.1 : 1 }}
                transition={{ type: "spring", stiffness: 400 }}
              >
                {action.count}
              </motion.span>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="absolute inset-x-0 -bottom-16 md:bottom-4 flex items-center justify-center gap-4 md:gap-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          <motion.button
            onClick={() => onSwipe(false)}
            aria-label="Skip"
            className="px-5 py-3 rounded-full bg-red-500 text-white text-sm shadow hover:bg-red-600 transition-colors"
            whileHover={{ scale: 1.1, boxShadow: "0 8px 25px rgba(239, 68, 68, 0.4)" }}
            whileTap={{ scale: 0.9 }}
          >
            Skip
          </motion.button>
          <motion.button
            onClick={() => onSwipe(true)}
            aria-label="Like"
            className="px-5 py-3 rounded-full bg-green-600 text-white text-sm shadow hover:bg-green-700 transition-colors"
            whileHover={{ scale: 1.1, boxShadow: "0 8px 25px rgba(34, 197, 94, 0.4)" }}
            whileTap={{ scale: 0.9 }}
          >
            Like
          </motion.button>
        </motion.div>
      </motion.div>

      <CommentsModal
        isOpen={showComments}
        onClose={() => setShowComments(false)}
        video={video}
        onCommentAdded={() => setCommentsCount((prev) => prev + 1)}
      />

      <ShareModal
        isOpen={showShare}
        onClose={() => setShowShare(false)}
        video={video}
        onShared={() => setSharesCount((prev) => prev + 1)}
      />
    </>
  )
}
