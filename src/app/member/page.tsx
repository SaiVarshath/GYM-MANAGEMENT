'use client'

import { AppHeader } from "@/components/shared/header"
import AuthWrapper from "@/components/auth-wrapper"
import { useAuth } from "@/hooks/use-auth"
import { AttendanceStreak } from "./components/attendance-streak"
import { BillingDetails } from "./components/billing-details"
import { WorkoutShowcase } from "./components/workout-showcase"
import { AttendanceCalendar } from "./components/attendance-calendar"
import { attendanceRecords as initialAttendance, customers as initialCustomers } from "@/lib/mock-data"
import { useMemo, useState, useEffect } from "react"
import { differenceInDays } from "date-fns"
import { useToast } from "@/hooks/use-toast"

export default function MemberPage() {
  return (
    <AuthWrapper allowedRoles={['customer']}>
      <div className="flex min-h-screen flex-col">
        <AppHeader />
        <MemberDashboard />
      </div>
    </AuthWrapper>
  )
}

function MemberDashboard() {
  const { user } = useAuth();
  const { toast } = useToast();
  // We use local state for customers and attendance that can be updated
  const [customers, setCustomers] = useState(initialCustomers);
  const [attendanceRecords, setAttendanceRecords] = useState(initialAttendance);

  const customerData = useMemo(() => {
    return customers.find(c => c.username === user?.username);
  }, [customers, user?.username]);

  const customerAttendance = useMemo(() => {
    if (!customerData) return [];
    return attendanceRecords.filter(rec => rec.customerId === customerData.id);
  }, [customerData, attendanceRecords]);

  useEffect(() => {
    if (customerData) {
      const daysRemaining = differenceInDays(customerData.endDate, new Date());
       if (daysRemaining >= 0 && daysRemaining <= 5) {
        toast({
          title: 'Plan Expiry-Alert',
          description: `Your plan is expiring in ${daysRemaining + 1} day(s).`,
          variant: 'destructive',
        });
      }
    }
  }, [customerData, toast]);


  if (!user || !customerData) {
    return (
        <div className="flex-1 flex items-center justify-center">
            <p>Loading member data...</p>
        </div>
    )
  }

  return (
    <main className="flex-1 p-4 md:p-8 lg:p-10">
      <div className="container mx-auto">
        <h1 className="text-3xl font-bold tracking-tight mb-2">Welcome, {customerData.name}!</h1>
        <p className="text-muted-foreground mb-8">Here's your fitness journey at a glance. Keep up the great work!</p>
        
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          <div className="lg:col-span-1">
            <AttendanceStreak attendanceRecords={customerAttendance} />
          </div>
          <div className="lg:col-span-2">
            <BillingDetails customer={customerData} />
          </div>
          <div className="md:col-span-2 lg:col-span-3">
             <AttendanceCalendar attendanceRecords={customerAttendance} />
          </div>
          <div className="md:col-span-2 lg:col-span-3">
            <WorkoutShowcase />
          </div>
        </div>
      </div>
    </main>
  )
}
