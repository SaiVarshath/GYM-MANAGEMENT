'use client';

import { AppHeader } from '@/components/shared/header';
import { CustomerForm } from './components/customer-form';
import AuthWrapper from '@/components/auth-wrapper';
import { useAuth } from '@/hooks/use-auth';
import {
  customers as initialCustomers,
  Customer,
  attendanceRecords as initialAttendance,
  AttendanceRecord,
  users as initialUsers,
  User,
} from '@/lib/mock-data';
import { useState, useMemo, useCallback, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { CustomerTable } from './components/customer-table';
import { AttendanceManager } from './components/attendance-manager';
import { useToast } from '@/hooks/use-toast';
import { differenceInDays } from 'date-fns';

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
  const { user, updateUserInMockData, customers, setCustomers, users, setUsers } = useAuth();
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

  const handleCustomerSubmit = useCallback((customerData: Partial<Customer>, isNew: boolean) => {
    if (isNew) {
      if (!customerData.password) {
        toast({
          variant: 'destructive',
          title: 'Error',
          description: 'Password is required for new customers.',
        });
        return;
      }
      // Add new customer
      const newCustomer: Customer = {
        id: `c${customers.length + 1}`,
        ...customerData,
      } as Customer;

      setCustomers((prev) => [...prev, newCustomer]);
      
      const newUser: User = {
        username: newCustomer.username,
        password: customerData.password,
        role: 'customer',
        gymId: newCustomer.gymId,
      }
      setUsers(prev => [...prev, newUser]);

      toast({
        title: 'Customer Added',
        description: `${newCustomer.name} has been added to the system.`,
      });
    } else {
      // Update existing customer
      setCustomers(prev => prev.map(c => c.id === customerData.id ? { ...c, ...customerData } : c));
      
      if(customerData.password) {
        const userToUpdate = users.find(u => u.username === customerData.username);
        if (userToUpdate) {
          updateUserInMockData({ ...userToUpdate, password: customerData.password });
        }
      }
      
      toast({
        title: 'Customer Updated',
        description: `${customerData.name}'s details have been updated.`,
      });
    }
  }, [customers.length, toast, updateUserInMockData, setCustomers, setUsers, users]);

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

  if (!user) {
    return <p>Loading...</p>;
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
          />
        )}
      </div>
    </main>
  );
}
