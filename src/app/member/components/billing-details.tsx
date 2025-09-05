'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import type { Customer } from "@/lib/mock-data"
import { differenceInDays, format } from "date-fns"
import { CalendarDays, CircleDollarSign } from "lucide-react"

type BillingDetailsProps = {
  customer: Customer
}

export function BillingDetails({ customer }: BillingDetailsProps) {
  const totalDays = differenceInDays(customer.endDate, customer.startDate)
  const daysPassed = differenceInDays(new Date(), customer.startDate)
  const progress = totalDays > 0 ? Math.max(0, Math.min(100, (daysPassed / totalDays) * 100)) : 0

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Membership Details</CardTitle>
        <CardDescription>Your current plan and billing cycle.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex items-center gap-4">
          <CircleDollarSign className="h-8 w-8 text-muted-foreground" />
          <div>
            <p className="text-sm text-muted-foreground">Plan</p>
            <p className="font-semibold text-lg">{customer.workoutSection} - ${customer.pricing}/month</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <CalendarDays className="h-8 w-8 text-muted-foreground" />
          <div>
            <p className="text-sm text-muted-foreground">Billing Cycle</p>
            <p className="font-semibold">{format(customer.startDate, 'MMM d, yyyy')} - {format(customer.endDate, 'MMM d, yyyy')}</p>
          </div>
        </div>
        <div>
          <Progress value={progress} className="w-full h-3" />
          <p className="text-sm text-muted-foreground mt-2 text-right">{Math.max(0, totalDays-daysPassed)} days remaining</p>
        </div>
      </CardContent>
    </Card>
  )
}
