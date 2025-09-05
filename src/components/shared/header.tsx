'use client'

import { Button } from "@/components/ui/button"
import { useAuth } from "@/hooks/use-auth"
import { Dumbbell, LogOut, UserCircle } from "lucide-react"

export function AppHeader() {
  const { user, logout } = useAuth()

  return (
    <header className="bg-card/80 backdrop-blur-sm sticky top-0 z-10 border-b">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
        <div className="flex items-center gap-3">
          <Dumbbell className="h-8 w-8 text-foreground" />
          <h1 className="text-2xl font-bold text-foreground tracking-tight">Fitness Hub</h1>
        </div>
        <div className="flex items-center gap-4">
          {user && (
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <UserCircle className="h-5 w-5" />
              <span>{user.username}</span>
            </div>
          )}
          <Button variant="ghost" size="icon" onClick={logout} aria-label="Logout">
            <LogOut className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </header>
  )
}
