'use client'

import { useState, useEffect, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import type { User, Customer, Gym } from '@/lib/mock-data'
import { customers, gyms } from '@/lib/mock-data'

type AuthUser = User & { customerData?: Customer, gym?: Gym }

export function useAuth() {
  const [user, setUser] = useState<AuthUser | null>(null)
  const router = useRouter()

  useEffect(() => {
    try {
      const userString = localStorage.getItem('user')
      if (userString) {
        const parsedUser: User = JSON.parse(userString)
        const userGym = gyms.find(g => g.id === parsedUser.gymId);

        if (parsedUser.role === 'customer') {
            const customerData = customers.find(c => c.username === parsedUser.username);
            setUser({ ...parsedUser, customerData, gym: userGym });
        } else {
            setUser({ ...parsedUser, gym: userGym })
        }
      } else {
        router.replace('/login')
      }
    } catch (error) {
      // Handle case where localStorage is not available or data is corrupt
      router.replace('/login')
    }
  }, [router])

  const logout = useCallback(() => {
    localStorage.removeItem('user')
    setUser(null)
    router.replace('/login')
  }, [router])

  return { user, logout }
}
