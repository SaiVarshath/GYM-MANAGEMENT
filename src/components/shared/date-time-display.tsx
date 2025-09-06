'use client'

import { useState, useEffect } from 'react';
import { format } from 'date-fns';
import { Calendar, Clock } from 'lucide-react';

export function DateTimeDisplay() {
  const [currentDateTime, setCurrentDateTime] = useState<Date | null>(null);

  useEffect(() => {
    setCurrentDateTime(new Date());
    const timer = setInterval(() => {
      setCurrentDateTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  if (!currentDateTime) {
    return (
       <div className="flex items-center gap-4 text-sm font-medium text-black p-2 rounded-lg bg-black/10 h-[36px] w-[350px]">
        {/* Placeholder to prevent layout shift */}
      </div>
    );
  }

  return (
    <div className="flex items-center gap-4 text-sm font-medium text-black p-2 rounded-lg bg-black/10">
      <div className="flex items-center gap-2">
        <Calendar className="h-4 w-4" />
        <span>{format(currentDateTime, 'eeee, MMMM do, yyyy')}</span>
      </div>
      <div className="flex items-center gap-2">
        <Clock className="h-4 w-4" />
        <span>{format(currentDateTime, 'h:mm:ss a')}</span>
      </div>
    </div>
  );
}
