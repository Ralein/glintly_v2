"use client"

import { useState } from "react"
import { Search, TrendingUp, Users, Hash } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"

const trendingHashtags = [
  { tag: "productivity", posts: "12.3K", growth: "+15%" },
  { tag: "learning", posts: "8.7K", growth: "+23%" },
  { tag: "motivation", posts: "15.2K", growth: "+8%" },
  { tag: "studytips", posts: "5.4K", growth: "+31%" },
  { tag: "habits", posts: "9.1K", growth: "+12%" },
]

const suggestedCreators = [
  {
    id: "1",
    username: "alex_learns",
    displayName: "Alex Johnson",
    avatar: "/placeholder.svg?key=wc4e7",
    followers: "125K",
    verified: true,
    bio: "Learning enthusiast 📚",
  },
  {
    id: "3",
    username: "study_guru",
    displayName: "Dr. Maya Patel",
    avatar: "/placeholder.svg?key=study1",
    followers: "89K",
    verified: true,
    bio: "Neuroscience researcher",
  },
  {
    id: "4",
    username: "habit_master",
    displayName: "James Clear Jr.",
    avatar: "/placeholder.svg?key=habit1",
    followers: "234K",
    verified: true,
    bio: "Habits & productivity expert",
  },
]

export default function ExplorePage() {
  const [searchQuery, setSearchQuery] = useState("")

  return (
    <div className="max-w-4xl mx-auto p-4 space-y-6">
      <header className="space-y-4">
        <h1 className="text-2xl font-semibold">Explore</h1>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search users, hashtags, topics..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
      </header>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              Trending Hashtags
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {trendingHashtags.map((item, i) => (
              <div key={item.tag} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-muted-foreground text-sm">#{i + 1}</span>
                  <div>
                    <p className="font-medium">#{item.tag}</p>
                    <p className="text-sm text-muted-foreground">{item.posts} posts</p>
                  </div>
                </div>
                <Badge variant="secondary" className="text-green-600">
                  {item.growth}
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5" />
              Suggested Creators
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {suggestedCreators.map((creator) => (
              <div key={creator.id} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Avatar className="h-10 w-10">
                    <AvatarImage src={creator.avatar || "/placeholder.svg"} />
                    <AvatarFallback>{creator.displayName.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="flex items-center gap-1">
                      <p className="font-medium">{creator.displayName}</p>
                      {creator.verified && (
                        <Badge variant="secondary" className="h-4 px-1 text-xs">
                          ✓
                        </Badge>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground">@{creator.username}</p>
                    <p className="text-xs text-muted-foreground">{creator.followers} followers</p>
                  </div>
                </div>
                <Button size="sm">Follow</Button>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Hash className="h-5 w-5" />
            Popular Topics
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              "Productivity",
              "Learning",
              "Motivation",
              "Study Tips",
              "Habits",
              "Focus",
              "Memory",
              "Time Management",
            ].map((topic) => (
              <Button key={topic} variant="outline" className="justify-start bg-transparent">
                {topic}
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
