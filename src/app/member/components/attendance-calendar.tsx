'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Calendar } from '@/components/ui/calendar';
import type { AttendanceRecord } from '@/lib/mock-data';
import { Badge } from '@/components/ui/badge';
import { useState } from 'react';
import { addMonths, format, startOfMonth, subMonths } from 'date-fns';
import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight } from 'lucide-react';

type AttendanceCalendarProps = {
  attendanceRecords: AttendanceRecord[];
};

export function AttendanceCalendar({
  attendanceRecords,
}: AttendanceCalendarProps) {
  const [currentMonth, setCurrentMonth] = useState(startOfMonth(new Date()));

  const presentDays = attendanceRecords
    .filter((r) => r.status === 'present')
    .map((r) => r.date);

  const absentDays = attendanceRecords
    .filter((r) => r.status === 'absent')
    .map((r) => r.date);

  return (
    <Card>
      <CardHeader>
        <div className="flex justify-between items-center">
          <div>
            <CardTitle>Your Attendance</CardTitle>
            <CardDescription>{format(currentMonth, 'MMMM yyyy')}</CardDescription>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="icon" onClick={() => setCurrentMonth(subMonths(currentMonth, 1))}>
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="icon" onClick={() => setCurrentMonth(addMonths(currentMonth, 1))}>
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent className="flex flex-col items-center">
        <Calendar
          month={currentMonth}
          onMonthChange={setCurrentMonth}
          mode="multiple"
          selected={[...presentDays, ...absentDays]}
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
          components={{
             Day: ({ date, displayMonth }) => {
              if (displayMonth.getMonth() !== date.getMonth()) {
                return <div />;
              }
              const isPresent = presentDays.some(d => d.toDateString() === date.toDateString());
              const isAbsent = absentDays.some(d => d.toDateString() === date.toDateString());
              
              let dayClass = "h-9 w-9 p-0 font-normal flex items-center justify-center rounded-full";
              if(isPresent) dayClass += " bg-green-500 text-white";
              else if(isAbsent) dayClass += " bg-red-500 text-white";

              return <div className={dayClass}>{format(date, 'd')}</div>;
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
