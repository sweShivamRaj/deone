import {
  TIMER_PRESETS,
  CALENDAR_MONTHS,
  WEEKLY_FOCUS_DATA,
} from '../../showcase/fixtures/productivity';
import { CURRENT_WEEK_DATES } from '../../showcase/fixtures/week';
import type React from 'react';
import { useState } from 'react';
import {
  Check,
  Clock,
  Flame,
  Maximize2,
  Minus,
  Moon,
  Pause,
  Play,
  Plus,
  RefreshCw,
  Repeat,
  RotateCcw,
  Target,
  AlertCircle,
  Calendar as CalendarIcon,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  BookOpen,
  Award,
} from 'lucide-react';
import {
  DeoneButton,
  DeoneSwitch,
  GlassCard,
  LinearProgress,
} from './Primitives';

/* -------------------------------------------------------------------------- */
/* Activity Card                                                              */
/* -------------------------------------------------------------------------- */

interface ActivityCardProps {
  title: string;
  category: string;
  duration: string;
  timeWindow: string;
  status: 'upcoming' | 'active' | 'completed';
  onToggle?: () => void;
  icon?: React.ReactNode;
}

export function ActivityCard({
  title,
  category,
  duration,
  timeWindow,
  status,
  onToggle,
  icon,
}: ActivityCardProps) {
  const isDone = status === 'completed';
  const isActive = status === 'active';

  return (
    <GlassCard
      padding="sm"
      className={`group flex items-center justify-between gap-3.5 transition-all duration-150 ${
        isActive
          ? 'border-[#7C3AED]/35 dark:border-[#A78BFA]/35 bg-white/88 dark:bg-[#271F3D]/85'
          : isDone
            ? 'opacity-80'
            : 'hover:border-[#7C3AED]/26 dark:hover:border-[#C4B5FD]/26'
      }`}
    >
      <div className="flex min-w-0 items-center gap-3.5">
        <button
          type="button"
          onClick={onToggle}
          disabled={!onToggle}
          aria-pressed={isDone}
          aria-label={isDone ? `Mark ${title} incomplete` : `Complete ${title}`}
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl transition-all duration-150 cursor-pointer ${
            isDone
              ? 'bg-[#047857]/12 text-[#047857] dark:bg-[#34D399]/18 dark:text-[#34D399]'
              : isActive
                ? 'bg-[#7C3AED] text-white shadow-[0_6px_16px_-6px_rgba(124,58,237,0.55)]'
                : 'bg-[#7C3AED]/10 text-[#6D28D9] dark:bg-[#C4B5FD]/14 dark:text-[#C4B5FD]'
          }`}
        >
          {isDone ? (
            <Check className="h-5 w-5 stroke-[2.4]" />
          ) : (
            icon || <Clock className="h-5 w-5" />
          )}
        </button>
        <div className="min-w-0">
          <p
            className={`truncate font-heading text-[15px] font-semibold ${
              isDone
                ? 'line-through text-[var(--deone-text-muted)] dark:text-[var(--deone-text-muted)]'
                : 'text-[#251B38] dark:text-[#F5F2FC]'
            }`}
          >
            {title}
          </p>
          <p className="mt-0.5 flex items-center gap-1.5 truncate text-xs text-[#5B4E75] dark:text-[#B8AECB]">
            <span>{category}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{timeWindow}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{duration}</span>
          </p>
        </div>
      </div>

      <span
        className={`shrink-0 text-xs font-medium tabular-nums ${
          isDone
            ? 'text-[#047857] dark:text-[#34D399]'
            : isActive
              ? 'text-[#7C3AED] dark:text-[#C4B5FD]'
              : 'text-[var(--deone-text-muted)] dark:text-[var(--deone-text-muted)]'
        }`}
      >
        {isDone ? 'Completed' : isActive ? 'In focus' : 'Scheduled'}
      </span>
    </GlassCard>
  );
}

/* -------------------------------------------------------------------------- */
/* Simple Task Card                                                           */
/* -------------------------------------------------------------------------- */

interface SimpleTaskCardProps {
  title: string;
  meta: string;
  completed: boolean;
  onToggle: () => void;
  disabled?: boolean;
}

export function SimpleTaskCard({
  title,
  meta,
  completed,
  onToggle,
  disabled = false,
}: SimpleTaskCardProps) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onToggle}
      aria-pressed={completed}
      className={`deone-glass flex min-h-[60px] w-full items-center gap-3.5 rounded-2xl px-4 py-3 text-left transition-all duration-150 active:scale-[0.99] cursor-pointer disabled:opacity-45 disabled:pointer-events-none ${
        completed
          ? 'opacity-80'
          : 'hover:border-[#7C3AED]/28 dark:hover:border-[#C4B5FD]/28'
      }`}
    >
      <span
        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border transition-colors duration-150 ${
          completed
            ? 'border-[#047857] bg-[#047857] text-white dark:border-[#34D399] dark:bg-[#34D399] dark:text-[#14101F]'
            : 'border-[#7C3AED]/30 dark:border-[#C4B5FD]/30 bg-white/75 dark:bg-[#191427]'
        }`}
      >
        {completed && <Check className="h-3.5 w-3.5 stroke-[2.8]" />}
      </span>
      <div className="min-w-0 flex-1">
        <p
          className={`truncate text-sm font-medium ${
            completed
              ? 'line-through text-[var(--deone-text-muted)] dark:text-[var(--deone-text-muted)]'
              : 'text-[#251B38] dark:text-[#F5F2FC]'
          }`}
        >
          {title}
        </p>
        <p className="mt-0.5 truncate text-xs text-[var(--deone-text-muted)] dark:text-[var(--deone-text-muted)]">
          {meta}
        </p>
      </div>
      <span
        className={`shrink-0 text-xs font-medium ${
          completed
            ? 'text-[#047857] dark:text-[#34D399]'
            : 'text-[var(--deone-text-muted)] dark:text-[var(--deone-text-muted)]'
        }`}
      >
        {completed ? 'Done' : 'Open'}
      </span>
    </button>
  );
}

/* -------------------------------------------------------------------------- */
/* Measurable Goal Card                                                       */
/* -------------------------------------------------------------------------- */

interface MeasurableGoalCardProps {
  title: string;
  unit: string;
  current: number;
  target: number;
  step: number;
  onChange: (next: number) => void;
  subtitle?: string;
}

export function MeasurableGoalCard({
  title,
  unit,
  current,
  target,
  step,
  onChange,
  subtitle = 'Daily measurable target',
}: MeasurableGoalCardProps) {
  const pct = Math.min(100, Math.round((current / target) * 100));
  const isReached = current >= target;

  return (
    <GlassCard padding="md" className="flex flex-col gap-3.5">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <Target
              className={`h-4 w-4 shrink-0 ${
                isReached
                  ? 'text-[#047857] dark:text-[#34D399]'
                  : 'text-[#7C3AED] dark:text-[#C4B5FD]'
              }`}
            />
            <h3 className="truncate font-heading text-[15px] font-semibold text-[#251B38] dark:text-[#F5F2FC]">
              {title}
            </h3>
          </div>
          <p className="mt-0.5 text-xs text-[var(--deone-text-muted)] dark:text-[var(--deone-text-muted)]">
            {subtitle} · {isReached ? 'Target reached' : `${pct}% complete`}
          </p>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            aria-label={`Decrease ${title}`}
            disabled={current <= 0}
            onClick={() =>
              onChange(Math.max(0, Number((current - step).toFixed(2))))
            }
            className="flex h-12 w-12 sm:h-10 sm:w-10 items-center justify-center rounded-xl border border-[#7C3AED]/16 dark:border-[#C4B5FD]/16 bg-white/75 dark:bg-[#191427]/80 text-[#251B38] dark:text-[#F5F2FC] hover:border-[#7C3AED]/38 disabled:opacity-40 cursor-pointer transition-colors"
          >
            <Minus className="h-4 w-4" />
          </button>
          <button
            type="button"
            aria-label={`Increase ${title}`}
            onClick={() => onChange(Number((current + step).toFixed(2)))}
            className="flex h-12 w-12 sm:h-10 sm:w-10 items-center justify-center rounded-xl bg-[#7C3AED] text-white hover:bg-[#6D28D9] dark:bg-[#7C3AED] dark:hover:bg-[#7C3AED] cursor-pointer transition-colors"
          >
            <Plus className="h-4 w-4" />
          </button>
        </div>
      </div>

      <LinearProgress
        value={pct}
        tone={isReached ? 'success' : 'brand'}
        label={`${current} / ${target} ${unit}`}
        valueLabel={`${pct}%`}
      />
    </GlassCard>
  );
}

/* -------------------------------------------------------------------------- */
/* Recurring Activity Card                                                    */
/* -------------------------------------------------------------------------- */

interface RecurringActivityCardProps {
  title: string;
  cadence: string;
  streakDays: number;
  weekStatus: boolean[]; // 7 days Mon-Sun
  onToggleDay?: (dayIdx: number) => void;
}

const WEEK_LABELS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

export function RecurringActivityCard({
  title,
  cadence,
  streakDays,
  weekStatus,
  onToggleDay,
}: RecurringActivityCardProps) {
  return (
    <GlassCard padding="md" className="flex flex-col gap-4">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <Repeat className="h-4 w-4 shrink-0 text-[#7C3AED] dark:text-[#C4B5FD]" />
            <h3 className="truncate font-heading text-[15px] font-semibold text-[#251B38] dark:text-[#F5F2FC]">
              {title}
            </h3>
          </div>
          <p className="mt-0.5 text-xs text-[var(--deone-text-muted)] dark:text-[var(--deone-text-muted)]">
            {cadence}
          </p>
        </div>
        <div className="flex items-center gap-1 text-xs font-semibold tabular-nums text-[#6D28D9] dark:text-[#C4B5FD] shrink-0">
          <Flame className="h-3.5 w-3.5 text-[#7C3AED] dark:text-[#F5B8E4]" />
          <span>{streakDays}d streak</span>
        </div>
      </div>

      <div className="weekly-dates">
        {WEEK_LABELS.map((day, idx) => {
          const done = weekStatus[idx];
          return (
            <button
              key={`${day}-${idx}`}
              type="button"
              onClick={() => onToggleDay?.(idx)}
              disabled={!onToggleDay}
              aria-pressed={Boolean(done)}
              aria-label={`${title} ${day} ${done ? 'completed' : 'not completed'}`}
              className={`flex min-h-[48px] flex-col items-center justify-center gap-1 rounded-xl border text-[11px] font-semibold transition-all duration-150 cursor-pointer ${
                done
                  ? 'border-[#7C3AED]/30 bg-[#7C3AED]/12 text-[#5B21B6] dark:border-[#C4B5FD]/30 dark:bg-[#7C3AED]/22 dark:text-[#EDE9FE]'
                  : 'border-[#7C3AED]/10 bg-white/50 text-[var(--deone-text-muted)] hover:border-[#7C3AED]/25 dark:border-[#C4B5FD]/10 dark:bg-[#191427]/60 dark:text-[var(--deone-text-muted)]'
              }`}
            >
              <span>{day}</span>
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  done
                    ? 'bg-[#7C3AED] dark:bg-[#F5B8E4]'
                    : 'bg-[#7C3AED]/20 dark:bg-[#C4B5FD]/20'
                }`}
              />
            </button>
          );
        })}
      </div>
    </GlassCard>
  );
}

/* -------------------------------------------------------------------------- */
/* Focus Timer Display & Controls (Visual Preview Only)                       */
/* -------------------------------------------------------------------------- */

interface TimerWidgetProps {
  onOpenFullscreen: () => void;
  onOpenDeepFocus: () => void;
}

export function TimerWidget({
  onOpenFullscreen,
  onOpenDeepFocus,
}: TimerWidgetProps) {
  const [preset, setPreset] = useState('25');
  const [isVisualRunning, setIsVisualRunning] = useState(false);

  const currentPreset =
    TIMER_PRESETS.find((p) => p.id === preset) || TIMER_PRESETS[0]!;
  const visualTime = isVisualRunning
    ? preset === '25'
      ? '24:38'
      : preset === '45'
        ? '44:12'
        : '59:04'
    : currentPreset.display;

  return (
    <GlassCard padding="lg" className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-xs font-medium text-[var(--deone-text-muted)] dark:text-[var(--deone-text-muted)]">
            Focus session preview · Tabular numerals
          </p>
          <h3 className="mt-0.5 font-heading text-base font-semibold text-[#251B38] dark:text-[#F5F2FC]">
            Design System Architecture
          </h3>
        </div>
        <div className="flex items-center gap-1.5">
          {TIMER_PRESETS.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => {
                setPreset(p.id);
                setIsVisualRunning(false);
              }}
              className={`min-h-[36px] rounded-lg px-2.5 text-xs font-medium tabular-nums transition-colors cursor-pointer ${
                preset === p.id
                  ? 'bg-[#7C3AED]/14 text-[#5B21B6] dark:bg-[#7C3AED]/24 dark:text-[#EDE9FE]'
                  : 'text-[var(--deone-text-muted)] hover:text-[#251B38] dark:text-[var(--deone-text-muted)] dark:hover:text-[#F5F2FC]'
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col items-center justify-center rounded-2xl bg-[#F4F0FE]/85 dark:bg-[#191427]/80 px-6 py-7 border border-[#7C3AED]/10 dark:border-[#C4B5FD]/10">
        <div className="font-heading text-5xl sm:text-6xl font-bold tracking-tight tabular-nums text-[#251B38] dark:text-[#F5F2FC]">
          {visualTime}
        </div>
        <p className="mt-2 text-xs font-medium text-[#5B4E75] dark:text-[#B8AECB]">
          {isVisualRunning
            ? 'Active state preview · Distractions muted'
            : 'Ready state · Visual prototype control'}
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
          <DeoneButton
            variant="primary"
            size="md"
            leftIcon={
              isVisualRunning ? (
                <Pause className="h-4 w-4" />
              ) : (
                <Play className="h-4 w-4" />
              )
            }
            onClick={() => setIsVisualRunning((r) => !r)}
          >
            {isVisualRunning ? 'Pause Preview' : 'Start Focus'}
          </DeoneButton>
          <DeoneButton
            variant="icon"
            size="md"
            aria-label="Reset timer visual"
            onClick={() => setIsVisualRunning(false)}
          >
            <RotateCcw className="h-4 w-4" />
          </DeoneButton>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
        <DeoneButton
          variant="secondary"
          size="sm"
          leftIcon={<Maximize2 className="h-3.5 w-3.5" />}
          onClick={onOpenFullscreen}
        >
          Fullscreen Timer Preview
        </DeoneButton>
        <DeoneButton
          variant="outline"
          size="sm"
          leftIcon={<Moon className="h-3.5 w-3.5" />}
          onClick={onOpenDeepFocus}
        >
          Deep Focus Preview
        </DeoneButton>
      </div>
    </GlassCard>
  );
}

/* -------------------------------------------------------------------------- */
/* Monthly Tracker Grid Cells                                                 */
/* -------------------------------------------------------------------------- */

export function WeeklyDateStrip({
  selectedDateId,
  onSelectDateId,
}: {
  selectedDateId: string;
  onSelectDateId: (id: string) => void;
}) {
  return (
    <div className="weekly-dates">
      {CURRENT_WEEK_DATES.map((d) => {
        const active = d.id === selectedDateId;
        return (
          <button
            key={d.id}
            type="button"
            onClick={() => onSelectDateId(d.id)}
            aria-label={`${d.weekdayShort}${d.dayNum}, ${d.monthLong} ${d.year}`}
            aria-pressed={active}
            className={`flex min-h-[54px] sm:min-h-[60px] flex-col items-center justify-center gap-0.5 rounded-2xl border px-0.5 py-1.5 transition-all duration-150 cursor-pointer ${
              active
                ? 'border-[#7C3AED] bg-[#7C3AED] text-white shadow-[0_8px_18px_-8px_rgba(124,58,237,0.55)] dark:border-[#8B5CF6] dark:bg-[#7C3AED]'
                : 'border-[#7C3AED]/10 dark:border-[#C4B5FD]/12 bg-white/70 dark:bg-[#1F1930]/70 text-[#251B38] dark:text-[#F5F2FC] hover:border-[#7C3AED]/28'
            }`}
          >
            <span
              className={`text-[10px] sm:text-[11px] font-medium ${
                active
                  ? 'text-white/85'
                  : 'text-[var(--deone-text-muted)] dark:text-[var(--deone-text-muted)]'
              }`}
            >
              {d.weekdayShort}
            </span>
            <span className="font-heading text-xs sm:text-sm font-bold tabular-nums">
              {d.dayNum}
            </span>
            <span className="flex items-center gap-0.5 h-1.5">
              {Array.from({ length: d.dots }).map((_, idx) => (
                <span
                  key={idx}
                  className={`h-1 w-1 rounded-full ${
                    active
                      ? 'bg-[#F5B8E4]'
                      : 'bg-[#7C3AED]/60 dark:bg-[#C4B5FD]/70'
                  }`}
                />
              ))}
            </span>
          </button>
        );
      })}
    </div>
  );
}

export function CalendarWidget() {
  const [monthIndex, setMonthIndex] = useState(1); // December 2026
  const [selectedDay, setSelectedDay] = useState(1);

  const current = CALENDAR_MONTHS[monthIndex]!;
  const firstWeekday = new Date(current.year, current.month, 1).getDay(); // 0=Sun..6=Sat
  const daysInMonth = new Date(current.year, current.month + 1, 0).getDate();
  const safeSelectedDay = Math.min(selectedDay, daysInMonth);
  const selectedDateObj = new Date(
    current.year,
    current.month,
    safeSelectedDay,
  );
  const formattedSelected = selectedDateObj.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  const highlightedDays = new Set([1, 3, 4, 8, 10, 12, 15, 18, 22, 26]);

  return (
    <GlassCard padding="md" className="calendar-container flex flex-col gap-3">
      <div className="flex items-center justify-between gap-2">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <CalendarIcon className="h-4 w-4 shrink-0 text-[#7C3AED] dark:text-[#C4B5FD]" />
            <h3 className="truncate font-heading text-[15px] font-semibold text-[#251B38] dark:text-[#F5F2FC]">
              {current.label}
            </h3>
          </div>
          <p className="mt-0.5 text-xs text-[var(--deone-text-muted)] dark:text-[var(--deone-text-muted)] tabular-nums">
            {formattedSelected}
          </p>
        </div>
        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            aria-label="Previous month"
            disabled={monthIndex === 0}
            onClick={() => setMonthIndex((m) => Math.max(0, m - 1))}
            className="flex h-11 w-11 sm:h-9 sm:w-9 items-center justify-center rounded-xl text-[#5B4E75] hover:bg-[#7C3AED]/10 dark:text-[#C5BCD9] disabled:opacity-35 cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            aria-label="Next month"
            disabled={monthIndex === CALENDAR_MONTHS.length - 1}
            onClick={() =>
              setMonthIndex((m) => Math.min(CALENDAR_MONTHS.length - 1, m + 1))
            }
            className="flex h-11 w-11 sm:h-9 sm:w-9 items-center justify-center rounded-xl text-[#5B4E75] hover:bg-[#7C3AED]/10 dark:text-[#C5BCD9] disabled:opacity-35 cursor-pointer"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <label className="calendar-compact">
        Choose date
        <select
          aria-label="Choose date"
          value={safeSelectedDay}
          onChange={(e) => setSelectedDay(Number(e.target.value))}
        >
          {Array.from({ length: daysInMonth }, (_, i) => (
            <option key={i} value={i + 1}>
              {current.label} {i + 1}
            </option>
          ))}
        </select>
      </label>
      <div className="calendar-grid grid grid-cols-7 gap-0.5 sm:gap-1 text-center text-[11px] font-medium text-[var(--deone-text-muted)] dark:text-[var(--deone-text-muted)]">
        {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((d) => (
          <span key={d} className="py-1">
            {d}
          </span>
        ))}
      </div>

      <div className="calendar-grid grid grid-cols-7 gap-0.5 sm:gap-1">
        {Array.from({ length: firstWeekday }).map((_, i) => (
          <span key={`empty-${i}`} className="h-9 sm:h-10" />
        ))}
        {Array.from({ length: daysInMonth }, (_, i) => i + 1).map((day) => {
          const isSelected = day === safeSelectedDay;
          const hasActivity = highlightedDays.has(day);
          return (
            <button
              key={day}
              type="button"
              onClick={() => setSelectedDay(day)}
              aria-label={`${current.label} ${day}`}
              aria-pressed={isSelected}
              className={`relative flex h-9 sm:h-10 flex-col items-center justify-center rounded-xl text-xs font-medium tabular-nums transition-colors cursor-pointer ${
                isSelected
                  ? 'bg-[#7C3AED] text-white font-semibold dark:bg-[#7C3AED]'
                  : 'text-[#251B38] dark:text-[#E9E4F5] hover:bg-[#7C3AED]/10 dark:hover:bg-[#C4B5FD]/12'
              }`}
            >
              <span>{day}</span>
              {hasActivity && (
                <span
                  className={`mt-0.5 h-1 w-1 rounded-full ${
                    isSelected
                      ? 'bg-[#F5B8E4]'
                      : 'bg-[#7C3AED] dark:bg-[#C4B5FD]'
                  }`}
                />
              )}
            </button>
          );
        })}
      </div>
    </GlassCard>
  );
}

/* -------------------------------------------------------------------------- */
/* Empty, Loading, and Error States                                           */
/* -------------------------------------------------------------------------- */

export function EmptyState({ onAction }: { onAction?: () => void }) {
  return (
    <GlassCard
      padding="lg"
      className="flex flex-col items-center justify-center text-center"
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#7C3AED]/10 text-[#7C3AED] dark:bg-[#C4B5FD]/14 dark:text-[#C4B5FD]">
        <Sparkles className="h-5 w-5" />
      </div>
      <h3 className="mt-4 font-heading text-base font-semibold text-[#251B38] dark:text-[#F5F2FC]">
        Your Day One canvas is clear
      </h3>
      <p className="mt-1.5 max-w-xs text-sm text-[#5B4E75] dark:text-[#C5BCD9]">
        Start with one meaningful intention. Add a simple task, recurring habit,
        or focus session.
      </p>
      <div className="mt-5">
        <DeoneButton
          variant="primary"
          size="md"
          leftIcon={<Plus className="h-4 w-4" />}
          onClick={onAction}
        >
          Add First Activity
        </DeoneButton>
      </div>
    </GlassCard>
  );
}

export function LoadingState() {
  return (
    <GlassCard
      padding="md"
      className="flex flex-col gap-3.5"
      role="status"
      aria-busy="true"
      aria-label="Loading activities"
    >
      <div className="flex items-center justify-between">
        <div className="deone-skeleton h-4 w-36 rounded-md bg-[#7C3AED]/10 dark:bg-[#C4B5FD]/12" />
        <div className="deone-skeleton h-3.5 w-16 rounded-md bg-[#7C3AED]/10 dark:bg-[#C4B5FD]/12" />
      </div>
      {[0, 1, 2].map((row) => (
        <div
          key={row}
          className="flex items-center gap-3.5 rounded-2xl border border-[#7C3AED]/8 dark:border-[#C4B5FD]/8 bg-white/45 dark:bg-[#191427]/55 p-3"
        >
          <div className="deone-skeleton h-10 w-10 shrink-0 rounded-xl bg-[#7C3AED]/12 dark:bg-[#C4B5FD]/14" />
          <div className="flex-1 space-y-2">
            <div className="deone-skeleton h-3.5 w-3/5 rounded bg-[#7C3AED]/12 dark:bg-[#C4B5FD]/14" />
            <div className="deone-skeleton h-3 w-2/5 rounded bg-[#7C3AED]/8 dark:bg-[#C4B5FD]/10" />
          </div>
        </div>
      ))}
    </GlassCard>
  );
}

export function ErrorState({ onRetry }: { onRetry?: () => void }) {
  return (
    <GlassCard
      padding="md"
      className="flex flex-col items-start gap-3 border-[#DC2626]/25 dark:border-[#F87171]/25"
    >
      <div className="flex items-center gap-2.5 text-[#DC2626] dark:text-[#F87171]">
        <AlertCircle className="h-5 w-5 shrink-0" />
        <h3 className="font-heading text-[15px] font-semibold">
          Unable to refresh daily summary
        </h3>
      </div>
      <p className="text-sm text-[#5B4E75] dark:text-[#C5BCD9]">
        The activity summary could not be loaded. Try again.
      </p>
      <DeoneButton
        variant="outline"
        size="sm"
        leftIcon={<RefreshCw className="h-3.5 w-3.5" />}
        onClick={onRetry}
      >
        Try again
      </DeoneButton>
    </GlassCard>
  );
}

/* -------------------------------------------------------------------------- */
/* Analytics Cards & Charts                                                   */
/* -------------------------------------------------------------------------- */

interface AnalyticsCardProps {
  label: string;
  value: string;
  delta: string;
  positive?: boolean;
  context: string;
}

export function AnalyticsCard({
  label,
  value,
  delta,
  positive = true,
  context,
}: AnalyticsCardProps) {
  return (
    <GlassCard padding="md" className="flex flex-col justify-between gap-3">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-medium text-[#5B4E75] dark:text-[#C5BCD9]">
          {label}
        </span>
        <span
          className={`text-xs font-semibold tabular-nums ${
            positive
              ? 'text-[#047857] dark:text-[#34D399]'
              : 'text-[#B45309] dark:text-[#FBBF24]'
          }`}
        >
          {delta}
        </span>
      </div>
      <div className="font-heading text-2xl sm:text-[28px] font-bold tabular-nums text-[#251B38] dark:text-[#F5F2FC]">
        {value}
      </div>
      <p className="text-xs text-[var(--deone-text-muted)] dark:text-[var(--deone-text-muted)]">
        {context}
      </p>
    </GlassCard>
  );
}

export function WeeklyFocusChart() {
  const [hovered, setHovered] = useState<number | null>(3);
  const maxMins = 180;

  return (
    <GlassCard padding="md" className="flex flex-col gap-4">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <h3 className="font-heading text-[15px] font-semibold text-[#251B38] dark:text-[#F5F2FC]">
            Weekly Focus Minutes
          </h3>
          <p className="text-xs text-[var(--deone-text-muted)] dark:text-[var(--deone-text-muted)]">
            Deep work sessions · Hover or tap bars to inspect
          </p>
        </div>
        <span className="font-heading text-sm font-bold tabular-nums text-[#7C3AED] dark:text-[#C4B5FD]">
          {hovered !== null
            ? `${WEEKLY_FOCUS_DATA[hovered]!.day}: ${WEEKLY_FOCUS_DATA[hovered]!.mins} min`
            : '836 min total'}
        </span>
      </div>

      <div className="grid grid-cols-7 items-end gap-2 sm:gap-3 pt-4 h-44">
        {WEEKLY_FOCUS_DATA.map((item, idx) => {
          const heightPct = Math.round((item.mins / maxMins) * 100);
          const isActive = hovered === idx;
          return (
            <button
              key={item.day}
              type="button"
              onMouseEnter={() => setHovered(idx)}
              onFocus={() => setHovered(idx)}
              onClick={() => setHovered(idx)}
              className="group flex h-full flex-col items-center justify-end gap-2 cursor-pointer"
            >
              <div className="relative flex w-full flex-1 items-end justify-center">
                <div
                  style={{ height: `${heightPct}%` }}
                  className={`w-full max-w-[34px] rounded-t-xl rounded-b-md transition-all duration-200 ${
                    isActive
                      ? 'deone-brand-gradient shadow-[0_8px_18px_-6px_rgba(124,58,237,0.45)]'
                      : 'bg-[#7C3AED]/20 dark:bg-[#C4B5FD]/22 group-hover:bg-[#7C3AED]/40'
                  }`}
                />
              </div>
              <span
                className={`text-[11px] font-medium ${
                  isActive
                    ? 'text-[#251B38] dark:text-[#F5F2FC] font-semibold'
                    : 'text-[var(--deone-text-muted)] dark:text-[var(--deone-text-muted)]'
                }`}
              >
                {item.day}
              </span>
            </button>
          );
        })}
      </div>
    </GlassCard>
  );
}

export function ActivityDistributionChart() {
  const categories = [
    {
      name: 'Deep Work',
      pct: 46,
      hours: '6.4h',
      color: 'bg-[#7C3AED] dark:bg-[#7C3AED]',
    },
    {
      name: 'Movement & Health',
      pct: 24,
      hours: '3.3h',
      color: 'bg-[#A78BFA]',
    },
    {
      name: 'Reading & Learning',
      pct: 19,
      hours: '2.6h',
      color: 'bg-[#F5B8E4]',
    },
    {
      name: 'Planning & Review',
      pct: 11,
      hours: '1.5h',
      color: 'bg-[#C4B5FD]/70',
    },
  ];

  return (
    <GlassCard padding="md" className="flex flex-col gap-4">
      <div className="flex items-baseline justify-between gap-2">
        <h3 className="font-heading text-[15px] font-semibold text-[#251B38] dark:text-[#F5F2FC]">
          Activity Distribution
        </h3>
        <span className="text-xs font-semibold tabular-nums text-[#5B4E75] dark:text-[#C5BCD9]">
          13.8 hrs logged
        </span>
      </div>

      {/* Segmented horizontal bar */}
      <div className="flex h-3 w-full overflow-hidden rounded-full bg-[#7C3AED]/10 dark:bg-[#C4B5FD]/12 gap-0.5">
        {categories.map((c) => (
          <div
            key={c.name}
            style={{ width: `${c.pct}%` }}
            className={`h-full first:rounded-l-full last:rounded-r-full ${c.color}`}
          />
        ))}
      </div>

      <div className="space-y-2.5">
        {categories.map((c) => (
          <div
            key={c.name}
            className="flex items-center justify-between gap-3 text-xs"
          >
            <div className="flex items-center gap-2 min-w-0">
              <span
                className={`h-2.5 w-2.5 shrink-0 rounded-full ${c.color}`}
              />
              <span className="truncate font-medium text-[#251B38] dark:text-[#E9E4F5]">
                {c.name}
              </span>
            </div>
            <div className="flex items-center gap-2 shrink-0 tabular-nums">
              <span className="text-[var(--deone-text-muted)] dark:text-[var(--deone-text-muted)]">
                {c.hours}
              </span>
              <span className="w-8 text-right font-semibold text-[#251B38] dark:text-[#F5F2FC]">
                {c.pct}%
              </span>
            </div>
          </div>
        ))}
      </div>
    </GlassCard>
  );
}

/* -------------------------------------------------------------------------- */
/* Profile Component                                                          */
/* -------------------------------------------------------------------------- */

export function ProfileCard() {
  const [gentleReminders, setGentleReminders] = useState(true);
  const [morningReset, setMorningReset] = useState(true);

  return (
    <GlassCard padding="lg" className="flex flex-col gap-5">
      <div className="flex items-center gap-4">
        <div className="deone-brand-gradient flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl font-heading text-lg font-bold text-white shadow-sm">
          ML
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="truncate font-heading text-base font-bold text-[#251B38] dark:text-[#F5F2FC]">
            Maya Lin
          </h3>
          <p className="truncate text-xs text-[#5B4E75] dark:text-[#C5BCD9]">
            Product Architect · Member since Day One
          </p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2.5 rounded-2xl bg-[#F4F0FE]/85 dark:bg-[#191427]/80 p-3.5 border border-[#7C3AED]/10 dark:border-[#C4B5FD]/10">
        <div>
          <p className="text-[11px] text-[var(--deone-text-muted)] dark:text-[var(--deone-text-muted)]">
            Current Streak
          </p>
          <p className="mt-0.5 flex items-center gap-1 font-heading text-base font-bold tabular-nums text-[#251B38] dark:text-[#F5F2FC]">
            <Flame className="h-4 w-4 text-[#7C3AED] dark:text-[#F5B8E4]" />
            18d
          </p>
        </div>
        <div>
          <p className="text-[11px] text-[var(--deone-text-muted)] dark:text-[var(--deone-text-muted)]">
            Focus Hours
          </p>
          <p className="mt-0.5 flex items-center gap-1 font-heading text-base font-bold tabular-nums text-[#251B38] dark:text-[#F5F2FC]">
            <BookOpen className="h-4 w-4 text-[#7C3AED] dark:text-[#C4B5FD]" />
            64.5h
          </p>
        </div>
        <div>
          <p className="text-[11px] text-[var(--deone-text-muted)] dark:text-[var(--deone-text-muted)]">
            Milestones
          </p>
          <p className="mt-0.5 flex items-center gap-1 font-heading text-base font-bold tabular-nums text-[#251B38] dark:text-[#F5F2FC]">
            <Award className="h-4 w-4 text-[#047857] dark:text-[#34D399]" />
            12
          </p>
        </div>
      </div>

      <div className="divide-y divide-[#7C3AED]/10 dark:divide-[#C4B5FD]/10">
        <div className="pb-2">
          <DeoneSwitch
            checked={morningReset}
            onChange={setMorningReset}
            label="Day One Morning Reset"
            description="Start every morning with a clean daily canvas at 05:00"
          />
        </div>
        <div className="pt-2">
          <DeoneSwitch
            checked={gentleReminders}
            onChange={setGentleReminders}
            label="Gentle Focus Nudges"
            description="Subtle silent transitions between scheduled activity blocks"
          />
        </div>
      </div>
    </GlassCard>
  );
}
