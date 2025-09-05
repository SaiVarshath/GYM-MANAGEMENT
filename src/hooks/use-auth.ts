'use client'

import { useState, useEffect, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import { User, Customer, Gym, customers, gyms, users } from '@/lib/mock-data'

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

  const updateUserInMockData = (updatedUser: Partial<User>) => {
    const userIndex = users.findIndex(u => u.username === updatedUser.username);
    if(userIndex !== -1) {
      const customerIndex = customers.findIndex(c => c.username === updatedUser.username);
      if(customerIndex !== -1 && updatedUser.gymId) {
        customers[customerIndex].gymId = updatedUser.gymId;
      }
    }
  };
  
  const updateCustomerPlan = (customerId: string, plan: string, pricing: number) => {
    const customerIndex = customers.findIndex(c => c.id === customerId);
    if(customerIndex !== -1) {
        customers[customerIndex].plan = plan as any;
        customers[customerIndex].pricing = pricing;

        // Force a re-render by updating the user state
        setUser(prevUser => {
            if (prevUser && prevUser.customerData?.id === customerId) {
                return {
                    ...prevUser,
                    customerData: {
                        ...prevUser.customerData,
                        plan: plan as any,
                        pricing: pricing
                    }
                }
            }
            return prevUser;
        })
    }
  }


  return { user, logout, updateUserInMockData, updateCustomerPlan }
}
