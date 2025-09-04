"use client"

import { createContext, useContext, useEffect, useState, type ReactNode } from "react"

type User = {
  id: string
  username: string
  displayName: string
  avatar?: string
  bio?: string
  followers: number
  following: number
  verified?: boolean
}

type AuthContextType = {
  user: User | null
  login: (username: string, password: string) => Promise<boolean>
  signup: (username: string, displayName: string, password: string) => Promise<boolean>
  logout: () => void
  updateProfile: (updates: Partial<User>) => void
  isLoading: boolean
}

const AuthContext = createContext<AuthContextType | null>(null)

const USERS_KEY = "glintly:users"
const CURRENT_USER_KEY = "glintly:currentUser"

// Mock users for demo
const mockUsers: User[] = [
  {
    id: "1",
    username: "alex_learns",
    displayName: "Alex Johnson",
    avatar: "/diverse-group.png",
    bio: "Learning enthusiast 📚 Sharing knowledge daily",
    followers: 1250,
    following: 340,
    verified: true,
  },
  {
    id: "2",
    username: "sarah_codes",
    displayName: "Sarah Chen",
    avatar: "/developer-working.png",
    bio: "Full-stack developer | Tech educator",
    followers: 890,
    following: 120,
  },
]

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Initialize mock users if not exists
    if (typeof window !== "undefined") {
      const existingUsers = localStorage.getItem(USERS_KEY)
      if (!existingUsers) {
        localStorage.setItem(USERS_KEY, JSON.stringify(mockUsers))
      }

      // Check for current user
      const currentUserId = localStorage.getItem(CURRENT_USER_KEY)
      if (currentUserId) {
        const users = JSON.parse(localStorage.getItem(USERS_KEY) || "[]")
        const foundUser = users.find((u: User) => u.id === currentUserId)
        if (foundUser) {
          setUser(foundUser)
        }
      }
    }
    setIsLoading(false)
  }, [])

  const login = async (username: string, password: string): Promise<boolean> => {
    if (typeof window === "undefined") return false

    const users = JSON.parse(localStorage.getItem(USERS_KEY) || "[]")
    const foundUser = users.find((u: User) => u.username === username)

    if (foundUser) {
      setUser(foundUser)
      localStorage.setItem(CURRENT_USER_KEY, foundUser.id)
      return true
    }
    return false
  }

  const signup = async (username: string, displayName: string, password: string): Promise<boolean> => {
    if (typeof window === "undefined") return false

    const users = JSON.parse(localStorage.getItem(USERS_KEY) || "[]")
    const exists = users.find((u: User) => u.username === username)

    if (exists) return false

    const newUser: User = {
      id: Date.now().toString(),
      username,
      displayName,
      bio: "",
      followers: 0,
      following: 0,
    }

    users.push(newUser)
    localStorage.setItem(USERS_KEY, JSON.stringify(users))
    setUser(newUser)
    localStorage.setItem(CURRENT_USER_KEY, newUser.id)
    return true
  }

  const logout = () => {
    setUser(null)
    if (typeof window !== "undefined") {
      localStorage.removeItem(CURRENT_USER_KEY)
    }
  }

  const updateProfile = (updates: Partial<User>) => {
    if (!user || typeof window === "undefined") return

    const updatedUser = { ...user, ...updates }
    setUser(updatedUser)

    const users = JSON.parse(localStorage.getItem(USERS_KEY) || "[]")
    const userIndex = users.findIndex((u: User) => u.id === user.id)
    if (userIndex !== -1) {
      users[userIndex] = updatedUser
      localStorage.setItem(USERS_KEY, JSON.stringify(users))
    }
  }

  return (
    <AuthContext.Provider value={{ user, login, signup, logout, updateProfile, isLoading }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider")
  }
  return context
}
