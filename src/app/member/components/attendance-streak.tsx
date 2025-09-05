'use client'

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Flame } from "lucide-react"
import { isSameDay, subDays } from "date-fns"
import { useMemo } from "react"
import type { AttendanceRecord } from "@/lib/mock-data"

type AttendanceStreakProps = {
  attendanceRecords: AttendanceRecord[]
}

const calculateStreak = (records: AttendanceRecord[]): number => {
  if (!records || records.length === 0) {
    return 0
  }
  
  const presentDates = records.filter(r => r.status === 'present').map(r => r.date);

  if (presentDates.length === 0) {
    return 0;
  }

  // Sort dates descending
  const sortedDates = [...presentDates].sort((a, b) => b.getTime() - a.getTime())

  let streak = 0
  let currentDate = new Date()

  // Check if latest attendance was today or yesterday
  if (isSameDay(sortedDates[0], currentDate) || isSameDay(sortedDates[0], subDays(currentDate, 1))) {
    streak = 1
    let lastDate = sortedDates[0]

    for (let i = 1; i < sortedDates.length; i++) {
        const expectedPreviousDay = subDays(lastDate, 1);
        if (isSameDay(sortedDates[i], expectedPreviousDay)) {
            streak++;
            lastDate = sortedDates[i];
        } else if (!isSameDay(sortedDates[i], lastDate)) { // If it's not the same day, break streak
            break;
        }
    }
  }

  return streak
}

export function AttendanceStreak({ attendanceRecords }: AttendanceStreakProps) {
  const streak = useMemo(() => calculateStreak(attendanceRecords), [attendanceRecords])

  return (
    <Card className="h-full bg-gradient-to-br from-accent/20 to-card">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Flame className="text-accent" />
          Attendance Streak
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col items-center justify-center text-center">
        <div className="text-7xl font-bold text-accent">{streak}</div>
        <p className="text-lg text-muted-foreground mt-2">
          {streak !== 1 ? 'Day Streak!' : 'Day Streak'}
        </p>
        <p className="mt-4 text-sm">
          {streak > 0 ? "Incredible consistency! Keep the fire burning." : "Let's start a new streak today!"}
        </p>
      </CardContent>
    </Card>
  )
}
