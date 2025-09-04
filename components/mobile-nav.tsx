"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Home, PlaySquare, Newspaper, User, Bell, Plus, Compass } from "lucide-react"
import { cn } from "@/lib/utils"
import { useAuth } from "@/lib/auth-context"
import { motion } from "framer-motion"
import { Badge } from "@/components/ui/badge"

export function MobileNav() {
  const pathname = usePathname()
  const { user } = useAuth()

  const items = [
    { href: "/", label: "Home", icon: Home },
    { href: "/learning-flow", label: "Learn", icon: PlaySquare },
    { href: "/explore", label: "Explore", icon: Compass },
    { href: "/ai-news", label: "News", icon: Newspaper },
    ...(user
      ? [
          { href: "/notifications", label: "Alerts", icon: Bell, badge: 3 },
          { href: "/profile", label: "Profile", icon: User },
        ]
      : [{ href: "/login", label: "Login", icon: User }]),
  ]

  return (
    <motion.nav
      className="fixed inset-x-0 bottom-0 z-40 border-t bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 md:hidden"
      role="navigation"
      aria-label="Primary mobile"
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
    >
      <ul className="mx-auto flex max-w-xl items-center justify-around px-2 py-2">
        {items.map(({ href, label, icon: Icon, badge }, index) => {
          const active = pathname === href
          return (
            <motion.li
              key={href}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Link
                href={href}
                className={cn(
                  "flex flex-col items-center gap-1 rounded-md px-3 py-1 text-xs relative",
                  active ? "text-primary" : "text-muted-foreground hover:text-foreground",
                )}
                aria-current={active ? "page" : undefined}
              >
                <motion.div className="relative" whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                  <Icon className={cn("h-5 w-5", active && "text-primary")} aria-hidden="true" />
                  {badge && badge > 0 && (
                    <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="absolute -top-1 -right-1">
                      <Badge variant="destructive" className="h-4 w-4 p-0 flex items-center justify-center text-xs">
                        {badge}
                      </Badge>
                    </motion.div>
                  )}
                </motion.div>
                <motion.span
                  className="leading-4"
                  animate={{
                    color: active ? "hsl(var(--primary))" : "hsl(var(--muted-foreground))",
                  }}
                  transition={{ duration: 0.2 }}
                >
                  {label}
                </motion.span>
                {active && (
                  <motion.div
                    className="absolute -top-1 left-1/2 w-1 h-1 bg-primary rounded-full"
                    layoutId="mobileActiveTab"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    style={{ x: "-50%" }}
                  />
                )}
              </Link>
            </motion.li>
          )
        })}
      </ul>

      {user && (
        <motion.div
          className="absolute right-4 -top-6"
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 20, delay: 0.5 }}
        >
          <motion.button
            className="w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center shadow-lg"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            whileHover={{
              boxShadow: "0 8px 25px rgba(139, 92, 246, 0.4)",
            }}
          >
            <Plus className="h-6 w-6" />
          </motion.button>
        </motion.div>
      )}
    </motion.nav>
  )
}
