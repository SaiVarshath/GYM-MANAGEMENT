'use client'

import { useState, useEffect, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import {
  collection,
  getDocs,
  doc,
  updateDoc,
  addDoc,
  query,
  where,
  getDoc,
  deleteDoc,
  setDoc,
} from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { User, Customer, Gym, users as mockUsers, customers as mockCustomers, gyms as mockGyms } from '@/lib/mock-data';

type AuthUser = User & { customerData?: Customer, gym?: Gym }

export function useAuth() {
  const [user, setUser] = useState<AuthUser | null>(null)
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [gyms, setGyms] = useState<Gym[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter()

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      let usersData: User[], customersData: Customer[], gymsData: Gym[];

      const [usersSnap, customersSnap, gymsSnap] = await Promise.all([
        getDocs(collection(db, 'users')),
        getDocs(collection(db, 'customers')),
        getDocs(collection(db, 'gyms')),
      ]);

      usersData = usersSnap.docs.map(doc => ({ id: doc.id, ...doc.data() } as User));
      customersData = customersSnap.docs.map(doc => {
        const data = doc.data();
        return {
          id: doc.id,
          ...data,
          startDate: data.startDate.toDate(),
          endDate: data.endDate.toDate(),
        } as Customer;
      });
      gymsData = gymsSnap.docs.map(doc => ({ id: doc.id, ...doc.data() } as Gym));
      
      // Seed initial data if collections are empty
      if (usersSnap.empty) {
        for (const user of mockUsers) {
          const { ...userData } = user;
          await addDoc(collection(db, 'users'), userData);
        }
        usersData = mockUsers;
      }
       if (customersSnap.empty) {
        for (const customer of mockCustomers) {
          const { id, ...customerData } = customer;
          await setDoc(doc(db, 'customers', id), customerData);
        }
        customersData = mockCustomers;
      }
       if (gymsSnap.empty) {
        for (const gym of mockGyms) {
          const { id, ...gymData } = gym;
          await setDoc(doc(db, 'gyms', id), gymData);
        }
        gymsData = mockGyms;
      }

      setUsers(usersData);
      setCustomers(customersData);
      setGyms(gymsData);

    } catch (e) {
      console.error("Error fetching data: ", e);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);


  useEffect(() => {
    if (loading) return;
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
        if (router) {
            router.replace('/login')
        }
      }
    } catch (error) {
       if (router) {
         router.replace('/login')
       }
    }
  }, [router, customers, gyms, loading])

  const logout = useCallback(() => {
    localStorage.removeItem('user')
    setUser(null)
    router.replace('/login')
  }, [router])

  const updateUserInMockData = async (updatedUser: Partial<User> & { id: string }) => {
    const userDocRef = doc(db, 'users', updatedUser.id);
    await updateDoc(userDocRef, updatedUser);
    await fetchData();
  };
  
  const updateCustomerPlan = async (customerId: string, plan: string, pricing: number) => {
    const customerDocRef = doc(db, 'customers', customerId);
    await updateDoc(customerDocRef, { plan, pricing });
    await fetchData();
  };

  const deleteCustomer = async (customerId: string) => {
    await deleteDoc(doc(db, 'customers', customerId));
    // Also delete the corresponding user login
    const userToDelete = users.find(u => u.username === customers.find(c=>c.id === customerId)?.username);
    if (userToDelete && userToDelete.id) {
      await deleteDoc(doc(db, 'users', userToDelete.id));
    }
    await fetchData();
  }


  return { user, logout, updateUserInMockData, updateCustomerPlan, customers, setCustomers: setCustomers, users, setUsers, gyms, setGyms, loading, fetchData, deleteCustomer }
}
