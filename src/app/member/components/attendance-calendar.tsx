'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Calendar } from '@/components/ui/calendar';
import type { AttendanceRecord } from '@/lib/mock-data';
import { Badge } from '@/components/ui/badge';
import { useState } from 'react';
import { format } from 'date-fns';

type AttendanceCalendarProps = {
  attendanceRecords: AttendanceRecord[];
};

export function AttendanceCalendar({
  attendanceRecords,
}: AttendanceCalendarProps) {
  const [date, setDate] = useState<Date | undefined>(new Date());

  const presentDays = attendanceRecords
    .filter((r) => r.status === 'present')
    .map((r) => r.date);

  const absentDays = attendanceRecords
    .filter((r) => r.status === 'absent')
    .map((r) => r.date);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Your Attendance</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col items-center">
        <Calendar
          mode="single"
          selected={date}
          onSelect={setDate}
          className="rounded-md border"
          modifiers={{
            present: presentDays,
            absent: absentDays,
          }}
          modifiersStyles={{
            present: {
              color: 'white',
              backgroundColor: '#22c55e', // green-500
            },
            absent: {
              color: 'white',
              backgroundColor: '#ef4444', // red-500
            },
          }}
        />
        <div className="mt-4 flex gap-4">
          <div className="flex items-center gap-2">
            <Badge className="bg-green-500 hover:bg-green-500" />
            <span>Present</span>
          </div>
          <div className="flex items-center gap-2">
            <Badge className="bg-red-500 hover:bg-red-500" />
            <span>Absent</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
