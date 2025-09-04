"use client"

import { useState } from "react"
import { Copy, MessageCircle, Mail, Check } from "lucide-react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { useAuth } from "@/lib/auth-context"

type Video = {
  id: string | number
  title: string
  creator: {
    username: string
    displayName: string
  }
}

const mockUsers = [
  {
    id: "2",
    username: "sarah_codes",
    displayName: "Sarah Chen",
    avatar: "/placeholder.svg?key=09awo",
  },
  {
    id: "3",
    username: "study_guru",
    displayName: "Dr. Maya Patel",
    avatar: "/placeholder.svg?key=study1",
  },
  {
    id: "4",
    username: "habit_master",
    displayName: "James Clear Jr.",
    avatar: "/placeholder.svg?key=habit1",
  },
]

export function ShareModal({
  isOpen,
  onClose,
  video,
  onShared,
}: {
  isOpen: boolean
  onClose: () => void
  video: Video
  onShared: () => void
}) {
  const [copied, setCopied] = useState(false)
  const [selectedUsers, setSelectedUsers] = useState<string[]>([])
  const [message, setMessage] = useState("")
  const { user } = useAuth()

  const videoUrl = `${window.location.origin}/video/${video.id}`
  const shareText = `Check out this video by @${video.creator.username}: ${video.title}`

  const handleCopyLink = async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(videoUrl)
      } else {
        // Fallback for older browsers
        const textArea = document.createElement("textarea")
        textArea.value = videoUrl
        document.body.appendChild(textArea)
        textArea.focus()
        textArea.select()
        document.execCommand("copy")
        document.body.removeChild(textArea)
      }
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
      onShared() // Call onShared callback when link is copied
    } catch (err) {
      console.error("Failed to copy link:", err)
    }
  }

  const handleSocialShare = (platform: string) => {
    const encodedText = encodeURIComponent(shareText)
    const encodedUrl = encodeURIComponent(videoUrl)

    let shareUrl = ""

    switch (platform) {
      case "twitter":
        shareUrl = `https://twitter.com/intent/tweet?text=${encodedText}&url=${encodedUrl}`
        break
      case "facebook":
        shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`
        break
      case "whatsapp":
        shareUrl = `https://wa.me/?text=${encodedText}%20${encodedUrl}`
        break
      case "email":
        shareUrl = `mailto:?subject=${encodeURIComponent(video.title)}&body=${encodedText}%20${encodedUrl}`
        break
    }

    if (shareUrl) {
      window.open(shareUrl, "_blank", "width=600,height=400")
      onShared()
    }
  }

  const handleSendToUsers = () => {
    if (selectedUsers.length > 0) {
      // Mock sending to users
      console.log("Sending to users:", selectedUsers, "Message:", message)
      onShared()
      onClose()
    }
  }

  const toggleUserSelection = (userId: string) => {
    setSelectedUsers((prev) => (prev.includes(userId) ? prev.filter((id) => id !== userId) : [...prev, userId]))
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Share</DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Copy Link */}
          <div className="space-y-3">
            <h4 className="font-medium">Copy link</h4>
            <div className="flex gap-2">
              <Input value={videoUrl} readOnly className="flex-1" />
              <Button onClick={handleCopyLink} variant="outline">
                {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
              </Button>
            </div>
          </div>

          {/* Social Platforms */}
          <div className="space-y-3">
            <h4 className="font-medium">Share to</h4>
            <div className="grid grid-cols-2 gap-2">
              <Button variant="outline" onClick={() => handleSocialShare("twitter")} className="justify-start">
                <div className="h-4 w-4 bg-blue-400 rounded mr-2" />
                Twitter
              </Button>
              <Button variant="outline" onClick={() => handleSocialShare("facebook")} className="justify-start">
                <div className="h-4 w-4 bg-blue-600 rounded mr-2" />
                Facebook
              </Button>
              <Button variant="outline" onClick={() => handleSocialShare("whatsapp")} className="justify-start">
                <MessageCircle className="h-4 w-4 text-green-600 mr-2" />
                WhatsApp
              </Button>
              <Button variant="outline" onClick={() => handleSocialShare("email")} className="justify-start">
                <Mail className="h-4 w-4 mr-2" />
                Email
              </Button>
            </div>
          </div>

          {/* Send to Users */}
          {user && (
            <div className="space-y-3">
              <h4 className="font-medium">Send to friends</h4>
              <div className="space-y-2 max-h-32 overflow-y-auto">
                {mockUsers.map((mockUser) => (
                  <div
                    key={mockUser.id}
                    className={`flex items-center gap-3 p-2 rounded-lg cursor-pointer transition-colors ${
                      selectedUsers.includes(mockUser.id) ? "bg-primary/10" : "hover:bg-muted"
                    }`}
                    onClick={() => toggleUserSelection(mockUser.id)}
                  >
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={mockUser.avatar || "/placeholder.svg"} />
                      <AvatarFallback className="text-xs">
                        {mockUser.displayName.charAt(0).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <p className="font-medium text-sm">{mockUser.displayName}</p>
                      <p className="text-xs text-muted-foreground">@{mockUser.username}</p>
                    </div>
                    {selectedUsers.includes(mockUser.id) && (
                      <div className="h-4 w-4 bg-primary rounded-full flex items-center justify-center">
                        <Check className="h-2 w-2 text-primary-foreground" />
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {selectedUsers.length > 0 && (
                <div className="space-y-2">
                  <Input placeholder="Add a message..." value={message} onChange={(e) => setMessage(e.target.value)} />
                  <Button onClick={handleSendToUsers} className="w-full">
                    Send to {selectedUsers.length} {selectedUsers.length === 1 ? "person" : "people"}
                  </Button>
                </div>
              )}
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}
