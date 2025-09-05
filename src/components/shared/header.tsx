'use client'

import { Button } from "@/components/ui/button"
import { useAuth } from "@/hooks/use-auth"
import { Dumbbell, LogOut, UserCircle, Building } from "lucide-react"
import { DateTimeDisplay } from "./date-time-display"
import { Badge } from "../ui/badge"

export function AppHeader() {
  const { user, logout } = useAuth()

  return (
    <header className="bg-white/80 backdrop-blur-sm sticky top-0 z-40 text-black border-b">
      <div className="container mx-auto flex h-20 items-center justify-between px-4 md:px-6">
        <div className="flex items-center gap-3">
          <Dumbbell className="h-8 w-8 text-black" />
          <h1 className="text-2xl font-bold tracking-tight">Kurnool Fitness Hub</h1>
        </div>
        
        <div className="hidden md:flex">
          <DateTimeDisplay />
        </div>
        
        <div className="flex items-center gap-4">
          {user && (
            <div className="flex items-center gap-4 text-sm">
               {user.gym && (
                <div className="hidden sm:flex items-center gap-2">
                  <Building className="h-5 w-5" />
                  <span>{user.gym.name}</span>
                </div>
              )}
              <div className="flex flex-col items-end">
                <div className="flex items-center gap-2">
                  <UserCircle className="h-5 w-5" />
                  <span className="font-medium">{user.username}</span>
                </div>
                <Badge variant="secondary" className="capitalize text-xs">
                  {user.role}
                </Badge>
              </div>
            </div>
          )}
          <Button variant="ghost" size="icon" onClick={logout} aria-label="Logout" className="hover:bg-black/10">
            <LogOut className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </header>
  )
}
