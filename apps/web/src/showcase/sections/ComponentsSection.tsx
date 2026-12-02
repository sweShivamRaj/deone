import { MonthlyTrackerGrid } from '../../components/ui/MonthlyTracker';
import { CURRENT_WEEK_DATES } from '../fixtures/week';
import { useState } from 'react';
import {
  Bell,
  BookOpen,
  Calendar,
  Compass,
  Dumbbell,
  Home,
  LayoutGrid,
  Plus,
  Settings,
  Sliders,
  Sparkles,
  Timer,
  User,
} from 'lucide-react';
import {
  CircularProgress,
  DeoneButton,
  DeoneCheckbox,
  DeoneInput,
  DeoneModal,
  DeoneSearchInput,
  DeoneSelect,
  DeoneSwitch,
  GlassCard,
  LinearProgress,
  SegmentedControl,
  ToastCard,
  type ToastTone,
} from '../../components/ui/Primitives';
import {
  ActivityCard,
  ActivityDistributionChart,
  AnalyticsCard,
  CalendarWidget,
  EmptyState,
  ErrorState,
  LoadingState,
  MeasurableGoalCard,
  ProfileCard,
  RecurringActivityCard,
  SimpleTaskCard,
  TimerWidget,
  WeeklyDateStrip,
  WeeklyFocusChart,
} from '../../components/ui/ProductivityCards';

type ComponentCategory =
  | 'all'
  | 'controls'
  | 'activities'
  | 'progress'
  | 'tracking'
  | 'navigation'
  | 'feedback'
  | 'analytics';

interface ComponentsSectionProps {
  onNotify: (tone: ToastTone, title: string, description?: string) => void;
  onOpenFullscreenTimer: () => void;
  onOpenDeepFocus: () => void;
}

export function ComponentsSection({
  onNotify,
  onOpenFullscreenTimer,
  onOpenDeepFocus,
}: ComponentsSectionProps) {
  const [category, setCategory] = useState<ComponentCategory>('all');
  const [searchValue, setSearchValue] = useState('');
  const [cadence, setCadence] = useState('daily');
  const [segmentValue, setSegmentValue] = useState('today');

  // Checkboxes & Switches
  const [checkMorning, setCheckMorning] = useState(true);
  const [checkDeepWork, setCheckDeepWork] = useState(false);
  const [switchFocus, setSwitchFocus] = useState(true);
  const [switchSummary, setSwitchSummary] = useState(false);

  // Interactive Cards
  const [activityStatus, setActivityStatus] = useState<
    'upcoming' | 'active' | 'completed'
  >('active');
  const [taskOneDone, setTaskOneDone] = useState(false);
  const [taskTwoDone, setTaskTwoDone] = useState(true);
  const [hydrationL, setHydrationL] = useState(1.8);
  const [readingPages, setReadingPages] = useState(24);
  const [recurringDays, setRecurringDays] = useState([
    true,
    true,
    true,
    true,
    false,
    true,
    false,
  ]);
  const [selectedWeekDateId, setSelectedWeekDateId] = useState('2026-12-01');
  const [ringValue, setRingValue] = useState(74);

  // Modal & Navigation preview
  const [demoModalOpen, setDemoModalOpen] = useState(false);
  const [miniNavTab, setMiniNavTab] = useState('today');

  const selectedWeekDate =
    CURRENT_WEEK_DATES.find((d) => d.id === selectedWeekDateId) ||
    CURRENT_WEEK_DATES[1]!;

  const show = (cat: ComponentCategory) =>
    category === 'all' || category === cat;

  const toggleRecurringDay = (idx: number) => {
    setRecurringDays((prev) => prev.map((v, i) => (i === idx ? !v : v)));
  };

  return (
    <div className="space-y-6 sm:space-y-9">
      {/* Header + Filter Controls */}
      <div className="space-y-4">
        <div>
          <p className="text-xs font-medium text-[var(--deone-text-muted)] dark:text-[var(--deone-text-muted)]">
            Component Library · 24 Reusable Patterns & Interactive States
          </p>
          <h1 className="mt-1 font-heading text-2xl sm:text-3xl font-bold text-[#251B38] dark:text-[#F5F2FC]">
            Reusable Components
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-[#5B4E75] dark:text-[#C5BCD9]">
            Every primitive is interactive — toggle tasks, increment goals,
            inspect focus states, preview modals, and launch Fullscreen Timer or
            Deep Focus surfaces.
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5 rounded-2xl bg-[#EFEAFA]/90 dark:bg-[#191427]/90 p-1.5 border border-[#7C3AED]/10 dark:border-[#C4B5FD]/12">
          {[
            { id: 'all', label: 'All Components' },
            { id: 'controls', label: 'Controls & Inputs' },
            { id: 'activities', label: 'Activity & Tasks' },
            { id: 'progress', label: 'Progress & Timers' },
            { id: 'tracking', label: 'Tracker & Calendar' },
            { id: 'navigation', label: 'Navigation & Modal' },
            { id: 'feedback', label: 'Toasts & States' },
            { id: 'analytics', label: 'Analytics & Profile' },
          ].map((tab) => {
            const active = category === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setCategory(tab.id as ComponentCategory)}
                className={`min-h-[38px] rounded-xl px-3.5 text-xs font-medium whitespace-nowrap shrink-0 transition-all duration-150 cursor-pointer ${
                  active
                    ? 'bg-white dark:bg-[#2C2445] text-[#251B38] dark:text-[#F5F2FC] shadow-sm'
                    : 'text-[#5B4E75] dark:text-[#A99EC4] hover:text-[#251B38] dark:hover:text-[#F5F2FC]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* ------------------------------------------------------------------ */}
      {/* 1. Controls, Buttons, Inputs, Dropdowns, Checkboxes & Switches     */}
      {/* ------------------------------------------------------------------ */}
      {show('controls') && (
        <section className="space-y-5">
          <div>
            <h2 className="font-heading text-xl font-bold text-[#251B38] dark:text-[#F5F2FC]">
              Controls, Inputs & Interactive States
            </h2>
            <p className="text-xs text-[var(--deone-text-muted)] dark:text-[var(--deone-text-muted)]">
              Primary, secondary, outline, ghost, and icon buttons across
              default, hover, active, focused, and disabled states.
            </p>
          </div>

          <div className="grid gap-5 lg:grid-cols-2">
            {/* Button Variants & State Matrix */}
            <GlassCard padding="lg" className="space-y-5">
              <div className="flex items-center justify-between">
                <h3 className="font-heading text-sm font-semibold text-[#251B38] dark:text-[#F5F2FC]">
                  Button Hierarchy & Icon Triggers
                </h3>
                <span className="text-xs text-[var(--deone-text-muted)] dark:text-[var(--deone-text-muted)]">
                  44–48px touch targets
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <DeoneButton
                  variant="primary"
                  leftIcon={<Plus className="h-4 w-4" />}
                  onClick={() =>
                    onNotify(
                      'success',
                      'Primary Action',
                      'Triggered primary button interaction.',
                    )
                  }
                >
                  New Activity
                </DeoneButton>
                <DeoneButton
                  variant="secondary"
                  onClick={() =>
                    onNotify(
                      'info',
                      'Secondary Action',
                      'Soft lavender glass surface button.',
                    )
                  }
                >
                  Schedule Block
                </DeoneButton>
                <DeoneButton
                  variant="outline"
                  onClick={() =>
                    onNotify(
                      'info',
                      'Outline Action',
                      'Hairline glass border control.',
                    )
                  }
                >
                  Export Summary
                </DeoneButton>
                <DeoneButton variant="ghost">Dismiss</DeoneButton>
                <DeoneButton variant="icon" aria-label="Filter settings">
                  <Sliders className="h-4 w-4" />
                </DeoneButton>
                <DeoneButton variant="icon" aria-label="Notifications">
                  <Bell className="h-4 w-4" />
                </DeoneButton>
              </div>

              {/* Explicit State Specimen Row */}
              <div className="pt-4 border-t border-[#7C3AED]/10 dark:border-[#C4B5FD]/10 space-y-2.5">
                <p className="text-xs font-medium text-[var(--deone-text-muted)] dark:text-[var(--deone-text-muted)]">
                  Component State Reference
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  <div className="space-y-1">
                    <span className="text-[11px] text-[var(--deone-text-muted)] dark:text-[var(--deone-text-muted)]">
                      Default
                    </span>
                    <DeoneButton variant="primary" size="sm" className="w-full">
                      Save Goal
                    </DeoneButton>
                  </div>
                  <div className="space-y-1">
                    <span className="text-[11px] text-[var(--deone-text-muted)] dark:text-[var(--deone-text-muted)]">
                      Hover / Elevated
                    </span>
                    <DeoneButton
                      variant="primary"
                      size="sm"
                      className="w-full bg-[#6D28D9] dark:bg-[#7C3AED]"
                    >
                      Save Goal
                    </DeoneButton>
                  </div>
                  <div className="space-y-1">
                    <span className="text-[11px] text-[var(--deone-text-muted)] dark:text-[var(--deone-text-muted)]">
                      Active / Focused
                    </span>
                    <DeoneButton
                      variant="primary"
                      size="sm"
                      active
                      className="w-full"
                    >
                      Save Goal
                    </DeoneButton>
                  </div>
                  <div className="space-y-1">
                    <span className="text-[11px] text-[var(--deone-text-muted)] dark:text-[var(--deone-text-muted)]">
                      Completed
                    </span>
                    <button
                      type="button"
                      className="min-h-[40px] w-full rounded-xl bg-[#047857]/12 dark:bg-[#34D399]/18 text-[#047857] dark:text-[#34D399] text-[13px] font-semibold cursor-default"
                    >
                      Completed
                    </button>
                  </div>
                  <div className="space-y-1">
                    <span className="text-[11px] text-[var(--deone-text-muted)] dark:text-[var(--deone-text-muted)]">
                      Disabled
                    </span>
                    <DeoneButton
                      variant="primary"
                      size="sm"
                      disabled
                      className="w-full"
                    >
                      Locked
                    </DeoneButton>
                  </div>
                  <div className="space-y-1">
                    <span className="text-[11px] text-[var(--deone-text-muted)] dark:text-[var(--deone-text-muted)]">
                      Disabled Outline
                    </span>
                    <DeoneButton
                      variant="outline"
                      size="sm"
                      disabled
                      className="w-full"
                    >
                      Unavailable
                    </DeoneButton>
                  </div>
                </div>
              </div>
            </GlassCard>

            {/* Inputs, Search & Dropdowns */}
            <GlassCard padding="lg" className="space-y-4">
              <h3 className="font-heading text-sm font-semibold text-[#251B38] dark:text-[#F5F2FC]">
                Text Inputs, Search & Selection Controls
              </h3>

              <DeoneSearchInput
                value={searchValue}
                onChange={setSearchValue}
                placeholder="Search daily activities or goals..."
              />

              <div className="grid gap-3.5 sm:grid-cols-2">
                <DeoneInput
                  label="Activity Title"
                  placeholder="e.g., Morning Mobility"
                  defaultValue="Deep Writing Block"
                  helperText="Short, action-oriented label"
                />
                <DeoneInput
                  label="Daily Target (Error State)"
                  defaultValue="-45"
                  errorText="Target must be greater than 0"
                />
              </div>

              <div className="grid gap-3.5 sm:grid-cols-2 items-end">
                <DeoneSelect
                  label="Recurrence Cadence"
                  value={cadence}
                  onChange={setCadence}
                  options={[
                    {
                      value: 'daily',
                      label: 'Every Day',
                      description: 'Resets at 05:00 local time',
                    },
                    {
                      value: 'weekdays',
                      label: 'Weekdays Only',
                      description: 'Monday through Friday',
                    },
                    {
                      value: 'custom',
                      label: '3× Weekly',
                      description: 'Flexible weekly consistency',
                    },
                  ]}
                />
                <DeoneInput
                  label="Disabled Field"
                  value="Workspace Default"
                  disabled
                  readOnly
                />
              </div>
            </GlassCard>

            {/* Checkboxes, Toggles & Segmented Controls */}
            <GlassCard
              padding="lg"
              className="lg:col-span-2 grid gap-6 md:grid-cols-3"
            >
              <div className="space-y-2">
                <h3 className="font-heading text-sm font-semibold text-[#251B38] dark:text-[#F5F2FC]">
                  Checkboxes
                </h3>
                <DeoneCheckbox
                  checked={checkMorning}
                  onChange={setCheckMorning}
                  label="Morning Planning Ritual"
                  description="Checked interactive state"
                />
                <DeoneCheckbox
                  checked={checkDeepWork}
                  onChange={setCheckDeepWork}
                  label="Enable Focus Ambient Chime"
                  description="Default unchecked state"
                />
                <DeoneCheckbox
                  checked={true}
                  onChange={() => {}}
                  disabled
                  label="Archived System Habit"
                  description="Disabled checked state"
                />
              </div>

              <div className="space-y-1">
                <h3 className="font-heading text-sm font-semibold text-[#251B38] dark:text-[#F5F2FC]">
                  Toggle Switches
                </h3>
                <DeoneSwitch
                  checked={switchFocus}
                  onChange={setSwitchFocus}
                  label="Auto-dim during Focus"
                  description="Reduces surface chrome while active"
                />
                <DeoneSwitch
                  checked={switchSummary}
                  onChange={setSwitchSummary}
                  label="Evening Reflection Prompt"
                  description="Appears gently at 21:00"
                />
                <DeoneSwitch
                  checked={false}
                  onChange={() => {}}
                  disabled
                  label="Cloud Sync (Disabled)"
                  description="Preview state only"
                />
              </div>

              <div className="space-y-3">
                <h3 className="font-heading text-sm font-semibold text-[#251B38] dark:text-[#F5F2FC]">
                  Segmented Controls
                </h3>
                <p className="text-xs text-[var(--deone-text-muted)] dark:text-[var(--deone-text-muted)]">
                  Clean tactile switcher for horizon filters and theme
                  preferences.
                </p>
                <SegmentedControl
                  ariaLabel="Time horizon"
                  value={segmentValue}
                  onChange={setSegmentValue}
                  options={[
                    { value: 'today', label: 'Today' },
                    { value: 'week', label: 'Week' },
                    { value: 'month', label: 'Month' },
                  ]}
                />
                <p className="text-xs text-[#5B4E75] dark:text-[#C5BCD9]">
                  Selected horizon:{' '}
                  <strong className="capitalize text-[#251B38] dark:text-[#F5F2FC]">
                    {segmentValue}
                  </strong>
                </p>
              </div>
            </GlassCard>
          </div>
        </section>
      )}

      {/* ------------------------------------------------------------------ */}
      {/* 2. Activity, Task, Measurable Goal & Recurring Cards               */}
      {/* ------------------------------------------------------------------ */}
      {show('activities') && (
        <section className="space-y-5">
          <div>
            <h2 className="font-heading text-xl font-bold text-[#251B38] dark:text-[#F5F2FC]">
              Activity, Task, Goal & Recurring Cards
            </h2>
            <p className="text-xs text-[var(--deone-text-muted)] dark:text-[var(--deone-text-muted)]">
              The four foundational productivity objects in deone — click to
              toggle completion or increment measurable progress.
            </p>
          </div>

          <div className="grid gap-5 lg:grid-cols-2">
            {/* Activity Cards */}
            <div className="space-y-3">
              <p className="text-xs font-semibold text-[#5B4E75] dark:text-[#C5BCD9]">
                Activity Cards (Scheduled · Active · Completed)
              </p>
              <ActivityCard
                title="Design System Token Audit"
                category="Deep Work"
                timeWindow="09:00 – 10:00"
                duration="60 min"
                status={activityStatus}
                icon={<Sparkles className="h-5 w-5" />}
                onToggle={() =>
                  setActivityStatus((s) =>
                    s === 'upcoming'
                      ? 'active'
                      : s === 'active'
                        ? 'completed'
                        : 'upcoming',
                  )
                }
              />
              <ActivityCard
                title="Strength & Mobility Flow"
                category="Movement"
                timeWindow="07:15 – 07:50"
                duration="35 min"
                status="completed"
                icon={<Dumbbell className="h-5 w-5" />}
              />
              <ActivityCard
                title="Quiet Reading Session"
                category="Learning"
                timeWindow="20:30 – 21:00"
                duration="30 min"
                status="upcoming"
                icon={<BookOpen className="h-5 w-5" />}
              />
            </div>

            {/* Simple Task Cards */}
            <div className="space-y-3">
              <p className="text-xs font-semibold text-[#5B4E75] dark:text-[#C5BCD9]">
                Simple Task Cards (Interactive & Disabled States)
              </p>
              <SimpleTaskCard
                title="Finalize Phase 02B glass border contrast specs"
                meta="Product Design · Today 14:00"
                completed={taskOneDone}
                onToggle={() => setTaskOneDone((v) => !v)}
              />
              <SimpleTaskCard
                title="Review mobile bottom navigation touch targets"
                meta="Ergonomics · Completed at 09:42"
                completed={taskTwoDone}
                onToggle={() => setTaskTwoDone((v) => !v)}
              />
              <SimpleTaskCard
                title="Archive completed Q3 design milestones"
                meta="Locked · Disabled preview state"
                completed={false}
                disabled
                onToggle={() => {}}
              />
            </div>

            {/* Measurable Goal Cards */}
            <MeasurableGoalCard
              title="Daily Hydration"
              subtitle="Measurable goal · Tap + / − to adjust"
              unit="L"
              current={hydrationL}
              target={2.5}
              step={0.25}
              onChange={setHydrationL}
            />
            <MeasurableGoalCard
              title="Focused Reading"
              subtitle="Daily page count"
              unit="pages"
              current={readingPages}
              target={30}
              step={3}
              onChange={setReadingPages}
            />

            {/* Recurring Activity Cards */}
            <div className="lg:col-span-2 grid gap-5 md:grid-cols-2">
              <RecurringActivityCard
                title="Morning Daylight Walk"
                cadence="Daily recurring · 20 min outdoors"
                streakDays={14}
                weekStatus={recurringDays}
                onToggleDay={toggleRecurringDay}
              />
              <RecurringActivityCard
                title="Evening Journal & Reset"
                cadence="Weekdays · 10 min reflection"
                streakDays={9}
                weekStatus={[true, true, true, false, true, false, false]}
              />
            </div>
          </div>
        </section>
      )}

      {/* ------------------------------------------------------------------ */}
      {/* 3. Progress Indicators & Timer Displays                            */}
      {/* ------------------------------------------------------------------ */}
      {show('progress') && (
        <section className="space-y-5">
          <div>
            <h2 className="font-heading text-xl font-bold text-[#251B38] dark:text-[#F5F2FC]">
              Progress Indicators & Focus Timers
            </h2>
            <p className="text-xs text-[var(--deone-text-muted)] dark:text-[var(--deone-text-muted)]">
              Circular daily completion rings, semantic linear progress bars,
              standard timer card, plus Fullscreen Timer & Deep Focus previews.
            </p>
          </div>

          <div className="grid gap-5 lg:grid-cols-12">
            <GlassCard
              padding="lg"
              className="lg:col-span-5 flex flex-col justify-between gap-6"
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-heading text-sm font-semibold text-[#251B38] dark:text-[#F5F2FC]">
                  Circular & Linear Progress
                </h3>
                <div className="flex items-center gap-1">
                  {[35, 74, 100].map((v) => (
                    <button
                      key={v}
                      type="button"
                      onClick={() => setRingValue(v)}
                      className={`rounded-lg px-2 py-1 text-xs font-medium tabular-nums cursor-pointer transition-colors ${
                        ringValue === v
                          ? 'bg-[#7C3AED]/14 text-[#5B21B6] dark:bg-[#7C3AED]/24 dark:text-[#EDE9FE]'
                          : 'text-[var(--deone-text-muted)] hover:text-[#251B38] dark:text-[var(--deone-text-muted)]'
                      }`}
                    >
                      {v}%
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-around gap-4 py-2">
                <CircularProgress
                  value={ringValue}
                  size={124}
                  strokeWidth={10}
                  sublabel="Daily score"
                  idSuffix="comp-main"
                />
                <CircularProgress
                  value={100}
                  size={88}
                  strokeWidth={8}
                  label="7/7"
                  sublabel="Complete"
                  idSuffix="comp-mini"
                />
              </div>

              <div className="space-y-3.5 pt-2 border-t border-[#7C3AED]/10 dark:border-[#C4B5FD]/10">
                <LinearProgress
                  value={ringValue}
                  label="Brand Primary"
                  valueLabel={`${ringValue}%`}
                  tone="brand"
                />
                <LinearProgress
                  value={100}
                  label="Milestone Reached"
                  valueLabel="Complete"
                  tone="success"
                  size="sm"
                />
                <LinearProgress
                  value={42}
                  label="Approaching Cut-off"
                  valueLabel="2h left"
                  tone="warning"
                  size="sm"
                />
              </div>
            </GlassCard>

            <div className="lg:col-span-7">
              <TimerWidget
                onOpenFullscreen={onOpenFullscreenTimer}
                onOpenDeepFocus={onOpenDeepFocus}
              />
            </div>
          </div>
        </section>
      )}

      {/* ------------------------------------------------------------------ */}
      {/* 4. Monthly Tracker Grid & Calendar Components                      */}
      {/* ------------------------------------------------------------------ */}
      {show('tracking') && (
        <section className="space-y-5">
          <div>
            <h2 className="font-heading text-xl font-bold text-[#251B38] dark:text-[#F5F2FC]">
              Monthly Tracker Grid & Calendar Components
            </h2>
            <p className="text-xs text-[var(--deone-text-muted)] dark:text-[var(--deone-text-muted)]">
              Interactive 31-day spreadsheet tracker, mobile weekly date strip,
              and monthly calendar picker.
            </p>
          </div>

          <div className="space-y-4">
            <GlassCard padding="md" className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-semibold text-[#251B38] dark:text-[#F5F2FC]">
                  Weekly Date Scroller
                </span>
                <span className="text-[var(--deone-text-muted)] dark:text-[var(--deone-text-muted)] tabular-nums">
                  {selectedWeekDate.weekdayShort}, {selectedWeekDate.monthShort}{' '}
                  {selectedWeekDate.dayNum}, {selectedWeekDate.year}
                </span>
              </div>
              <WeeklyDateStrip
                selectedDateId={selectedWeekDateId}
                onSelectDateId={setSelectedWeekDateId}
              />
            </GlassCard>

            <div className="grid gap-5 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <MonthlyTrackerGrid />
              </div>
              <div className="lg:col-span-5">
                <CalendarWidget />
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ------------------------------------------------------------------ */}
      {/* 5. Navigation Components & Modal Dialog                            */}
      {/* ------------------------------------------------------------------ */}
      {show('navigation') && (
        <section className="space-y-5">
          <div>
            <h2 className="font-heading text-xl font-bold text-[#251B38] dark:text-[#F5F2FC]">
              Navigation Components & Modal Dialogs
            </h2>
            <p className="text-xs text-[var(--deone-text-muted)] dark:text-[var(--deone-text-muted)]">
              Thumb-zone mobile bottom bar, tablet icon rail preview, and
              elevated Liquid Glass modal trigger.
            </p>
          </div>

          <div className="grid gap-5 lg:grid-cols-2">
            {/* Mobile Bottom Bar Component Specimen */}
            <GlassCard padding="lg" className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-heading text-sm font-semibold text-[#251B38] dark:text-[#F5F2FC]">
                  Mobile Bottom Navigation Bar
                </h3>
                <span className="text-xs text-[var(--deone-text-muted)] dark:text-[var(--deone-text-muted)]">
                  48px+ targets
                </span>
              </div>

              <div className="deone-glass-elevated grid grid-cols-5 items-center rounded-2xl p-1.5">
                {[
                  { id: 'today', label: 'Today', icon: Home },
                  { id: 'focus', label: 'Focus', icon: Timer },
                  { id: 'calendar', label: 'Plan', icon: Calendar },
                  { id: 'insights', label: 'Insights', icon: Compass },
                  { id: 'profile', label: 'Profile', icon: User },
                ].map((item) => {
                  const Icon = item.icon;
                  const active = miniNavTab === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setMiniNavTab(item.id)}
                      className={`flex min-h-[52px] flex-col items-center justify-center gap-1 rounded-xl transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#7C3AED]/12 text-[#7C3AED] dark:bg-[#7C3AED]/20 dark:text-[#EDE9FE]'
                          : 'text-[var(--deone-text-muted)] hover:text-[#251B38] dark:text-[var(--deone-text-muted)] dark:hover:text-[#F5F2FC]'
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                      <span className="text-[10px] font-medium">
                        {item.label}
                      </span>
                    </button>
                  );
                })}
              </div>

              <p className="text-xs text-[var(--deone-text-muted)] dark:text-[var(--deone-text-muted)]">
                Active destination:{' '}
                <strong className="capitalize text-[#251B38] dark:text-[#F5F2FC]">
                  {miniNavTab}
                </strong>
                . Keeps primary navigation inside the natural bottom thumb zone.
              </p>
            </GlassCard>

            {/* Modal Dialog Specimen */}
            <GlassCard
              padding="lg"
              className="flex flex-col justify-between gap-4"
            >
              <div className="space-y-1.5">
                <h3 className="font-heading text-sm font-semibold text-[#251B38] dark:text-[#F5F2FC]">
                  Modal Dialog & Focus Surface
                </h3>
                <p className="text-sm text-[#5B4E75] dark:text-[#C5BCD9]">
                  Elevated 28px Liquid Glass dialog with dimmed backdrop scrim,
                  Escape key handling, and accessible focus hierarchy.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                <DeoneButton
                  variant="primary"
                  leftIcon={<LayoutGrid className="h-4 w-4" />}
                  onClick={() => setDemoModalOpen(true)}
                >
                  Open Modal Preview
                </DeoneButton>
                <DeoneButton
                  variant="outline"
                  leftIcon={<Settings className="h-4 w-4" />}
                  onClick={onOpenDeepFocus}
                >
                  Open Deep Focus
                </DeoneButton>
              </div>
            </GlassCard>
          </div>
        </section>
      )}

      {/* ------------------------------------------------------------------ */}
      {/* 6. Toasts, Empty, Loading & Error States                           */}
      {/* ------------------------------------------------------------------ */}
      {show('feedback') && (
        <section className="space-y-5">
          <div>
            <h2 className="font-heading text-xl font-bold text-[#251B38] dark:text-[#F5F2FC]">
              Toast Notifications & System States
            </h2>
            <p className="text-xs text-[var(--deone-text-muted)] dark:text-[var(--deone-text-muted)]">
              Live toast triggers alongside empty, loading skeleton, and
              recoverable error state templates.
            </p>
          </div>

          <GlassCard padding="lg" className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="font-heading text-sm font-semibold text-[#251B38] dark:text-[#F5F2FC]">
                  Interactive Toast Notifications
                </h3>
                <p className="text-xs text-[var(--deone-text-muted)] dark:text-[var(--deone-text-muted)]">
                  Click any tone below to trigger a live floating notification.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <DeoneButton
                  variant="secondary"
                  size="sm"
                  onClick={() =>
                    onNotify(
                      'success',
                      'Daily goal reached',
                      'Morning Hydration 2.5 L complete.',
                    )
                  }
                >
                  Trigger Success
                </DeoneButton>
                <DeoneButton
                  variant="outline"
                  size="sm"
                  onClick={() =>
                    onNotify(
                      'info',
                      'Day One reminder',
                      'Focus block starts in 10 minutes.',
                    )
                  }
                >
                  Trigger Info
                </DeoneButton>
                <DeoneButton
                  variant="outline"
                  size="sm"
                  onClick={() =>
                    onNotify(
                      'warning',
                      'Evening cutoff approaching',
                      '2 recurring habits left today.',
                    )
                  }
                >
                  Trigger Warning
                </DeoneButton>
                <DeoneButton
                  variant="outline"
                  size="sm"
                  onClick={() =>
                    onNotify(
                      'error',
                      'Could not save note',
                      'Check connection and try again.',
                    )
                  }
                >
                  Trigger Error
                </DeoneButton>
              </div>
            </div>

            <div className="grid gap-3 md:grid-cols-2">
              <ToastCard
                toast={{
                  id: 'static-success',
                  tone: 'success',
                  title: 'Activity completed',
                  description: '18-day streak preserved for Morning Mobility.',
                }}
              />
              <ToastCard
                toast={{
                  id: 'static-warning',
                  tone: 'warning',
                  title: 'Focus session paused',
                  description:
                    'Resume within 5 minutes to keep your continuous block.',
                }}
              />
            </div>
          </GlassCard>

          <div className="grid gap-5 lg:grid-cols-3">
            <EmptyState
              onAction={() =>
                onNotify(
                  'info',
                  'Empty State CTA',
                  'Opens quick-add activity sheet.',
                )
              }
            />
            <LoadingState />
            <ErrorState
              onRetry={() =>
                onNotify(
                  'success',
                  'Snapshot restored',
                  'Daily summary refreshed cleanly.',
                )
              }
            />
          </div>
        </section>
      )}

      {/* ------------------------------------------------------------------ */}
      {/* 7. Analytics, Charts & Profile Components                          */}
      {/* ------------------------------------------------------------------ */}
      {show('analytics') && (
        <section className="space-y-5">
          <div>
            <h2 className="font-heading text-xl font-bold text-[#251B38] dark:text-[#F5F2FC]">
              Analytics, Charts & Profile Components
            </h2>
            <p className="text-xs text-[var(--deone-text-muted)] dark:text-[var(--deone-text-muted)]">
              Tabular numeric clarity across KPI summaries, interactive focus
              bar charts, distribution bars, and profile settings.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <AnalyticsCard
              label="Weekly Consistency"
              value="88.4%"
              delta="+6.2%"
              positive
              context="Compared to previous 7 days"
            />
            <AnalyticsCard
              label="Deep Focus Logged"
              value="13.8 hrs"
              delta="+2.1 hrs"
              positive
              context="Across 19 uninterrupted sessions"
            />
            <AnalyticsCard
              label="Active Habit Streak"
              value="18 days"
              delta="Personal best"
              positive
              context="All core daily habits met"
            />
            <AnalyticsCard
              label="Evening Wind-Down"
              value="64.0%"
              delta="−8.0%"
              positive={false}
              context="Room to improve after 21:00"
            />
          </div>

          <div className="grid gap-5 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <WeeklyFocusChart />
            </div>
            <div className="lg:col-span-3">
              <ActivityDistributionChart />
            </div>
            <div className="lg:col-span-4">
              <ProfileCard />
            </div>
          </div>
        </section>
      )}

      {/* Interactive Modal Instance */}
      <DeoneModal
        open={demoModalOpen}
        onClose={() => setDemoModalOpen(false)}
        title="Create Daily Activity"
        description="Visual modal example demonstrating Liquid Glass elevation, spacing rhythm, and focusable actions."
        footer={
          <>
            <DeoneButton
              variant="ghost"
              onClick={() => setDemoModalOpen(false)}
            >
              Cancel
            </DeoneButton>
            <DeoneButton
              variant="primary"
              onClick={() => {
                setDemoModalOpen(false);
                onNotify(
                  'success',
                  'Activity preview created',
                  'Modal action confirmed.',
                );
              }}
            >
              Save Activity
            </DeoneButton>
          </>
        }
      >
        <div className="space-y-4">
          <DeoneInput
            label="Activity Name"
            defaultValue="Afternoon Strategy Review"
          />
          <DeoneSelect
            label="Category"
            value={cadence}
            onChange={setCadence}
            options={[
              { value: 'daily', label: 'Deep Work' },
              { value: 'weekdays', label: 'Movement & Health' },
              { value: 'custom', label: 'Learning & Reading' },
            ]}
          />
        </div>
      </DeoneModal>
    </div>
  );
}
