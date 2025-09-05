'use client'

import { useState, useEffect, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import type { User, Customer } from '@/lib/mock-data'
import { customers } from '@/lib/mock-data'

type AuthUser = User & { customerData?: Customer }

export function useAuth() {
  const [user, setUser] = useState<AuthUser | null>(null)
  const router = useRouter()

  useEffect(() => {
    try {
      const userString = localStorage.getItem('user')
      if (userString) {
        const parsedUser: User = JSON.parse(userString)
        if (parsedUser.role === 'customer') {
            const customerData = customers.find(c => c.username === parsedUser.username);
            setUser({ ...parsedUser, customerData });
        } else {
            setUser(parsedUser)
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
