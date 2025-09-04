import { type NextRequest, NextResponse } from "next/server"

// Mock data for search
const users = [
  {
    id: "1",
    username: "alex_learns",
    displayName: "Alex Johnson",
    avatar: "/placeholder.svg?key=wc4e7",
    followers: 125000,
    verified: true,
    bio: "Learning enthusiast 📚 Sharing knowledge daily",
  },
  {
    id: "2",
    username: "sarah_codes",
    displayName: "Sarah Chen",
    avatar: "/placeholder.svg?key=09awo",
    followers: 89000,
    verified: false,
    bio: "Full-stack developer | Tech educator",
  },
  {
    id: "3",
    username: "study_guru",
    displayName: "Dr. Maya Patel",
    avatar: "/placeholder.svg?key=study1",
    followers: 234000,
    verified: true,
    bio: "Neuroscience researcher",
  },
  {
    id: "4",
    username: "habit_master",
    displayName: "James Clear Jr.",
    avatar: "/placeholder.svg?key=habit1",
    followers: 456000,
    verified: true,
    bio: "Habits & productivity expert",
  },
  {
    id: "5",
    username: "time_ninja",
    displayName: "Rachel Kim",
    avatar: "/placeholder.svg?key=time1",
    followers: 67000,
    verified: false,
    bio: "Time management coach",
  },
]

const hashtags = [
  { tag: "productivity", posts: 12300, trending: true },
  { tag: "learning", posts: 8700, trending: true },
  { tag: "motivation", posts: 15200, trending: false },
  { tag: "studytips", posts: 5400, trending: true },
  { tag: "habits", posts: 9100, trending: false },
  { tag: "focus", posts: 6800, trending: false },
  { tag: "memory", posts: 4200, trending: false },
  { tag: "timemanagement", posts: 7500, trending: false },
  { tag: "mindset", posts: 11200, trending: true },
  { tag: "success", posts: 9800, trending: false },
]

const audioTracks = [
  { id: "1", name: "Upbeat Motivation", artist: "AudioLibrary", uses: 1240, duration: "0:30" },
  { id: "2", name: "Focus Flow", artist: "StudyBeats", uses: 890, duration: "1:00" },
  { id: "3", name: "Morning Energy", artist: "MotivationMusic", uses: 2100, duration: "0:45" },
  { id: "4", name: "Deep Work Ambient", artist: "ProductivitySounds", uses: 670, duration: "2:00" },
  { id: "5", name: "Success Vibes", artist: "WinningTunes", uses: 1560, duration: "0:35" },
]

const locations = [
  { id: "1", name: "San Francisco, CA", posts: 3400, country: "United States" },
  { id: "2", name: "New York, NY", posts: 5600, country: "United States" },
  { id: "3", name: "London, UK", posts: 2800, country: "United Kingdom" },
  { id: "4", name: "Tokyo, Japan", posts: 1900, country: "Japan" },
  { id: "5", name: "Berlin, Germany", posts: 1200, country: "Germany" },
]

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const query = searchParams.get("q")?.toLowerCase() || ""
  const type = searchParams.get("type") || "all"

  if (!query) {
    return NextResponse.json({
      users: [],
      hashtags: [],
      audio: [],
      locations: [],
      videos: [],
    })
  }

  const results: any = {}

  if (type === "all" || type === "users") {
    results.users = users
      .filter(
        (user) =>
          user.username.toLowerCase().includes(query) ||
          user.displayName.toLowerCase().includes(query) ||
          user.bio.toLowerCase().includes(query),
      )
      .slice(0, 10)
  }

  if (type === "all" || type === "hashtags") {
    results.hashtags = hashtags.filter((hashtag) => hashtag.tag.toLowerCase().includes(query)).slice(0, 10)
  }

  if (type === "all" || type === "audio") {
    results.audio = audioTracks
      .filter((track) => track.name.toLowerCase().includes(query) || track.artist.toLowerCase().includes(query))
      .slice(0, 10)
  }

  if (type === "all" || type === "locations") {
    results.locations = locations
      .filter(
        (location) => location.name.toLowerCase().includes(query) || location.country.toLowerCase().includes(query),
      )
      .slice(0, 10)
  }

  // Mock video search results
  if (type === "all" || type === "videos") {
    results.videos = [
      {
        id: 1,
        title: "5 Productivity Hacks That Actually Work",
        creator: { username: "alex_learns", displayName: "Alex Johnson" },
        views: 125000,
        thumbnail: "/placeholder.svg?key=thumb1",
      },
      {
        id: 2,
        title: "Morning Motivation Boost",
        creator: { username: "sarah_codes", displayName: "Sarah Chen" },
        views: 89000,
        thumbnail: "/placeholder.svg?key=thumb2",
      },
    ]
      .filter(
        (video) =>
          video.title.toLowerCase().includes(query) ||
          video.creator.username.toLowerCase().includes(query) ||
          video.creator.displayName.toLowerCase().includes(query),
      )
      .slice(0, 10)
  }

  return NextResponse.json(results)
}
