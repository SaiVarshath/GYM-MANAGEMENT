'use client'

import { useState } from 'react'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Button } from '@/components/ui/button'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { type Customer, type AttendanceRecord } from '@/lib/mock-data'
import { Badge } from '@/components/ui/badge'
import { Trash2, Edit, CalendarDays, Download } from 'lucide-react'
import { useToast } from '@/hooks/use-toast'
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card'
import { CustomerForm } from './customer-form'
import { MonthlyAttendance } from './monthly-attendance'
import { downloadAsCSV } from '@/lib/csv-utils'

type CustomerTableProps = {
    customers: Customer[];
    attendanceRecords: AttendanceRecord[];
    setCustomers: React.Dispatch<React.SetStateAction<Customer[]>>;
    setAttendanceRecords: React.Dispatch<React.SetStateAction<AttendanceRecord[]>>;
    onUpdateCustomer: (customerData: Partial<Customer>, isNew: boolean) => void;
    onDeleteCustomer: (customerId: string) => void;
}

export function CustomerTable({ customers, attendanceRecords, setCustomers, setAttendanceRecords, onUpdateCustomer, onDeleteCustomer }: CustomerTableProps) {
  const { toast } = useToast()
  const [editingCustomer, setEditingCustomer] = useState<Customer | null>(null);
  const [viewingAttendance, setViewingAttendance] = useState<Customer | null>(null);


  const handleDelete = (customerId: string) => {
    onDeleteCustomer(customerId);
    toast({
      title: 'Customer Deleted',
      description: 'The customer has been successfully removed.',
    })
  }

  const handleEditClose = () => {
    setEditingCustomer(null);
  }

  const handleAttendanceClose = () => {
    setViewingAttendance(null);
  }

  const handleDownloadCSV = () => {
    const dataToExport = customers.map(({ id, gymId, ...rest}) => ({
      ...rest,
      startDate: rest.startDate.toLocaleDateString(),
      endDate: rest.endDate.toLocaleDateString(),
    }));
    downloadAsCSV(dataToExport, 'customer-list.csv');
  };

  return (
    <>
    <Card>
        <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Customer List</CardTitle>
              <CardDescription>View and manage all members in this gym.</CardDescription>
            </div>
             <Button variant="outline" onClick={handleDownloadCSV}>
                <Download className="mr-2 h-4 w-4" />
                Download CSV
            </Button>
        </CardHeader>
        <CardContent>
            <div className="overflow-x-auto">
                <Table>
                <TableHeader>
                    <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Membership</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Contact</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {customers.map((customer, index) => {
                    const isActive = new Date() >= customer.startDate && new Date() <= customer.endDate;
                    return (
                    <TableRow key={`${customer.id}-${index}`}>
                        <TableCell className="font-medium">{customer.name}</TableCell>
                        <TableCell>
                        <div className="font-medium">{customer.plan}</div>
                        <div className="text-sm text-muted-foreground">₹{customer.pricing}/mo</div>
                        </TableCell>
                        <TableCell>
                        <Badge variant={isActive ? 'default' : 'destructive'} className={isActive ? 'bg-green-600' : ''}>
                            {isActive ? 'Active' : 'Expired'}
                        </Badge>
                        </TableCell>
                        <TableCell>{customer.phone}</TableCell>
                        <TableCell className="text-right">
                        <div className="flex gap-2 justify-end">
                          <Button variant="ghost" size="icon" onClick={() => setViewingAttendance(customer)}>
                              <CalendarDays className="h-4 w-4" />
                              <span className="sr-only">Attendance</span>
                          </Button>
                          <Button variant="ghost" size="icon" onClick={() => setEditingCustomer(customer)}>
                            <Edit className="h-4 w-4" />
                            <span className="sr-only">Edit</span>
                          </Button>
                          <AlertDialog>
                              <AlertDialogTrigger asChild>
                              <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive">
                                  <Trash2 className="h-4 w-4" />
                                  <span className="sr-only">Delete</span>
                              </Button>
                              </AlertDialogTrigger>
                              <AlertDialogContent>
                              <AlertDialogHeader>
                                  <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                                  <AlertDialogDescription>
                                  This action cannot be undone. This will permanently delete {customer.name}'s account.
                                  </AlertDialogDescription>
                              </AlertDialogHeader>
                              <AlertDialogFooter>
                                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                                  <AlertDialogAction onClick={() => handleDelete(customer.id)} className="bg-destructive hover:bg-destructive/90">Delete</AlertDialogAction>
                              </AlertDialogFooter>
                              </AlertDialogContent>
                          </AlertDialog>
                        </div>
                        </TableCell>
                    </TableRow>
                    )})}
                </TableBody>
                </Table>
            </div>
        </CardContent>
    </Card>

    {editingCustomer && (
      <Dialog open={!!editingCustomer} onOpenChange={(open) => !open && handleEditClose()}>
        <DialogContent className="max-w-3xl">
          <CustomerForm
              onSubmit={onUpdateCustomer}
              customer={editingCustomer}
              onClose={handleEditClose}
            />
        </DialogContent>
      </Dialog>
    )}

    {viewingAttendance && (
        <Dialog open={!!viewingAttendance} onOpenChange={(open) => !open && handleAttendanceClose()}>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Monthly Attendance: {viewingAttendance.name}</DialogTitle>
            </DialogHeader>
            <MonthlyAttendance 
              customer={viewingAttendance}
              records={attendanceRecords.filter(r => r.customerId === viewingAttendance.id)}
              setRecords={setAttendanceRecords}
            />
          </DialogContent>
        </Dialog>
      )}
    </>
  )
}
