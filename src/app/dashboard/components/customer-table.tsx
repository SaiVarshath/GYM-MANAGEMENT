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
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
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
import { CustomerForm } from './customer-form'
import { customers as initialCustomers, type Customer } from '@/lib/mock-data'
import { Badge } from '@/components/ui/badge'
import { format } from 'date-fns'
import { Edit, PlusCircle, Trash2 } from 'lucide-react'
import { useToast } from '@/hooks/use-toast'

export function CustomerTable() {
  const [customers, setCustomers] = useState<Customer[]>(initialCustomers)
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null)
  const [isSheetOpen, setIsSheetOpen] = useState(false)
  const { toast } = useToast()

  const handleAdd = () => {
    setSelectedCustomer(null)
    setIsSheetOpen(true)
  }

  const handleEdit = (customer: Customer) => {
    setSelectedCustomer(customer)
    setIsSheetOpen(true)
  }

  const handleDelete = (customerId: string) => {
    setCustomers((prev) => prev.filter((c) => c.id !== customerId))
    toast({
      title: 'Customer Deleted',
      description: 'The customer has been successfully removed.',
    })
  }

  const handleFormSubmit = (customerData: Customer) => {
    if (selectedCustomer) {
      // Edit
      setCustomers((prev) =>
        prev.map((c) => (c.id === customerData.id ? customerData : c))
      )
      toast({
        title: 'Customer Updated',
        description: `${customerData.name}'s details have been updated.`,
      })
    } else {
      // Add
      setCustomers((prev) => [...prev, { ...customerData, id: Date.now().toString() }])
       toast({
        title: 'Customer Added',
        description: `${customerData.name} has been added to the system.`,
      })
    }
    setIsSheetOpen(false)
  }

  return (
    <div className="rounded-lg border bg-card text-card-foreground shadow-sm">
      <div className="p-4 flex justify-between items-center border-b">
        <h3 className="font-semibold text-lg">Customer List</h3>
        <Button onClick={handleAdd}>
          <PlusCircle className="mr-2 h-4 w-4" /> Add Customer
        </Button>
      </div>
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
            {customers.map((customer) => {
              const isActive = new Date() >= customer.startDate && new Date() <= customer.endDate;
              return (
              <TableRow key={customer.id}>
                <TableCell className="font-medium">{customer.name}</TableCell>
                <TableCell>
                  <div className="font-medium">{customer.workoutSection}</div>
                  <div className="text-sm text-muted-foreground">${customer.pricing}/mo</div>
                </TableCell>
                <TableCell>
                  <Badge variant={isActive ? 'default' : 'destructive'} className={isActive ? 'bg-green-600' : ''}>
                    {isActive ? 'Active' : 'Expired'}
                  </Badge>
                </TableCell>
                <TableCell>{customer.phone}</TableCell>
                <TableCell className="text-right">
                  <div className="flex gap-2 justify-end">
                  <Button variant="ghost" size="icon" onClick={() => handleEdit(customer)}>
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
       <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
        <SheetContent className="sm:max-w-lg">
          <SheetHeader>
            <SheetTitle>{selectedCustomer ? 'Edit' : 'Add'} Customer</SheetTitle>
            <SheetDescription>
              {selectedCustomer ? "Update the customer's details." : "Add a new customer to the system."}
            </SheetDescription>
          </SheetHeader>
          <CustomerForm customer={selectedCustomer} onSubmit={handleFormSubmit} />
        </SheetContent>
      </Sheet>
    </div>
  )
}
