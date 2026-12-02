export interface WeekDateItem {
  id: string;
  weekdayShort: string;
  weekdayLong: string;
  monthLong: string;
  monthShort: string;
  dayNum: number;
  year: number;
  dots: number;
}

// Accurate week of December 1, 2026 (Dec 1, 2026 is Tuesday)
export const CURRENT_WEEK_DATES: WeekDateItem[] = [
  {
    id: '2026-11-30',
    weekdayShort: 'Mon',
    weekdayLong: 'Monday',
    monthLong: 'November',
    monthShort: 'Nov',
    dayNum: 30,
    year: 2026,
    dots: 3,
  },
  {
    id: '2026-12-01',
    weekdayShort: 'Tue',
    weekdayLong: 'Tuesday',
    monthLong: 'December',
    monthShort: 'Dec',
    dayNum: 1,
    year: 2026,
    dots: 3,
  },
  {
    id: '2026-12-02',
    weekdayShort: 'Wed',
    weekdayLong: 'Wednesday',
    monthLong: 'December',
    monthShort: 'Dec',
    dayNum: 2,
    year: 2026,
    dots: 2,
  },
  {
    id: '2026-12-03',
    weekdayShort: 'Thu',
    weekdayLong: 'Thursday',
    monthLong: 'December',
    monthShort: 'Dec',
    dayNum: 3,
    year: 2026,
    dots: 2,
  },
  {
    id: '2026-12-04',
    weekdayShort: 'Fri',
    weekdayLong: 'Friday',
    monthLong: 'December',
    monthShort: 'Dec',
    dayNum: 4,
    year: 2026,
    dots: 1,
  },
  {
    id: '2026-12-05',
    weekdayShort: 'Sat',
    weekdayLong: 'Saturday',
    monthLong: 'December',
    monthShort: 'Dec',
    dayNum: 5,
    year: 2026,
    dots: 2,
  },
  {
    id: '2026-12-06',
    weekdayShort: 'Sun',
    weekdayLong: 'Sunday',
    monthLong: 'December',
    monthShort: 'Dec',
    dayNum: 6,
    year: 2026,
    dots: 0,
  },
];
