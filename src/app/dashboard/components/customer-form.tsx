'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { Button } from '@/components/ui/button'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { useAuth } from '@/hooks/use-auth'
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card'
import type { Customer } from '@/lib/mock-data'
import { workouts } from '@/lib/mock-data'
import { useEffect } from 'react'

const formSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters.'),
  username: z.string().min(3, 'Username must be at least 3 characters.'),
  password: z.string().min(6, 'Password must be at least 6 characters.').optional(),
  phone: z.string().min(10, 'Phone number must be valid.'),
  plan: z.string().min(1, 'Please select a plan.'),
  pricing: z.coerce.number().min(0, 'Pricing must be a positive number.'),
  startDate: z.string().refine((val) => !isNaN(Date.parse(val)), { message: "Invalid date" }),
  endDate: z.string().refine((val) => !isNaN(Date.parse(val)), { message: "Invalid date" }),
})

type CustomerFormProps = {
  onSubmit: (data: Partial<Customer>, isNew: boolean) => void;
  customer?: Customer | null;
  onClose?: () => void;
}

export function CustomerForm({ onSubmit, customer, onClose }: CustomerFormProps) {
  const { user } = useAuth();
  const isEditing = !!customer;

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: customer?.name || '',
      username: customer?.username || '',
      password: '',
      phone: customer?.phone || '',
      plan: customer?.plan || '',
      pricing: customer?.pricing || 0,
      startDate: customer?.startDate ? customer.startDate.toISOString().split('T')[0] : '',
      endDate: customer?.endDate ? customer.endDate.toISOString().split('T')[0] : '',
    },
  })

  const selectedPlan = form.watch('plan');

  useEffect(() => {
    const workout = workouts.find(w => w.name === selectedPlan);
    if (workout) {
      form.setValue('pricing', workout.price);
    }
  }, [selectedPlan, form]);


  const handleSubmit = (values: z.infer<typeof formSchema>) => {
    const submissionData: Partial<Customer> = {
      ...values,
      id: customer?.id,
      gymId: customer?.gymId || user?.gymId,
      startDate: new Date(values.startDate),
      endDate: new Date(values.endDate),
    };

    if (isEditing) {
      // Don't include password if it's not being changed
      if (!values.password) {
        delete submissionData.password;
      }
    }

    onSubmit(submissionData, !isEditing);
    
    if (onClose) {
      onClose();
    } else {
      form.reset({
        name: '',
        username: '',
        password: '',
        phone: '',
        plan: '',
        pricing: 0,
        startDate: '',
        endDate: '',
      });
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>{isEditing ? 'Edit Customer' : 'Add New Customer'}</CardTitle>
        <CardDescription>{isEditing ? 'Update the details for the member.' : 'Enter the details for the new member.'}</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Full Name</FormLabel>
                  <FormControl>
                    <Input placeholder="John Doe" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="username"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Username</FormLabel>
                  <FormControl>
                    <Input placeholder="johndoe" {...field} disabled={isEditing} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
             <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Password</FormLabel>
                  <FormControl>
                    <Input type="password" placeholder={isEditing ? 'Set new password' : '******'} {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="phone"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Phone Number</FormLabel>
                  <FormControl>
                    <Input placeholder="123-456-7890" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
             <FormField
              control={form.control}
              name="plan"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Membership Plan</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a plan" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {workouts.map(w => <SelectItem key={w.id} value={w.name}>{w.name}</SelectItem>)}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="pricing"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Pricing (₹/month)</FormLabel>
                  <FormControl>
                    <Input type="number" placeholder="1000" {...field} disabled />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="grid grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="startDate"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Start Date</FormLabel>
                    <FormControl>
                      <Input type="date" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="endDate"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>End Date</FormLabel>
                    <FormControl>
                      <Input type="date" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <div className="flex gap-2 justify-end pt-4">
              {onClose && <Button type="button" variant="ghost" onClick={onClose}>Cancel</Button>}
              <Button type="submit">
                {isEditing ? 'Save Changes' : 'Create Customer'}
              </Button>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  )
}
