import { addDays, subDays } from 'date-fns';

export type UserRole = 'customer' | 'admin' | 'developer';

export type User = {
  username: string;
  password?: string;
  role: UserRole;
};

export type Customer = {
  id: string;
  name: string;
  username: string;
  phone: string;
  workoutSection: string;
  pricing: number;
  startDate: Date;
  endDate: Date;
  attendance: Date[];
};

export type Workout = {
  id: string;
  name: string;
  imageUrl: string;
  aiHint: string;
};

export const users: User[] = [
  { username: 'varshath', password: '229x1a02b1', role: 'customer' },
  { username: 'jayesh', password: '229x1a02a8', role: 'admin' },
  { username: 'pradeep', password: '229x1a02a5', role: 'developer' },
];

export const customers: Customer[] = [
  {
    id: '1',
    name: 'Varshath',
    username: 'varshath',
    phone: '123-456-7890',
    workoutSection: 'CrossFit',
    pricing: 150,
    startDate: subDays(new Date(), 15),
    endDate: addDays(new Date(), 15),
    attendance: [
      subDays(new Date(), 1),
      subDays(new Date(), 2),
      subDays(new Date(), 3),
      subDays(new Date(), 5),
      subDays(new Date(), 8),
    ],
  },
  {
    id: '2',
    name: 'Jane Doe',
    username: 'janedoe',
    phone: '234-567-8901',
    workoutSection: 'Yoga',
    pricing: 80,
    startDate: subDays(new Date(), 10),
    endDate: addDays(new Date(), 20),
    attendance: [subDays(new Date(), 1), subDays(new Date(), 4), subDays(new Date(), 6)],
  },
  {
    id: '3',
    name: 'Peter Jones',
    username: 'peterjones',
    phone: '345-678-9012',
    workoutSection: 'Weightlifting',
    pricing: 120,
    startDate: subDays(new Date(), 30),
    endDate: addDays(new Date(), 0),
    attendance: [subDays(new Date(), 2), subDays(new Date(), 3)],
  },
];

export const workouts: Workout[] = [
    { id: 'w1', name: 'Weight Training', imageUrl: 'https://picsum.photos/600/400', aiHint: 'weight training' },
    { id: 'w2', name: 'Cardio Blast', imageUrl: 'https://picsum.photos/600/400', aiHint: 'running machine' },
    { id: 'w3', name: 'Yoga & Flexibility', imageUrl: 'https://picsum.photos/600/400', aiHint: 'yoga fitness' },
    { id: 'w4', name: 'CrossFit Challenge', imageUrl: 'https://picsum.photos/600/400', aiHint: 'crossfit workout' },
    { id: 'w5', name: 'Functional Fitness', imageUrl: 'https://picsum.photos/600/400', aiHint: 'functional training' },
];
