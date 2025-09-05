
'use client';

import { AppHeader } from '@/components/shared/header';
import { CustomerForm } from './components/customer-form';
import AuthWrapper from '@/components/auth-wrapper';
import { useAuth } from '@/hooks/use-auth';
import {
  Customer,
  attendanceRecords as initialAttendance,
  AttendanceRecord,
  User,
} from '@/lib/mock-data';
import { useState, useMemo, useCallback, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { CustomerTable } from './components/customer-table';
import { AttendanceManager } from './components/attendance-manager';
import { useToast } from '@/hooks/use-toast';
import { differenceInDays } from 'date-fns';
import { addDoc, collection, doc, setDoc, updateDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { Dumbbell } from 'lucide-react';

export default function DashboardPage() {
  return (
    <AuthWrapper allowedRoles={['admin', 'developer']}>
      <div className="flex min-h-screen flex-col">
        <AppHeader />
        <AdminDashboard />
      </div>
    </AuthWrapper>
  );
}

function AdminDashboard() {
  const { user, customers, setCustomers, users, setUsers, loading, fetchData, deleteCustomer } = useAuth();
  const { toast } = useToast();
  const [attendanceRecords, setAttendanceRecords] =
    useState<AttendanceRecord[]>(initialAttendance);
  const [showCustomerList, setShowCustomerList] = useState(false);

  const gymCustomers = useMemo(() => {
    return customers.filter((c) => c.gymId === user?.gymId);
  }, [customers, user?.gymId]);

  useEffect(() => {
    gymCustomers.forEach(customer => {
      const daysRemaining = differenceInDays(customer.endDate, new Date());
      if (daysRemaining >= 0 && daysRemaining <= 5) {
        toast({
          title: 'Plan Expiry-Alert',
          description: `${customer.name}'s plan is expiring in ${daysRemaining + 1} day(s).`,
          variant: 'destructive',
        });
      }
    });
  }, [gymCustomers, toast]);

  const handleCustomerSubmit = useCallback(async (customerData: Partial<Customer>, isNew: boolean) => {
    if (isNew) {
      if (!customerData.password) {
        toast({
          variant: 'destructive',
          title: 'Error',
          description: 'Password is required for new customers.',
        });
        return;
      }

      try {
        const { id, password, ...newCustomerData } = customerData;
        const docRef = await addDoc(collection(db, "customers"), newCustomerData);
        
        const newUser: Omit<User, 'id'> = {
          username: customerData.username!,
          password: customerData.password,
          role: 'customer',
          gymId: customerData.gymId,
        }
        await addDoc(collection(db, 'users'), newUser);
        
        await fetchData();
        toast({
          title: 'Customer Added',
          description: `${customerData.name} has been added to the system.`,
        });
      } catch (error) {
        console.error("Error adding document: ", error);
        toast({ variant: 'destructive', title: 'Error', description: 'Could not add customer.' });
      }

    } else {
      // Update existing customer
      if (customerData.id) {
         try {
            const { id, password, ...updatedCustomerData } = customerData;
            const customerDocRef = doc(db, 'customers', id);
            await updateDoc(customerDocRef, updatedCustomerData);

            if(password) {
                const userToUpdate = users.find(u => u.username === customerData.username);
                if (userToUpdate && userToUpdate.id) {
                    const userDocRef = doc(db, 'users', userToUpdate.id);
                    await updateDoc(userDocRef, { password });
                }
            }
            await fetchData();
            toast({
                title: 'Customer Updated',
                description: `${customerData.name}'s details have been updated.`,
            });
         } catch (error) {
            console.error("Error updating document: ", error);
            toast({ variant: 'destructive', title: 'Error', description: 'Could not update customer.' });
         }
      }
    }
  }, [fetchData, toast, users]);

  const handleAttendanceSubmit = (records: AttendanceRecord[]) => {
    setAttendanceRecords(prev => {
        const updatedRecords = [...prev];
        records.forEach(newRecord => {
            const index = updatedRecords.findIndex(r => r.customerId === newRecord.customerId && r.date.toDateString() === newRecord.date.toDateString());
            if (index !== -1) {
                updatedRecords[index] = newRecord;
            } else {
                updatedRecords.push(newRecord);
            }
        });
        return updatedRecords;
    });
    toast({
      title: 'Attendance Updated',
      description: `Attendance has been successfully recorded.`,
    });
  };

  if (loading || !user) {
    return (
        <div className="flex h-screen w-full items-center justify-center bg-background">
          <div className="flex flex-col items-center gap-4">
            <Dumbbell className="h-12 w-12 animate-spin text-primary" />
            <p className="text-muted-foreground">Loading Dashboard...</p>
          </div>
        </div>
      );
  }

  return (
    <main className="flex-1 p-4 md:p-8 lg:p-10">
      <div className="container mx-auto">
        <h1 className="text-3xl font-bold tracking-tight mb-2">
          Admin Dashboard
        </h1>
        <p className="text-muted-foreground mb-8">
          Manage customers, attendance, and details for {user.gym?.name}.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
             <CustomerForm onSubmit={handleCustomerSubmit} />
          </div>
          <div className="lg:col-span-2">
            <AttendanceManager customers={gymCustomers} onSubmit={handleAttendanceSubmit} />
          </div>
        </div>

        <div className="text-center my-8">
          <Button onClick={() => setShowCustomerList((prev) => !prev)}>
            {showCustomerList ? 'Hide Customer Details' : 'View Customer Details'}
          </Button>
        </div>

        {showCustomerList && (
          <CustomerTable 
            customers={gymCustomers} 
            setCustomers={setCustomers} 
            attendanceRecords={attendanceRecords}
            setAttendanceRecords={setAttendanceRecords}
            onUpdateCustomer={handleCustomerSubmit}
            onDeleteCustomer={deleteCustomer}
          />
        )}
      </div>
    </main>
  );
}
