type User = {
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
  creator: User
  likes: number
  comments: number
  shares: number
  description?: string
  hashtags?: string[]
  isLiked?: boolean
  isFollowing?: boolean
  viewCount?: number
  createdAt?: string
}

type UserInteraction = {
  videoId: string | number
  liked: boolean
  viewed: boolean
  shared?: boolean
  watchTime?: number
  timestamp: number
}

type UserPreferences = {
  likedTopics: Record<string, number>
  followedCreators: string[]
  likedHashtags: Record<string, number>
  interactions: UserInteraction[]
}

export class DiscoveryAlgorithm {
  private static INTERACTION_WEIGHTS = {
    LIKE: 3,
    SHARE: 2,
    COMMENT: 2,
    VIEW: 1,
    FOLLOW: 4,
  }

  private static RECENCY_DECAY = 0.1 // How much recent interactions matter more

  static getPersonalizedFeed(allVideos: Video[], userPreferences: UserPreferences, currentUserId?: string): Video[] {
    if (!currentUserId || !userPreferences.interactions.length) {
      // Return trending/popular content for new users
      return this.getTrendingFeed(allVideos)
    }

    const scoredVideos = allVideos.map((video) => ({
      video,
      score: this.calculateVideoScore(video, userPreferences),
    }))

    // Sort by score and add some randomization to avoid echo chambers
    return scoredVideos
      .sort((a, b) => {
        const scoreDiff = b.score - a.score
        // Add small random factor to prevent identical feeds
        const randomFactor = (Math.random() - 0.5) * 0.1
        return scoreDiff + randomFactor
      })
      .map((item) => item.video)
  }

  static getFollowingFeed(allVideos: Video[], userPreferences: UserPreferences): Video[] {
    return allVideos
      .filter((video) => userPreferences.followedCreators.includes(video.creator.id))
      .sort((a, b) => {
        // Sort by engagement and recency
        const engagementA = a.likes + a.comments + a.shares
        const engagementB = b.likes + b.comments + b.shares
        return engagementB - engagementA
      })
  }

  static getTrendingFeed(allVideos: Video[]): Video[] {
    return allVideos.sort((a, b) => {
      // Simple trending algorithm based on engagement
      const scoreA = a.likes * 1 + a.comments * 2 + a.shares * 3
      const scoreB = b.likes * 1 + b.comments * 2 + b.shares * 3
      return scoreB - scoreA
    })
  }

  private static calculateVideoScore(video: Video, preferences: UserPreferences): number {
    let score = 0

    // Topic preference scoring
    if (video.topic && preferences.likedTopics[video.topic]) {
      score += preferences.likedTopics[video.topic] * 2
    }

    // Creator following bonus
    if (preferences.followedCreators.includes(video.creator.id)) {
      score += this.INTERACTION_WEIGHTS.FOLLOW
    }

    // Hashtag preference scoring
    if (video.hashtags) {
      video.hashtags.forEach((tag) => {
        if (preferences.likedHashtags[tag]) {
          score += preferences.likedHashtags[tag] * 1.5
        }
      })
    }

    // Base engagement score
    const engagementScore = (video.likes * 0.1 + video.comments * 0.2 + video.shares * 0.3) / 100
    score += engagementScore

    // Diversity bonus (slight preference for content from different creators)
    const recentCreatorInteractions = preferences.interactions.slice(-10).filter((i) => i.liked).length

    if (recentCreatorInteractions < 3) {
      score += 0.5 // Encourage diversity
    }

    return Math.max(0, score)
  }

  static updateUserPreferences(
    preferences: UserPreferences,
    interaction: UserInteraction,
    video: Video,
  ): UserPreferences {
    const updated = { ...preferences }

    // Add interaction
    updated.interactions = [...updated.interactions, interaction].slice(-100) // Keep last 100

    // Update topic preferences
    if (video.topic) {
      updated.likedTopics = { ...updated.likedTopics }
      const weight = interaction.liked ? 1 : -0.2
      updated.likedTopics[video.topic] = (updated.likedTopics[video.topic] || 0) + weight
    }

    // Update hashtag preferences
    if (video.hashtags && interaction.liked) {
      updated.likedHashtags = { ...updated.likedHashtags }
      video.hashtags.forEach((tag) => {
        updated.likedHashtags[tag] = (updated.likedHashtags[tag] || 0) + 0.5
      })
    }

    return updated
  }
}
