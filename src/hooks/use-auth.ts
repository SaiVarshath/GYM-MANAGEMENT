'use client'

import { useState, useEffect, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import { User, Customer, Gym, customers as mockCustomers, gyms as mockGyms, users as mockUsers } from '@/lib/mock-data'

type AuthUser = User & { customerData?: Customer, gym?: Gym }

export function useAuth() {
  const [user, setUser] = useState<AuthUser | null>(null)
  const [customers, setCustomers] = useState(mockCustomers);
  const [users, setUsers] = useState(mockUsers);
  const [gyms, setGyms] = useState(mockGyms);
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
  }, [router, customers, gyms])

  const logout = useCallback(() => {
    localStorage.removeItem('user')
    setUser(null)
    router.replace('/login')
  }, [router])

  const updateUserInMockData = (updatedUser: Partial<User>) => {
    setUsers(prevUsers => {
        const userIndex = prevUsers.findIndex(u => u.username === updatedUser.username);
        if(userIndex !== -1) {
            const updatedUsers = [...prevUsers];
            updatedUsers[userIndex] = { ...updatedUsers[userIndex], ...updatedUser };
            return updatedUsers;
        }
        return prevUsers;
    });

    setCustomers(prevCustomers => {
        const customerIndex = prevCustomers.findIndex(c => c.username === updatedUser.username);
        if(customerIndex !== -1 && updatedUser.gymId) {
            const updatedCustomers = [...prevCustomers];
            updatedCustomers[customerIndex].gymId = updatedUser.gymId;
            return updatedCustomers;
        }
        return prevCustomers;
    })
  };
  
  const updateCustomerPlan = (customerId: string, plan: string, pricing: number) => {
    setCustomers(prevCustomers => {
      const customerIndex = prevCustomers.findIndex(c => c.id === customerId);
      if (customerIndex !== -1) {
        const newCustomers = [...prevCustomers];
        newCustomers[customerIndex] = {
          ...newCustomers[customerIndex],
          plan: plan as any,
          pricing: pricing,
        };
        return newCustomers;
      }
      return prevCustomers;
    });
  }


  return { user, logout, updateUserInMockData, updateCustomerPlan, customers, setCustomers, users, setUsers, gyms, setGyms }
}
