'use client'

import { useState, useEffect, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import { User, Customer, Gym, users as mockUsers, customers as mockCustomers, gyms as mockGyms } from '@/lib/mock-data'
import { useToast } from './use-toast'

type AuthUser = User & { customerData?: Customer, gym?: Gym }

export function useAuth() {
  const [user, setUser] = useState<AuthUser | null>(null)
  const [loading, setLoading] = useState(true)
  const [users, setUsers] = useState<User[]>(mockUsers)
  const [customers, setCustomers] = useState<Customer[]>(mockCustomers)
  const [gyms, setGyms] = useState<Gym[]>(mockGyms)
  const router = useRouter()
  const { toast } = useToast()

  useEffect(() => {
    setLoading(true)
    const userString = localStorage.getItem('user')
    if (userString) {
      try {
        const parsedUser: User = JSON.parse(userString)
        const userGym = gyms.find(g => g.id === parsedUser.gymId)

        if (parsedUser.role === 'customer') {
          const customerData = customers.find(c => c.username === parsedUser.username);
          setUser({ ...parsedUser, customerData, gym: userGym });
        } else {
          setUser({ ...parsedUser, gym: userGym });
        }
      } catch (e) {
        // If parsing fails, logout
        logout()
      }
    } else {
       if (router) {
         router.replace('/login');
       }
    }
    setLoading(false)
  }, [router, customers, gyms])

  const logout = useCallback(() => {
    localStorage.removeItem('user')
    setUser(null)
    router.replace('/login')
  }, [router])

  const updateUserInMockData = (updatedUser: Partial<User>) => {
    setUsers(currentUsers =>
      currentUsers.map(u => (u.username === updatedUser.username ? { ...u, ...updatedUser } : u))
    );
  };
  
  const updateCustomerPlan = (customerId: string, plan: string, pricing: number) => {
    setCustomers(currentCustomers =>
      currentCustomers.map(c =>
        c.id === customerId ? { ...c, plan, pricing, startDate: new Date(), endDate: new Date(new Date().setMonth(new Date().getMonth() + 1)) } : c
      )
    );
  };

  const deleteCustomer = (customerId: string) => {
    const customerToDelete = customers.find(c => c.id === customerId);
    if (!customerToDelete) return;

    setCustomers(current => current.filter(c => c.id !== customerId));
    setUsers(current => current.filter(u => u.username !== customerToDelete.username));
    
    toast({
      title: 'Customer Deleted',
      description: 'The customer has been successfully removed.',
    })
  }

  return { user, logout, updateUserInMockData, updateCustomerPlan, customers, setCustomers, users, setUsers, gyms, setGyms, loading, deleteCustomer }
}
