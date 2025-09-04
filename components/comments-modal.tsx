"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Send, Heart, MoreHorizontal } from "lucide-react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { useAuth } from "@/lib/auth-context"

type Comment = {
  id: string
  user: {
    id: string
    username: string
    displayName: string
    avatar?: string
    verified?: boolean
  }
  text: string
  likes: number
  isLiked: boolean
  timestamp: string
  replies?: Comment[]
}

type Video = {
  id: string | number
  title: string
  creator: {
    id: string
    username: string
    displayName: string
  }
}

export function CommentsModal({
  isOpen,
  onClose,
  video,
  onCommentAdded,
}: {
  isOpen: boolean
  onClose: () => void
  video: Video
  onCommentAdded: () => void
}) {
  const [comments, setComments] = useState<Comment[]>([])
  const [newComment, setNewComment] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const { user } = useAuth()

  // Mock comments data
  useEffect(() => {
    if (isOpen) {
      setComments([
        {
          id: "1",
          user: {
            id: "2",
            username: "sarah_codes",
            displayName: "Sarah Chen",
            avatar: "/placeholder.svg?key=09awo",
            verified: false,
          },
          text: "This is so helpful! Thanks for sharing 🙌",
          likes: 12,
          isLiked: false,
          timestamp: "2h",
        },
        {
          id: "2",
          user: {
            id: "3",
            username: "study_guru",
            displayName: "Dr. Maya Patel",
            avatar: "/placeholder.svg?key=study1",
            verified: true,
          },
          text: "Great explanation of the concept. I use similar techniques in my research.",
          likes: 8,
          isLiked: true,
          timestamp: "4h",
        },
        {
          id: "3",
          user: {
            id: "4",
            username: "learning_enthusiast",
            displayName: "Alex Kim",
            avatar: "/placeholder.svg?key=learn1",
            verified: false,
          },
          text: "Can you make a follow-up video about advanced techniques?",
          likes: 5,
          isLiked: false,
          timestamp: "6h",
        },
      ])
    }
  }, [isOpen])

  const handleSubmitComment = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!newComment.trim() || !user) return

    setIsLoading(true)

    // Mock comment submission
    const comment: Comment = {
      id: Date.now().toString(),
      user: {
        id: user.id,
        username: user.username,
        displayName: user.displayName,
        avatar: user.avatar,
        verified: user.verified,
      },
      text: newComment,
      likes: 0,
      isLiked: false,
      timestamp: "now",
    }

    setComments((prev) => [comment, ...prev])
    setNewComment("")
    onCommentAdded()
    setIsLoading(false)
  }

  const handleLikeComment = (commentId: string) => {
    setComments((prev) =>
      prev.map((comment) =>
        comment.id === commentId
          ? {
              ...comment,
              isLiked: !comment.isLiked,
              likes: comment.isLiked ? comment.likes - 1 : comment.likes + 1,
            }
          : comment,
      ),
    )
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md h-[80vh] flex flex-col">
        <DialogHeader>
          <DialogTitle>Comments</DialogTitle>
        </DialogHeader>

        <div className="flex-1 overflow-y-auto space-y-4">
          {comments.map((comment) => (
            <div key={comment.id} className="flex gap-3">
              <Avatar className="h-8 w-8 flex-shrink-0">
                <AvatarImage src={comment.user.avatar || "/placeholder.svg"} />
                <AvatarFallback className="text-xs">{comment.user.displayName.charAt(0).toUpperCase()}</AvatarFallback>
              </Avatar>

              <div className="flex-1 space-y-1">
                <div className="flex items-center gap-1">
                  <span className="font-medium text-sm">{comment.user.username}</span>
                  {comment.user.verified && (
                    <Badge variant="secondary" className="h-3 px-1 text-xs">
                      ✓
                    </Badge>
                  )}
                  <span className="text-xs text-muted-foreground">{comment.timestamp}</span>
                </div>

                <p className="text-sm">{comment.text}</p>

                <div className="flex items-center gap-4">
                  <Button
                    variant="ghost"
                    size="sm"
                    className={`h-6 px-2 ${comment.isLiked ? "text-red-500" : ""}`}
                    onClick={() => handleLikeComment(comment.id)}
                  >
                    <Heart className={`h-3 w-3 mr-1 ${comment.isLiked ? "fill-current" : ""}`} />
                    {comment.likes}
                  </Button>
                  <Button variant="ghost" size="sm" className="h-6 px-2 text-xs">
                    Reply
                  </Button>
                </div>
              </div>

              <Button variant="ghost" size="icon" className="h-6 w-6 flex-shrink-0">
                <MoreHorizontal className="h-3 w-3" />
              </Button>
            </div>
          ))}
        </div>

        {user && (
          <form onSubmit={handleSubmitComment} className="flex gap-2 pt-4 border-t">
            <Avatar className="h-8 w-8 flex-shrink-0">
              <AvatarImage src={user.avatar || "/placeholder.svg"} />
              <AvatarFallback className="text-xs">{user.displayName.charAt(0).toUpperCase()}</AvatarFallback>
            </Avatar>
            <div className="flex-1 flex gap-2">
              <Input
                placeholder="Add a comment..."
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                disabled={isLoading}
              />
              <Button type="submit" size="icon" disabled={!newComment.trim() || isLoading}>
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </form>
        )}
      </DialogContent>
    </Dialog>
  )
}
