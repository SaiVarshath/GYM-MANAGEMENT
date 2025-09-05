'use client'

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Customer, AttendanceRecord } from '@/lib/mock-data';

type AttendanceManagerProps = {
  customers: Customer[];
  onSubmit: (records: AttendanceRecord[]) => void;
};

export function AttendanceManager({ customers, onSubmit }: AttendanceManagerProps) {
  const [attendance, setAttendance] = useState<Record<string, 'present' | 'absent'>>({});

  const handleCheckboxChange = (customerId: string, checked: boolean) => {
    setAttendance(prev => ({
      ...prev,
      [customerId]: checked ? 'present' : 'absent',
    }));
  };

  const handleSubmit = () => {
    const today = new Date();
    today.setHours(0, 0, 0, 0); 
    
    const records: AttendanceRecord[] = Object.entries(attendance).map(([customerId, status]) => ({
        customerId,
        date: today,
        status,
    }));
    
    onSubmit(records);
    setAttendance({});
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Daily Attendance</CardTitle>
        <CardDescription>Mark attendance for today.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4 max-h-96 overflow-y-auto pr-2">
          {customers.map((customer, index) => (
            <div key={`${customer.id}-${index}`} className="flex items-center justify-between p-2 rounded-md border">
              <Label htmlFor={`attendance-${customer.id}`} className="text-sm font-medium">
                {customer.name}
              </Label>
              <Checkbox
                id={`attendance-${customer.id}`}
                checked={attendance[customer.id] === 'present'}
                onCheckedChange={(checked) => handleCheckboxChange(customer.id, !!checked)}
              />
            </div>
          ))}
        </div>
        <Button onClick={handleSubmit} className="w-full mt-6">
          Submit Attendance
        </Button>
      </CardContent>
    </Card>
  );
}
