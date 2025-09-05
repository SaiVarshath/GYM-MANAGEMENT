'use client'

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Flame } from "lucide-react"
import { isSameDay, subDays } from "date-fns"
import { useMemo } from "react"

type AttendanceStreakProps = {
  attendance: Date[]
}

const calculateStreak = (attendance: Date[]): number => {
  if (!attendance || attendance.length === 0) {
    return 0
  }

  // Sort dates descending
  const sortedDates = [...attendance].sort((a, b) => b.getTime() - a.getTime())

  let streak = 0
  let currentDate = new Date()

  // Check for today or yesterday to start the streak count
  if (isSameDay(sortedDates[0], currentDate) || isSameDay(sortedDates[0], subDays(currentDate, 1))) {
    if (isSameDay(sortedDates[0], currentDate)) {
        streak = 1;
        currentDate = subDays(currentDate, 1);
    } else { // It was yesterday
        streak = 1;
        currentDate = subDays(sortedDates[0], 1);
    }

    for (let i = 1; i < sortedDates.length; i++) {
      if (isSameDay(sortedDates[i], currentDate)) {
        streak++
        currentDate = subDays(currentDate, 1)
      } else {
        break // Streak is broken
      }
    }
  }

  return streak
}

export function AttendanceStreak({ attendance }: AttendanceStreakProps) {
  const streak = useMemo(() => calculateStreak(attendance), [attendance])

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
          {streak > 1 ? 'Day Streak!' : 'Day Streak'}
        </p>
        <p className="mt-4 text-sm">
          {streak > 0 ? "Incredible consistency! Keep the fire burning." : "Let's start a new streak today!"}
        </p>
      </CardContent>
    </Card>
  )
}
