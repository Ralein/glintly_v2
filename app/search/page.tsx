"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useSearchParams, useRouter } from "next/navigation"
import { Search, Hash, Music, MapPin, User, Play } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import useSWR from "swr"

const fetcher = (url: string) => fetch(url).then((r) => r.json())

export default function SearchPage() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const [query, setQuery] = useState(searchParams?.get("q") || "")
  const [activeTab, setActiveTab] = useState("all")

  const searchUrl = query ? `/api/search?q=${encodeURIComponent(query)}&type=${activeTab}` : null
  const { data: results, isLoading } = useSWR(searchUrl, fetcher)

  useEffect(() => {
    const params = new URLSearchParams()
    if (query) params.set("q", query)
    if (activeTab !== "all") params.set("type", activeTab)

    const newUrl = params.toString() ? `/search?${params.toString()}` : "/search"
    router.replace(newUrl, { scroll: false })
  }, [query, activeTab, router])

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    // Search is handled by the effect above
  }

  const hasResults = results && Object.values(results).some((arr: any) => arr?.length > 0)

  return (
    <div className="max-w-4xl mx-auto p-4 space-y-6">
      <header className="space-y-4">
        <h1 className="text-2xl font-semibold">Search</h1>
        <form onSubmit={handleSearch} className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search users, hashtags, audio, locations..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="pl-10"
          />
        </form>
      </header>

      {query && (
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="users">Users</TabsTrigger>
            <TabsTrigger value="hashtags">Tags</TabsTrigger>
            <TabsTrigger value="audio">Audio</TabsTrigger>
            <TabsTrigger value="locations">Places</TabsTrigger>
          </TabsList>

          {isLoading ? (
            <div className="space-y-4 mt-6">
              {[...Array(3)].map((_, i) => (
                <Card key={i}>
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 bg-muted rounded-full" />
                      <div className="space-y-2 flex-1">
                        <div className="h-4 bg-muted rounded w-1/3" />
                        <div className="h-3 bg-muted rounded w-1/2" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : !hasResults ? (
            <div className="text-center py-12">
              <Search className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-medium mb-2">No results found</h3>
              <p className="text-muted-foreground">Try searching for something else</p>
            </div>
          ) : (
            <>
              <TabsContent value="all" className="space-y-6 mt-6">
                {results?.users?.length > 0 && (
                  <SearchSection title="Users" icon={User}>
                    {results.users.map((user: any) => (
                      <UserResult key={user.id} user={user} />
                    ))}
                  </SearchSection>
                )}

                {results?.hashtags?.length > 0 && (
                  <SearchSection title="Hashtags" icon={Hash}>
                    {results.hashtags.map((hashtag: any) => (
                      <HashtagResult key={hashtag.tag} hashtag={hashtag} />
                    ))}
                  </SearchSection>
                )}

                {results?.audio?.length > 0 && (
                  <SearchSection title="Audio" icon={Music}>
                    {results.audio.map((track: any) => (
                      <AudioResult key={track.id} track={track} />
                    ))}
                  </SearchSection>
                )}

                {results?.locations?.length > 0 && (
                  <SearchSection title="Locations" icon={MapPin}>
                    {results.locations.map((location: any) => (
                      <LocationResult key={location.id} location={location} />
                    ))}
                  </SearchSection>
                )}
              </TabsContent>

              <TabsContent value="users" className="mt-6">
                <div className="space-y-3">
                  {results?.users?.map((user: any) => (
                    <UserResult key={user.id} user={user} />
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="hashtags" className="mt-6">
                <div className="space-y-3">
                  {results?.hashtags?.map((hashtag: any) => (
                    <HashtagResult key={hashtag.tag} hashtag={hashtag} />
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="audio" className="mt-6">
                <div className="space-y-3">
                  {results?.audio?.map((track: any) => (
                    <AudioResult key={track.id} track={track} />
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="locations" className="mt-6">
                <div className="space-y-3">
                  {results?.locations?.map((location: any) => (
                    <LocationResult key={location.id} location={location} />
                  ))}
                </div>
              </TabsContent>
            </>
          )}
        </Tabs>
      )}

      {!query && (
        <div className="text-center py-12">
          <Search className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-medium mb-2">Search Glintly</h3>
          <p className="text-muted-foreground">Find users, hashtags, audio, and locations</p>
        </div>
      )}
    </div>
  )
}

function SearchSection({ title, icon: Icon, children }: { title: string; icon: any; children: React.ReactNode }) {
  return (
    <div className="space-y-3">
      <h3 className="flex items-center gap-2 text-lg font-medium">
        <Icon className="h-5 w-5" />
        {title}
      </h3>
      <div className="space-y-2">{children}</div>
    </div>
  )
}

function UserResult({ user }: { user: any }) {
  return (
    <Card className="hover:bg-muted/50 transition-colors cursor-pointer">
      <CardContent className="p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Avatar className="h-10 w-10">
              <AvatarImage src={user.avatar || "/placeholder.svg"} />
              <AvatarFallback>{user.displayName.charAt(0)}</AvatarFallback>
            </Avatar>
            <div>
              <div className="flex items-center gap-1">
                <p className="font-medium">{user.displayName}</p>
                {user.verified && (
                  <Badge variant="secondary" className="h-4 px-1 text-xs">
                    ✓
                  </Badge>
                )}
              </div>
              <p className="text-sm text-muted-foreground">@{user.username}</p>
              <p className="text-xs text-muted-foreground">{user.followers.toLocaleString()} followers</p>
            </div>
          </div>
          <Button size="sm">Follow</Button>
        </div>
      </CardContent>
    </Card>
  )
}

function HashtagResult({ hashtag }: { hashtag: any }) {
  return (
    <Card className="hover:bg-muted/50 transition-colors cursor-pointer">
      <CardContent className="p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
              <Hash className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="font-medium">#{hashtag.tag}</p>
              <p className="text-sm text-muted-foreground">{hashtag.posts.toLocaleString()} posts</p>
            </div>
          </div>
          {hashtag.trending && <Badge variant="secondary">Trending</Badge>}
        </div>
      </CardContent>
    </Card>
  )
}

function AudioResult({ track }: { track: any }) {
  return (
    <Card className="hover:bg-muted/50 transition-colors cursor-pointer">
      <CardContent className="p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-green-100 dark:bg-green-900 flex items-center justify-center">
              <Music className="h-5 w-5 text-green-600" />
            </div>
            <div>
              <p className="font-medium">{track.name}</p>
              <p className="text-sm text-muted-foreground">
                by {track.artist} • {track.duration}
              </p>
              <p className="text-xs text-muted-foreground">{track.uses.toLocaleString()} uses</p>
            </div>
          </div>
          <Button size="sm" variant="outline">
            <Play className="h-3 w-3 mr-1" />
            Use
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

function LocationResult({ location }: { location: any }) {
  return (
    <Card className="hover:bg-muted/50 transition-colors cursor-pointer">
      <CardContent className="p-4">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-full bg-blue-100 dark:bg-blue-900 flex items-center justify-center">
            <MapPin className="h-5 w-5 text-blue-600" />
          </div>
          <div>
            <p className="font-medium">{location.name}</p>
            <p className="text-sm text-muted-foreground">{location.country}</p>
            <p className="text-xs text-muted-foreground">{location.posts.toLocaleString()} posts</p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
