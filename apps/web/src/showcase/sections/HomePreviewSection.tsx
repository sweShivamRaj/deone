import { sampleTasks } from '../fixtures/home';
import { CURRENT_WEEK_DATES } from '../fixtures/week';
import { useState } from 'react';
import {
  BookOpen,
  Dumbbell,
  Maximize2,
  Moon,
  Plus,
  Sparkles,
} from 'lucide-react';
import {
  CircularProgress,
  DeoneButton,
  GlassCard,
  LinearProgress,
  type ToastTone,
} from '../../components/ui/Primitives';
import {
  ActivityCard,
  MeasurableGoalCard,
  RecurringActivityCard,
  SimpleTaskCard,
  WeeklyDateStrip,
} from '../../components/ui/ProductivityCards';

interface HomePreviewSectionProps {
  onNotify: (tone: ToastTone, title: string, description?: string) => void;
  onOpenFullscreenTimer: () => void;
  onOpenDeepFocus: () => void;
}

export function HomePreviewSection({
  onNotify,
  onOpenFullscreenTimer,
  onOpenDeepFocus,
}: HomePreviewSectionProps) {
  const [selectedDateId, setSelectedDateId] = useState('2026-12-01');
  const [tasks, setTasks] = useState(sampleTasks);
  const [hydration, setHydration] = useState(2.0);
  const [walkDays, setWalkDays] = useState([
    true,
    true,
    true,
    true,
    true,
    false,
    false,
  ]);
  const [deepBlockDone, setDeepBlockDone] = useState(false);

  const selectedDate =
    CURRENT_WEEK_DATES.find((d) => d.id === selectedDateId) ||
    CURRENT_WEEK_DATES[1]!;

  const completedTasks = tasks.filter((t) => t.done).length;
  const completedTotal =
    completedTasks + 1 + (deepBlockDone ? 1 : 0) + (hydration >= 2.5 ? 1 : 0);
  const totalItems = tasks.length + 3;
  const dailyPercent = Math.round((completedTotal / totalItems) * 100);

  const toggleTask = (id: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)),
    );
  };

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Compact Header & Primary Actions */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <h1 className="font-heading text-xl sm:text-2xl font-bold text-[#251B38] dark:text-[#F5F2FC] truncate">
            Good morning, Maya
          </h1>
          <p className="mt-0.5 text-xs sm:text-sm font-medium text-[#5B4E75] dark:text-[#C5BCD9] tabular-nums">
            {selectedDate.weekdayLong}, {selectedDate.monthLong}{' '}
            {selectedDate.dayNum}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2 sm:flex sm:items-center sm:gap-2.5 shrink-0">
          <DeoneButton
            variant="outline"
            size="md"
            className="w-full sm:w-auto"
            leftIcon={<Moon className="h-4 w-4" />}
            onClick={onOpenDeepFocus}
          >
            Deep Focus
          </DeoneButton>
          <DeoneButton
            variant="primary"
            size="md"
            className="w-full sm:w-auto"
            leftIcon={<Plus className="h-4 w-4" />}
            onClick={() =>
              onNotify(
                'info',
                'Add Activity',
                'Quick-add activity sheet opens here.',
              )
            }
          >
            Add Activity
          </DeoneButton>
        </div>
      </div>

      {/* Calendar-Accurate Weekly Date Strip */}
      <WeeklyDateStrip
        selectedDateId={selectedDateId}
        onSelectDateId={setSelectedDateId}
      />

      {/* Compact Today's Progress + Focus Strip */}
      <div className="grid gap-3.5 sm:gap-5 lg:grid-cols-12 items-stretch">
        <GlassCard
          variant="elevated"
          padding="md"
          className="lg:col-span-7 flex flex-col justify-between gap-3.5"
        >
          <div className="flex items-center justify-between gap-3 sm:gap-5">
            <div className="min-w-0 flex-1 space-y-1">
              <p className="text-xs font-semibold text-[#7C3AED] dark:text-[#C4B5FD]">
                Today&apos;s Progress
              </p>
              <h2 className="font-heading text-lg sm:text-xl font-bold leading-snug text-[#251B38] dark:text-[#F5F2FC] tabular-nums">
                {completedTotal} of {totalItems} activities completed
              </h2>
              <p className="text-xs text-[#5B4E75] dark:text-[#C5BCD9] tabular-nums">
                95 min focused · 18d streak
              </p>
            </div>
            <CircularProgress
              value={dailyPercent}
              size={92}
              strokeWidth={8}
              sublabel="Today"
              idSuffix="home-hero-ring"
            />
          </div>

          <div className="grid grid-cols-2 gap-3 pt-3 border-t border-[#7C3AED]/10 dark:border-[#C4B5FD]/10">
            <LinearProgress
              value={76}
              label="Focus"
              valueLabel="95 / 125m"
              size="sm"
            />
            <LinearProgress
              value={Math.min(100, Math.round((hydration / 2.5) * 100))}
              label="Hydration"
              valueLabel={`${hydration} / 2.5 L`}
              tone={hydration >= 2.5 ? 'success' : 'brand'}
              size="sm"
            />
          </div>
        </GlassCard>

        {/* Compact Focus Launcher */}
        <GlassCard
          padding="md"
          className="lg:col-span-5 flex flex-col justify-between gap-3"
        >
          <div className="flex items-center justify-between gap-2">
            <div className="min-w-0">
              <p className="text-xs font-medium text-[var(--deone-text-muted)] dark:text-[var(--deone-text-muted)]">
                Next Focus Block
              </p>
              <h2 className="truncate font-heading text-[15px] sm:text-base font-bold text-[#251B38] dark:text-[#F5F2FC]">
                Liquid Glass Component Polish
              </h2>
            </div>
            <span className="font-heading text-2xl sm:text-3xl font-bold tabular-nums text-[#251B38] dark:text-[#F5F2FC] shrink-0">
              25:00
            </span>
          </div>

          <DeoneButton
            variant="secondary"
            size="md"
            className="w-full"
            leftIcon={<Maximize2 className="h-4 w-4" />}
            onClick={onOpenFullscreenTimer}
          >
            Start Fullscreen Timer
          </DeoneButton>
        </GlassCard>
      </div>

      {/* Immediate Access to Today's Activities */}
      <div className="grid gap-4 sm:gap-5 lg:grid-cols-12">
        <div className="lg:col-span-7 space-y-4">
          <div className="space-y-2.5">
            <div className="flex items-baseline justify-between">
              <h3 className="font-heading text-[15px] font-bold text-[#251B38] dark:text-[#F5F2FC]">
                Today&apos;s Activities
              </h3>
              <span className="text-xs text-[var(--deone-text-muted)] dark:text-[var(--deone-text-muted)] tabular-nums">
                3 scheduled
              </span>
            </div>
            <ActivityCard
              title="Deep Design Architecture"
              category="Deep Work"
              timeWindow="09:30 – 10:30"
              duration="60m"
              status={deepBlockDone ? 'completed' : 'active'}
              icon={<Sparkles className="h-5 w-5" />}
              onToggle={() => setDeepBlockDone((d) => !d)}
            />
            <ActivityCard
              title="Morning Mobility & Stretch"
              category="Movement"
              timeWindow="07:30 – 07:55"
              duration="25m"
              status="completed"
              icon={<Dumbbell className="h-5 w-5" />}
            />
            <ActivityCard
              title="Evening Reading — Calm Tech"
              category="Learning"
              timeWindow="21:00 – 21:30"
              duration="30m"
              status="upcoming"
              icon={<BookOpen className="h-5 w-5" />}
            />
          </div>

          <div className="space-y-2.5">
            <div className="flex items-baseline justify-between">
              <h3 className="font-heading text-[15px] font-bold text-[#251B38] dark:text-[#F5F2FC]">
                Tasks
              </h3>
              <span className="text-xs text-[var(--deone-text-muted)] dark:text-[var(--deone-text-muted)] tabular-nums">
                {completedTasks} / {tasks.length} done
              </span>
            </div>
            {tasks.map((task) => (
              <SimpleTaskCard
                key={task.id}
                title={task.title}
                meta={task.meta}
                completed={task.done}
                onToggle={() => toggleTask(task.id)}
              />
            ))}
          </div>
        </div>

        {/* Goals & Recurring */}
        <div className="lg:col-span-5 space-y-4">
          <div className="space-y-2.5">
            <h3 className="font-heading text-[15px] font-bold text-[#251B38] dark:text-[#F5F2FC]">
              Goals & Recurring
            </h3>
            <MeasurableGoalCard
              title="Daily Hydration"
              unit="L"
              current={hydration}
              target={2.5}
              step={0.25}
              onChange={setHydration}
            />
            <RecurringActivityCard
              title="Morning Daylight Walk"
              cadence="Daily · 20 min outdoors"
              streakDays={18}
              weekStatus={walkDays}
              onToggleDay={(idx) =>
                setWalkDays((prev) => prev.map((v, i) => (i === idx ? !v : v)))
              }
            />
          </div>
        </div>
      </div>
    </div>
  );
}
