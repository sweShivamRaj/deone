import { useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Moon,
  ListChecks,
  Target,
  Repeat,
  CalendarDays,
} from 'lucide-react';
import { CircularProgress, GlassCard } from '../components/ui/Primitives';
import { Link } from './router';
export function Home() {
  const [date, setDate] = useState(() => new Date());
  const today = new Date();
  const isToday = date.toDateString() === today.toDateString();
  function shift(days: number) {
    const next = new Date(date);
    next.setDate(next.getDate() + days);
    setDate(next);
  }
  return (
    <>
      <div className="date-row">
        <button aria-label="Previous day" onClick={() => shift(-1)}>
          <ChevronLeft />
        </button>
        <time>
          {date.toLocaleDateString(undefined, {
            weekday: 'long',
            month: 'short',
            day: 'numeric',
            year: 'numeric',
          })}
        </time>
        <button aria-label="Next day" onClick={() => shift(1)}>
          <ChevronRight />
        </button>
        {!isToday && <button onClick={() => setDate(today)}>Today</button>}
      </div>
      <div className="dashboard">
        <section>
          <GlassCard>
            <CalendarDays />
            <h2>{isToday ? 'Today’s activities' : 'Scheduled activities'}</h2>
            <p>No activities scheduled for this day.</p>
          </GlassCard>
          <GlassCard>
            <h2>Activity overview</h2>
            {(
              [
                [ListChecks, 'Simple tasks', '/activities'],
                [Target, 'Measurable goals', '/goals'],
                [Repeat, 'Recurring activities', '/activities'],
              ] as const
            ).map(([Icon, title, url]) => (
              <Link className="summary-row" key={title} href={url}>
                <Icon />
                {title}
                <small>None</small>
                <ChevronRight />
              </Link>
            ))}
          </GlassCard>
        </section>
        <section>
          <GlassCard className="progress-card">
            <div>
              <h2>Daily progress</h2>
              <p>No activities to measure.</p>
            </div>
            <CircularProgress
              value={0}
              label="—"
              sublabel="No data"
              size={88}
            />
          </GlassCard>
          <GlassCard>
            <Moon />
            <h2>Focus session</h2>
            <p>No session scheduled.</p>
            <Link href="/focus/deep">Open Deep Focus →</Link>
          </GlassCard>
        </section>
      </div>
    </>
  );
}
