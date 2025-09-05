
'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { useToast } from '@/hooks/use-toast'
import { Dumbbell, LogIn } from 'lucide-react'
import { users } from '@/lib/mock-data'
import Image from 'next/image'

export default function LoginPage() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()
  const { toast } = useToast()

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    setTimeout(() => {
      const user = users.find((u) => u.username === username && u.password === password)

      if (user) {
        toast({
          title: 'Login Successful',
          description: `Welcome back, ${user.username}!`,
        })
        localStorage.setItem('user', JSON.stringify({ username: user.username, role: user.role, gymId: user.gymId }))
        router.push('/')
      } else {
        toast({
          variant: 'destructive',
          title: 'Login Failed',
          description: 'Invalid username or password.',
        })
        setIsLoading(false)
      }
    }, 500)
  }

  return (
     <main className="relative flex min-h-screen flex-col items-center justify-center p-4">
      <Image
        src="https://picsum.photos/1920/1080"
        alt="Kurnool Konda Reddy Fort"
        fill
        sizes="100vw"
        className="object-cover z-0"
        data-ai-hint="Kurnool Konda Reddy Fort"
      />
      <div className="absolute inset-0 bg-black/60 z-10" />

      <div className="z-20 flex flex-col items-center text-white">
        <div className="flex items-center gap-3 mb-6">
          <Dumbbell className="h-10 w-10 text-white" />
          <h1 className="text-4xl font-bold tracking-tight text-white">Kurnool Fitness Hub</h1>
        </div>
        <Card className="w-full max-w-sm shadow-2xl bg-white/10 backdrop-blur-lg border-white/20 text-white">
          <CardHeader>
            <CardTitle className="text-2xl">Login</CardTitle>
            <CardDescription className="text-gray-300">Enter your credentials to access your account.</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="username">Username</Label>
                <Input
                  id="username"
                  type="text"
                  placeholder="e.g. jayesh"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                  className="bg-white/20 border-white/30 placeholder:text-gray-400"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                   className="bg-white/20 border-white/30"
                />
              </div>
              <Button type="submit" className="w-full bg-sky-500 hover:bg-sky-600 text-white" disabled={isLoading}>
                {isLoading ? 'Logging in...' : 'Login'}
                <LogIn className="ml-2 h-4 w-4" />
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </main>
  )
}
