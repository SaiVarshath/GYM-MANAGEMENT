'use client';

import { AppHeader } from '@/components/shared/header';
import AuthWrapper from '@/components/auth-wrapper';
import { useAuth } from '@/hooks/use-auth';
import { type Gym, type User } from '@/lib/mock-data';
import { useToast } from '@/hooks/use-toast';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { downloadAsCSV } from '@/lib/csv-utils';

import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Download, Dumbbell } from 'lucide-react';
import { addDoc, collection, doc, setDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';

const addGymSchema = z.object({
  gymName: z.string().min(3, 'Gym name must be at least 3 characters.'),
});

const addAdminSchema = z.object({
  username: z.string().min(3, 'Username must be at least 3 characters.'),
  password: z.string().min(6, 'Password must be at least 6 characters.'),
  gymId: z.string().min(1, 'Please select a gym.'),
});

export default function DevDashboardPage() {
  return (
    <AuthWrapper allowedRoles={['developer']}>
      <div className="flex min-h-screen flex-col">
        <AppHeader />
        <DeveloperDashboard />
      </div>
    </AuthWrapper>
  );
}

function DeveloperDashboard() {
  const { user, users, gyms, loading, fetchData } = useAuth();
  const { toast } = useToast();

  const gymForm = useForm<z.infer<typeof addGymSchema>>({
    resolver: zodResolver(addGymSchema),
    defaultValues: { gymName: '' },
  });

  const adminForm = useForm<z.infer<typeof addAdminSchema>>({
    resolver: zodResolver(addAdminSchema),
    defaultValues: { username: '', password: '', gymId: '' },
  });

  const handleAddGym = async (values: z.infer<typeof addGymSchema>) => {
    try {
      const newGymId = `gym${gyms.length + 1}`;
      await setDoc(doc(db, 'gyms', newGymId), { name: values.gymName });
      await fetchData();
      toast({ title: 'Gym Added', description: `${values.gymName} has been created.` });
      gymForm.reset();
    } catch(e) {
      toast({ title: 'Error', description: 'Could not add gym.' });
    }
  };

  const handleAddAdmin = async (values: z.infer<typeof addAdminSchema>) => {
    const newAdmin: Omit<User, 'id'> = {
      username: values.username,
      password: values.password,
      role: 'admin',
      gymId: values.gymId,
    };
    try {
        await addDoc(collection(db, 'users'), newAdmin);
        await fetchData();
        toast({ title: 'Admin Added', description: `Admin ${newAdmin.username} has been created.` });
        adminForm.reset();
    } catch(e) {
        toast({ title: 'Error', description: 'Could not add admin.' });
    }
  };

  const handleDownloadGyms = () => {
    downloadAsCSV(gyms, 'gyms.csv');
  };

  const handleDownloadAdmins = () => {
    const admins = users.filter(u => u.role === 'admin').map(({ password, ...rest }) => rest);
    downloadAsCSV(admins, 'admins.csv');
  };

  if (loading || !user) {
    return (
        <div className="flex h-screen w-full items-center justify-center bg-background">
          <div className="flex flex-col items-center gap-4">
            <Dumbbell className="h-12 w-12 animate-spin text-primary" />
            <p className="text-muted-foreground">Loading Dev Dashboard...</p>
          </div>
        </div>
      );
  }

  return (
    <main className="flex-1 p-4 md:p-8 lg:p-10">
      <div className="container mx-auto">
        <h1 className="text-3xl font-bold tracking-tight mb-2">Developer Dashboard</h1>
        <p className="text-muted-foreground mb-8">Manage gyms and administrators.</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Add New Gym Card */}
          <Card>
            <CardHeader>
              <CardTitle>Add New Gym</CardTitle>
              <CardDescription>Create a new gym location.</CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...gymForm}>
                <form onSubmit={gymForm.handleSubmit(handleAddGym)} className="space-y-4">
                  <FormField
                    control={gymForm.control}
                    name="gymName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Gym Name</FormLabel>
                        <FormControl>
                          <Input placeholder="E.g., Fitness Hub North" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button type="submit">Add Gym</Button>
                </form>
              </Form>
            </CardContent>
          </Card>

          {/* Add New Admin Card */}
          <Card>
            <CardHeader>
              <CardTitle>Add New Admin</CardTitle>
              <CardDescription>Create an admin account for a gym.</CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...adminForm}>
                <form onSubmit={adminForm.handleSubmit(handleAddAdmin)} className="space-y-4">
                  <FormField
                    control={adminForm.control}
                    name="username"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Admin Username</FormLabel>
                        <FormControl>
                          <Input placeholder="e.g., admin_north" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={adminForm.control}
                    name="password"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Password</FormLabel>
                        <FormControl>
                          <Input type="password" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={adminForm.control}
                    name="gymId"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Assign to Gym</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select a gym" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {gyms.map((gym) => (
                              <SelectItem key={gym.id} value={gym.id}>
                                {gym.name}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button type="submit">Add Admin</Button>
                </form>
              </Form>
            </Content>
          </Card>

           {/* Download Data Card */}
           <Card className="md:col-span-2">
            <CardHeader>
              <CardTitle>Download Data</CardTitle>
              <CardDescription>Export gym and admin information as CSV files.</CardDescription>
            </CardHeader>
            <CardContent className="flex gap-4">
              <Button variant="outline" onClick={handleDownloadGyms}>
                <Download className="mr-2 h-4 w-4" />
                Download Gyms CSV
              </Button>
              <Button variant="outline" onClick={handleDownloadAdmins}>
                <Download className="mr-2 h-4 w-4" />
                Download Admins CSV
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  );
}
