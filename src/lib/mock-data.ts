import { addDays, subDays } from 'date-fns';

export type UserRole = 'customer' | 'admin' | 'developer';

export type User = {
  username: string;
  password?: string;
  role: UserRole;
  gymId?: string; 
};

export type Gym = {
  id: string;
  name: string;
};

export type Customer = {
  id: string;
  name: string;
  username: string;
  phone: string;
  plan: 'Basic' | 'Premium' | 'CrossFit';
  pricing: number;
  startDate: Date;
  endDate: Date;
  gymId: string;
};

export type AttendanceRecord = {
  customerId: string;
  date: Date;
  status: 'present' | 'absent';
};

export type Workout = {
  id:string;
  name: string;
  imageUrl: string;
  aiHint: string;
};

export const gyms: Gym[] = [
  { id: 'gym1', name: 'Fitness Hub Downtown' },
  { id: 'gym2', name: 'Fitness Hub Uptown' },
  { id: 'gym3', name: 'Body Shapers East' },
  { id: 'gym4', name: 'Iron Paradise West' },
  { id: 'gym5', name: 'The Powerhouse' },
  { id: 'gym6', name: 'Flex Fitness Center' },
  { id: 'gym7', name: 'Pro-Fit Gym' },
  { id: 'gym8', name: 'Swole Nation' },
];

export const users: User[] = [
  { username: 'varshath', password: '229x1a02b1', role: 'customer', gymId: 'gym1' },
  { username: 'jayesh', password: '229x1a02a8', role: 'admin', gymId: 'gym1' },
  { username: 'pradeep', password: '229x1a02a5', role: 'developer' },
  { username: 'admin2', password: 'password', role: 'admin', gymId: 'gym2'},
];

export const customers: Customer[] = [
  {
    id: '1',
    name: 'Varshath',
    username: 'varshath',
    phone: '123-456-7890',
    plan: 'CrossFit',
    pricing: 1500,
    startDate: subDays(new Date(), 15),
    endDate: addDays(new Date(), 15),
    gymId: 'gym1',
  },
  {
    id: '2',
    name: 'Jane Doe',
    username: 'janedoe',
    phone: '234-567-8901',
    plan: 'Yoga',
    pricing: 800,
    startDate: subDays(new Date(), 10),
    endDate: addDays(new Date(), 20),
    gymId: 'gym1',
  },
  {
    id: '3',
    name: 'Peter Jones',
    username: 'peterjones',
    phone: '345-678-9012',
    plan: 'Weightlifting',
    pricing: 1200,
    startDate: subDays(new Date(), 30),
    endDate: addDays(new Date(), 0),
    gymId: 'gym2',
  },
];

export const attendanceRecords: AttendanceRecord[] = [
    { customerId: '1', date: subDays(new Date(), 1), status: 'present' },
    { customerId: '1', date: subDays(new Date(), 2), status: 'present' },
    { customerId: '1', date: subDays(new Date(), 3), status: 'present' },
    { customerId: '1', date: subDays(new Date(), 4), status: 'absent' },
    { customerId: '1', date: subDays(new Date(), 5), status: 'present' },
    { customerId: '1', date: subDays(new Date(), 8), status: 'present' },
    { customerId: '2', date: subDays(new Date(), 1), status: 'present' },
    { customerId: '2', date: subDays(new Date(), 4), status: 'absent' },
    { customerId: '2', date: subDays(new Date(), 6), status: 'present' },
];


export const workouts: Workout[] = [
    { id: 'w1', name: 'Weight Training', imageUrl: 'https://picsum.photos/600/400', aiHint: 'weight training' },
    { id: 'w2', name: 'Cardio Blast', imageUrl: 'https://picsum.photos/600/400', aiHint: 'running machine' },
    { id: 'w3', name: 'Yoga & Flexibility', imageUrl: 'https://picsum.photos/600/400', aiHint: 'yoga fitness' },
    { id: 'w4', name: 'CrossFit Challenge', imageUrl: 'https://picsum.photos/600/400', aiHint: 'crossfit workout' },
    { id: 'w5', name: 'Functional Fitness', imageUrl: 'https://picsum.photos/600/400', aiHint: 'functional training' },
];
