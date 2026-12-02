import {
  House,
  ListChecks,
  Grid2X2,
  Headphones,
  CalendarDays,
  Target,
  ChartNoAxesColumn,
  Settings,
  CircleUser,
  Timer,
  Moon,
} from 'lucide-react';
export const routes = [
  { path: '/', title: 'Home', icon: House, empty: '' },
  {
    path: '/activities',
    title: 'Activities',
    icon: ListChecks,
    empty: 'Your activities and simple tasks will appear here.',
  },
  {
    path: '/tracker',
    title: 'Tracker',
    icon: Grid2X2,
    empty: 'Your monthly activity record will appear here.',
  },
  {
    path: '/focus',
    title: 'Focus',
    icon: Headphones,
    empty: 'No active session.',
  },
  {
    path: '/calendar',
    title: 'Calendar',
    icon: CalendarDays,
    empty: 'No activities scheduled.',
  },
  {
    path: '/goals',
    title: 'Goals',
    icon: Target,
    empty: 'No measurable goals yet.',
  },
  {
    path: '/analytics',
    title: 'Analytics',
    icon: ChartNoAxesColumn,
    empty: 'Insights will appear as you record activities.',
  },
  { path: '/settings', title: 'Settings', icon: Settings, empty: '' },
  {
    path: '/profile',
    title: 'Profile',
    icon: CircleUser,
    empty: 'No profile connected.',
  },
  {
    path: '/focus/timer',
    title: 'Fullscreen Timer',
    icon: Timer,
    empty: 'No timer running.',
  },
  {
    path: '/focus/deep',
    title: 'Deep Focus',
    icon: Moon,
    empty: 'No focus session in progress.',
  },
] as const;
export type Destination = (typeof routes)[number];
