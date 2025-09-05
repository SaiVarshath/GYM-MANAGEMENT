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
    try {
      const [usersSnap, customersSnap, gymsSnap] = await Promise.all([
        getDocs(collection(db, 'users')),
        getDocs(collection(db, 'customers')),
        getDocs(collection(db, 'gyms')),
      ]);

      let usersData: User[], customersData: Customer[], gymsData: Gym[];

      // Seed initial data if collections are empty
      if (usersSnap.empty || customersSnap.empty || gymsSnap.empty) {
        // Clear collections to ensure a clean seed
        const collections = ['users', 'customers', 'gyms'];
        for (const coll of collections) {
            const snap = await getDocs(collection(db, coll));
            for (const docSnap of snap.docs) {
                await deleteDoc(doc(db, coll, docSnap.id));
            }
        }
        
        for (const user of mockUsers) {
          const { ...userData } = user;
          await addDoc(collection(db, 'users'), userData);
        }
        for (const customer of mockCustomers) {
          const { id, ...customerData } = customer;
          await setDoc(doc(db, 'customers', id), customerData);
        }
        for (const gym of mockGyms) {
          const { id, ...gymData } = gym;
          await setDoc(doc(db, 'gyms', id), gymData);
        }
        
        // Use mock data directly for the initial state
        usersData = mockUsers;
        customersData = mockCustomers;
        gymsData = mockGyms;
      } else {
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
      }

      setUsers(usersData);
      setCustomers(customersData);
      setGyms(gymsData);

      // NOW that data is loaded, check for logged in user
      const userString = localStorage.getItem('user');
      if (userString) {
        const parsedUser: User = JSON.parse(userString);
        const userGym = gymsData.find(g => g.id === parsedUser.gymId);

        if (parsedUser.role === 'customer') {
          const customerData = customersData.find(c => c.username === parsedUser.username);
          setUser({ ...parsedUser, customerData, gym: userGym });
        } else {
          setUser({ ...parsedUser, gym: userGym });
        }
      } else {
          if (router) {
            router.replace('/login');
          }
      }
    } catch (e) {
      console.error("Error fetching data: ", e);
      if (router) {
         router.replace('/login')
      }
    } finally {
        setLoading(false);
    }
  }, [router]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);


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
    const customerToDelete = customers.find(c => c.id === customerId);
    if (!customerToDelete) return;

    await deleteDoc(doc(db, 'customers', customerId));
    // Also delete the corresponding user login
    const userToDelete = users.find(u => u.username === customerToDelete.username);
    if (userToDelete && userToDelete.id) {
      await deleteDoc(doc(db, 'users', userToDelete.id));
    }
    await fetchData();
  }


  return { user, logout, updateUserInMockData, updateCustomerPlan, customers, setCustomers: setCustomers, users, setUsers, gyms, setGyms, loading, fetchData, deleteCustomer }
}
