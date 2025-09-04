"use client"

import { useState } from "react"
import { Heart, MessageCircle, UserPlus, Share, AtSign } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

type Notification = {
  id: string
  type: "like" | "comment" | "follow" | "share" | "mention"
  user: {
    id: string
    username: string
    displayName: string
    avatar?: string
  }
  content?: string
  video?: {
    id: string
    title: string
    thumbnail: string
  }
  timestamp: string
  read: boolean
}

const mockNotifications: Notification[] = [
  {
    id: "1",
    type: "like",
    user: {
      id: "2",
      username: "sarah_codes",
      displayName: "Sarah Chen",
      avatar: "/placeholder.svg?key=09awo",
    },
    video: {
      id: "1",
      title: "5 Productivity Hacks",
      thumbnail: "/placeholder.svg?key=thumb1",
    },
    timestamp: "2m",
    read: false,
  },
  {
    id: "2",
    type: "comment",
    user: {
      id: "3",
      username: "study_guru",
      displayName: "Dr. Maya Patel",
      avatar: "/placeholder.svg?key=study1",
    },
    content: "Great explanation! This really helped me understand the concept better.",
    video: {
      id: "1",
      title: "5 Productivity Hacks",
      thumbnail: "/placeholder.svg?key=thumb1",
    },
    timestamp: "5m",
    read: false,
  },
  {
    id: "3",
    type: "follow",
    user: {
      id: "4",
      username: "habit_master",
      displayName: "James Clear Jr.",
      avatar: "/placeholder.svg?key=habit1",
    },
    timestamp: "1h",
    read: true,
  },
  {
    id: "4",
    type: "share",
    user: {
      id: "5",
      username: "time_ninja",
      displayName: "Rachel Kim",
      avatar: "/placeholder.svg?key=time1",
    },
    video: {
      id: "2",
      title: "Morning Motivation",
      thumbnail: "/placeholder.svg?key=thumb2",
    },
    timestamp: "3h",
    read: true,
  },
]

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState(mockNotifications)
  const [activeTab, setActiveTab] = useState("all")

  const markAsRead = (id: string) => {
    setNotifications((prev) => prev.map((notif) => (notif.id === id ? { ...notif, read: true } : notif)))
  }

  const markAllAsRead = () => {
    setNotifications((prev) => prev.map((notif) => ({ ...notif, read: true })))
  }

  const filteredNotifications = notifications.filter((notif) => {
    if (activeTab === "all") return true
    return notif.type === activeTab
  })

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case "like":
        return <Heart className="h-4 w-4 text-red-500" />
      case "comment":
        return <MessageCircle className="h-4 w-4 text-blue-500" />
      case "follow":
        return <UserPlus className="h-4 w-4 text-green-500" />
      case "share":
        return <Share className="h-4 w-4 text-purple-500" />
      case "mention":
        return <AtSign className="h-4 w-4 text-orange-500" />
      default:
        return null
    }
  }

  const getNotificationText = (notif: Notification) => {
    switch (notif.type) {
      case "like":
        return `liked your video "${notif.video?.title}"`
      case "comment":
        return `commented on your video "${notif.video?.title}"`
      case "follow":
        return "started following you"
      case "share":
        return `shared your video "${notif.video?.title}"`
      case "mention":
        return "mentioned you in a comment"
      default:
        return ""
    }
  }

  return (
    <div className="max-w-2xl mx-auto p-4 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Notifications</h1>
        <Button variant="outline" size="sm" onClick={markAllAsRead}>
          Mark all as read
        </Button>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="all">All</TabsTrigger>
          <TabsTrigger value="like">Likes</TabsTrigger>
          <TabsTrigger value="comment">Comments</TabsTrigger>
          <TabsTrigger value="follow">Follows</TabsTrigger>
          <TabsTrigger value="share">Shares</TabsTrigger>
        </TabsList>

        <TabsContent value={activeTab} className="space-y-3 mt-6">
          {filteredNotifications.length === 0 ? (
            <div className="text-center py-12">
              <div className="h-12 w-12 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                {getNotificationIcon(activeTab === "all" ? "like" : activeTab)}
              </div>
              <h3 className="text-lg font-medium mb-2">No notifications</h3>
              <p className="text-muted-foreground">You're all caught up!</p>
            </div>
          ) : (
            filteredNotifications.map((notif) => (
              <Card
                key={notif.id}
                className={`cursor-pointer transition-colors ${
                  !notif.read ? "bg-primary/5 border-primary/20" : "hover:bg-muted/50"
                }`}
                onClick={() => markAsRead(notif.id)}
              >
                <CardContent className="p-4">
                  <div className="flex gap-3">
                    <Avatar className="h-10 w-10 flex-shrink-0">
                      <AvatarImage src={notif.user.avatar || "/placeholder.svg"} />
                      <AvatarFallback className="text-xs">
                        {notif.user.displayName.charAt(0).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>

                    <div className="flex-1 space-y-1">
                      <div className="flex items-center gap-2">
                        {getNotificationIcon(notif.type)}
                        <span className="font-medium text-sm">{notif.user.displayName}</span>
                        <span className="text-sm text-muted-foreground">{getNotificationText(notif)}</span>
                        <span className="text-xs text-muted-foreground ml-auto">{notif.timestamp}</span>
                      </div>

                      {notif.content && <p className="text-sm text-muted-foreground pl-6">"{notif.content}"</p>}
                    </div>

                    {notif.video && (
                      <div className="h-12 w-12 bg-muted rounded flex-shrink-0">
                        <img
                          src={notif.video.thumbnail || "/placeholder.svg"}
                          alt={notif.video.title}
                          className="h-full w-full object-cover rounded"
                        />
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </TabsContent>
      </Tabs>
    </div>
  )
}
