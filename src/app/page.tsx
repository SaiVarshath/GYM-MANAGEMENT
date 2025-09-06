
'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Dumbbell } from 'lucide-react'

export default function HomePage() {
  const router = useRouter()
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const userString = localStorage.getItem('user')
    if (userString) {
      try {
        const user = JSON.parse(userString)
        if (user.role === 'customer') {
          router.replace('/member')
        } else if (user.role === 'admin') {
          router.replace('/dashboard')
        } else if (user.role === 'developer') {
          router.replace('/dev-dashboard')
        } else {
          // Invalid role, clear and go to login
          localStorage.removeItem('user')
          router.replace('/login')
        }
      } catch (error) {
        // Invalid JSON in localStorage
        localStorage.removeItem('user')
        router.replace('/login')
      }
    } else {
      router.replace('/login')
    }
    // A small delay to ensure routing completes, then hide loader.
    // In a real app, you might not need this or handle it differently.
    const timer = setTimeout(() => setLoading(false), 500);
    return () => clearTimeout(timer);

  }, [router])

  return (
    <div className="flex h-screen w-full items-center justify-center bg-background">
      <div className="flex flex-col items-center gap-4">
        <Dumbbell className="h-12 w-12 animate-spin text-primary" />
        <p className="text-muted-foreground">Loading Fitness Hub...</p>
      </div>
    </div>
  )
}
