'use client'

import { useState } from 'react'
import {
  startOfMonth,
  endOfMonth,
  eachDayOfInterval,
  format,
  isSameDay,
  isToday,
} from 'date-fns'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { type Customer, type AttendanceRecord } from '@/lib/mock-data'

type MonthlyAttendanceProps = {
  customer: Customer
  records: AttendanceRecord[]
  setRecords: React.Dispatch<React.SetStateAction<AttendanceRecord[]>>
}

export function MonthlyAttendance({
  customer,
  records,
  setRecords,
}: MonthlyAttendanceProps) {
  const [currentDate, setCurrentDate] = useState(new Date())
  const monthStart = startOfMonth(currentDate)
  const monthEnd = endOfMonth(currentDate)
  const daysInMonth = eachDayOfInterval({ start: monthStart, end: monthEnd })

  const getStatusForDate = (date: Date) => {
    const record = records.find((r) => isSameDay(r.date, date))
    return record?.status
  }

  const handleStatusChange = (date: Date, status: 'present' | 'absent') => {
    setRecords((prev) => {
      const existingRecordIndex = prev.findIndex(
        (r) =>
          r.customerId === customer.id && isSameDay(r.date, date)
      )

      if (existingRecordIndex !== -1) {
        // Update existing record
        const updatedRecords = [...prev]
        const currentStatus = updatedRecords[existingRecordIndex].status;
        if (currentStatus === status) {
          // If clicking the same status, remove the record (mark as not recorded)
          updatedRecords.splice(existingRecordIndex, 1);
        } else {
          updatedRecords[existingRecordIndex] = { ...updatedRecords[existingRecordIndex], status }
        }
        return updatedRecords

      } else {
        // Add new record
        return [...prev, { customerId: customer.id, date, status }]
      }
    })
  }

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-4 gap-2 text-center text-sm font-medium text-muted-foreground">
        <div>Date</div>
        <div>Status</div>
        <div className="col-span-2">Actions</div>
      </div>
      <div className="space-y-2 max-h-96 overflow-y-auto pr-2">
        {daysInMonth.map((day) => {
          const status = getStatusForDate(day)
          return (
            <div
              key={day.toString()}
              className="grid grid-cols-4 items-center gap-2 text-sm p-2 rounded-md border"
            >
              <div className={isToday(day) ? 'font-bold' : ''}>
                {format(day, 'MMM d, eee')}
              </div>
              <div>
                {status ? (
                  <Badge
                    variant={status === 'present' ? 'default' : 'destructive'}
                    className={`${status === 'present' ? 'bg-green-500' : ''}`}
                  >
                    {status}
                  </Badge>
                ) : (
                  <span className="text-muted-foreground">-</span>
                )}
              </div>
              <div className="col-span-2 flex gap-2 justify-end">
                <Button
                  size="sm"
                  variant="outline"
                  className="bg-green-100 text-green-800 hover:bg-green-200"
                  onClick={() => handleStatusChange(day, 'present')}
                >
                  Present
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  className="bg-red-100 text-red-800 hover:bg-red-200"
                  onClick={() => handleStatusChange(day, 'absent')}
                >
                  Absent
                </Button>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
