import { addDays, subDays } from 'date-fns';

export type UserRole = 'customer' | 'admin' | 'developer';

export type User = {
  id?: string;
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
  plan: string;
  pricing: number;
  startDate: Date;
  endDate: Date;
  gymId: string;
  password?: string;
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
  price: number;
  description: string;
};

export const gyms: Gym[] = [
  { id: 'gym1', name: 'Meg Gym' },
  { id: 'gym2', name: 'Fitfox Studio' },
  { id: 'gym3', name: 'Reborn Fitness' },
  { id: 'gym4', name: 'R1 Fitness' },
  { id: 'gym5', name: 'Ali Gym' },
  { id: 'gym6', name: 'Fitness Planet' },
  { id: 'gym7', name: 'Rage Fitness' },
  { id: 'gym8', name: 'Mahesh fitness' },
  { id: 'gym9', name: 'Pradeep Gym' },
];

export const users: User[] = [
  { username: 'varshath', password: '229x1a02b1', role: 'customer', gymId: 'gym1' },
  { username: 'jayesh', password: '229x1a02a8', role: 'admin', gymId: 'gym1' },
  { username: 'pradeep', password: '229x1a02a5', role: 'developer' },
  { username: 'admin2', password: 'password', role: 'admin', gymId: 'gym2'},
  { username: 'admin3', password: 'password', role: 'admin', gymId: 'gym3'},
  { username: 'janedoe', password: 'password', role: 'customer', gymId: 'gym1' },
  { username: 'peterjones', password: 'password', role: 'customer', gymId: 'gym2' },
  { username: 'mikeross', password: 'password', role: 'customer', gymId: 'gym1' },
  { username: 'harsha', password: 'password', role: 'customer', gymId: 'gym1' },
  { username: 'admin4', password: 'password', role: 'admin', gymId: 'gym4'},
];

export const customers: Customer[] = [
  {
    id: '1',
    name: 'Varshath',
    username: 'varshath',
    phone: '123-456-7890',
    plan: 'CrossFit Challenge',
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
    plan: 'Yoga & Flexibility',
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
    plan: 'Weight Training',
    pricing: 1200,
    startDate: subDays(new Date(), 30),
    endDate: addDays(new Date(), 0),
    gymId: 'gym2',
  },
  {
    id: '4',
    name: 'Mike Ross',
    username: 'mikeross',
    phone: '456-789-0123',
    plan: 'Functional Fitness',
    pricing: 1000,
    startDate: subDays(new Date(), 5),
    endDate: addDays(new Date(), 25),
    gymId: 'gym1',
  },
  {
    id: '5',
    name: 'Harsha',
    username: 'harsha',
    phone: '567-890-1234',
    plan: 'Cardio Blast',
    pricing: 700,
    startDate: subDays(new Date(), 2),
    endDate: addDays(new Date(), 28),
    gymId: 'gym1',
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
    { id: 'w1', name: 'Weight Training', imageUrl: 'https://picsum.photos/600/400', aiHint: 'barbell weightlifting', price: 1200, description: 'A strength training program focused on building muscle mass and raw strength through compound lifts.' },
    { id: 'w2', name: 'Cardio Blast', imageUrl: 'https://picsum.photos/600/400', aiHint: 'treadmill running', price: 700, description: 'A high-intensity interval training (HIIT) workout designed to maximize calorie burn and improve cardiovascular health.' },
    { id: 'w3', name: 'Yoga & Flexibility', imageUrl: 'https://picsum.photos/600/400', aiHint: 'woman yoga pose', price: 800, description: 'A calming yet challenging yoga flow to improve flexibility, balance, and mental clarity. Suitable for all levels.' },
    { id: 'w4', name: 'CrossFit Challenge', imageUrl: 'https://picsum.photos/600/400', aiHint: 'crossfit gym', price: 1500, description: 'A constantly varied, high-intensity functional movement workout program. Push your limits and forge elite fitness.' },
    { id: 'w5', name: 'Functional Fitness', imageUrl: 'https://picsum.photos/600/400', aiHint: 'kettlebell swing', price: 1000, description: 'Train your muscles to work together and prepare them for daily tasks by simulating common movements you might do at home, at work, or in sports.' },
];
