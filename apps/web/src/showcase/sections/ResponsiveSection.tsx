import { useState } from 'react';
import {
  Calendar,
  Compass,
  Home,
  Laptop,
  PanelLeftClose,
  PanelLeftOpen,
  Smartphone,
  Tablet,
  Timer,
  User,
} from 'lucide-react';
import { DEONE_TOKENS } from '../referenceCatalog';
import {
  BrandAppIcon,
  CircularProgress,
  DeoneSwitch,
  GlassCard,
  LinearProgress,
  SegmentedControl,
} from '../../components/ui/Primitives';

type ViewportMode = 'mobile' | 'tablet' | 'desktop';

const NAV_ITEMS = [
  { id: 'today', label: 'Today', icon: Home },
  { id: 'focus', label: 'Focus', icon: Timer },
  { id: 'plan', label: 'Plan', icon: Calendar },
  { id: 'insights', label: 'Insights', icon: Compass },
  { id: 'profile', label: 'Profile', icon: User },
];

export function ResponsiveSection() {
  const [viewport, setViewport] = useState<ViewportMode>('mobile');
  const [activeNav, setActiveNav] = useState('today');
  const [desktopSidebarCollapsed, setDesktopSidebarCollapsed] = useState(false);
  const [showTouchOverlay, setShowTouchOverlay] = useState(false);

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-[var(--deone-text-muted)] dark:text-[var(--deone-text-muted)]">
            Responsive Architecture · Mobile-First Adaptive Shell
          </p>
          <h1 className="mt-1 font-heading text-2xl sm:text-3xl font-bold text-[#251B38] dark:text-[#F5F2FC]">
            Responsive Behaviour
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-[#5B4E75] dark:text-[#C5BCD9]">
            Designed to feel like a native smartphone app first, then
            intelligently expand into a tablet navigation rail and collapsible
            desktop workspace.
          </p>
        </div>

        <SegmentedControl<ViewportMode>
          ariaLabel="Preview device breakpoint"
          value={viewport}
          onChange={setViewport}
          options={[
            {
              value: 'mobile',
              label: 'Mobile',
              icon: <Smartphone className="h-3.5 w-3.5" />,
            },
            {
              value: 'tablet',
              label: 'Tablet',
              icon: <Tablet className="h-3.5 w-3.5" />,
            },
            {
              value: 'desktop',
              label: 'Desktop',
              icon: <Laptop className="h-3.5 w-3.5" />,
            },
          ]}
        />
      </div>

      {/* Breakpoint Reference Cards */}
      <div className="grid gap-4 md:grid-cols-3">
        {DEONE_TOKENS.breakpoints.map((bp, idx) => {
          const modes: ViewportMode[] = ['mobile', 'tablet', 'desktop'];
          const isCurrent = viewport === modes[idx];
          return (
            <button
              key={bp.token}
              type="button"
              onClick={() => setViewport(modes[idx]!)}
              className={`deone-glass rounded-2xl p-5 text-left transition-all duration-150 cursor-pointer ${
                isCurrent
                  ? 'border-[#7C3AED] dark:border-[#C4B5FD] bg-white/90 dark:bg-[#271F3D]/85'
                  : 'hover:border-[#7C3AED]/28 dark:hover:border-[#C4B5FD]/28'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs font-semibold text-[#7C3AED] dark:text-[#C4B5FD]">
                  {bp.token}
                </span>
                <span className="text-xs font-medium tabular-nums text-[var(--deone-text-muted)] dark:text-[var(--deone-text-muted)]">
                  {bp.range}
                </span>
              </div>
              <p className="mt-2.5 text-sm font-medium text-[#251B38] dark:text-[#F5F2FC]">
                {bp.layout}
              </p>
            </button>
          );
        })}
      </div>

      {/* Live Interactive Device Shell Demonstration */}
      <GlassCard padding="lg" className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#7C3AED]/10 dark:border-[#C4B5FD]/10 pb-4">
          <div>
            <h2 className="font-heading text-base font-semibold text-[#251B38] dark:text-[#F5F2FC]">
              Interactive Adaptive Shell Preview —{' '}
              <span className="capitalize text-[#7C3AED] dark:text-[#C4B5FD]">
                {viewport}
              </span>
            </h2>
            <p className="text-xs text-[var(--deone-text-muted)] dark:text-[var(--deone-text-muted)]">
              {viewport === 'mobile'
                ? '390px canvas · Thumb-zone bottom bar · Minimum 48px touch targets'
                : viewport === 'tablet'
                  ? '768px canvas · Adaptive 76px navigation rail · 2-column content rhythm'
                  : '1280px canvas · Collapsible sidebar · Spacious multi-column layout'}
            </p>
          </div>
          {viewport === 'mobile' && (
            <div className="w-full sm:w-auto">
              <DeoneSwitch
                checked={showTouchOverlay}
                onChange={setShowTouchOverlay}
                label="Highlight 48px Touch Targets"
              />
            </div>
          )}
        </div>

        <div className="w-full max-w-full overflow-x-auto py-1">
          {/* MOBILE FRAME */}
          {viewport === 'mobile' && (
            <div className="mx-auto w-full max-w-[390px] overflow-hidden rounded-[30px] border-2 border-[#7C3AED]/20 dark:border-[#C4B5FD]/22 bg-[#F8F6FF] dark:bg-[#14101F] shadow-xl flex flex-col">
              {/* Mobile Top App Bar (52px) */}
              <div className="flex h-[52px] items-center justify-between px-3.5 border-b border-[#7C3AED]/10 dark:border-[#C4B5FD]/10 bg-white/80 dark:bg-[#1F1930]/80 backdrop-blur-md">
                <div className="flex items-center gap-2">
                  <BrandAppIcon size={26} />
                  <span className="font-heading text-sm font-bold text-[#251B38] dark:text-[#F5F2FC]">
                    deone
                  </span>
                </div>
                <span className="text-xs font-medium capitalize text-[#5B4E75] dark:text-[#C5BCD9]">
                  {activeNav}
                </span>
              </div>

              {/* Mobile Scroll Body */}
              <div className="space-y-3 p-3.5 flex-1">
                <div className="rounded-2xl border border-[#7C3AED]/12 dark:border-[#C4B5FD]/12 bg-white/80 dark:bg-[#1F1930]/80 p-3.5 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-[11px] font-medium text-[var(--deone-text-muted)] dark:text-[var(--deone-text-muted)]">
                      Tue, Dec 1
                    </p>
                    <p className="mt-0.5 font-heading text-sm font-bold text-[#251B38] dark:text-[#F5F2FC]">
                      Today&apos;s Progress
                    </p>
                    <p className="mt-0.5 text-xs text-[#5B4E75] dark:text-[#C5BCD9]">
                      5 of 7 activities completed
                    </p>
                  </div>
                  <CircularProgress
                    value={72}
                    size={64}
                    strokeWidth={6}
                    idSuffix="mob-frame"
                  />
                </div>

                {[
                  {
                    title: 'Deep Design Block',
                    meta: '09:00 · 45 min',
                    done: true,
                  },
                  {
                    title: 'Hydration Target',
                    meta: '1.8 / 2.5 L',
                    done: false,
                  },
                  {
                    title: 'Evening Mobility',
                    meta: '19:30 · 20 min',
                    done: false,
                  },
                ].map((row) => (
                  <div
                    key={row.title}
                    className={`flex min-h-[56px] items-center justify-between rounded-2xl border bg-white/75 dark:bg-[#1F1930]/75 px-3.5 py-2.5 ${
                      showTouchOverlay
                        ? 'border-dashed border-[#7C3AED] ring-2 ring-[#7C3AED]/20'
                        : 'border-[#7C3AED]/10 dark:border-[#C4B5FD]/10'
                    }`}
                  >
                    <div>
                      <p className="text-sm font-medium text-[#251B38] dark:text-[#F5F2FC]">
                        {row.title}
                      </p>
                      <p className="text-xs text-[var(--deone-text-muted)] dark:text-[var(--deone-text-muted)] tabular-nums">
                        {row.meta}
                      </p>
                    </div>
                    <span
                      className={`text-xs font-semibold ${
                        row.done
                          ? 'text-[#047857] dark:text-[#34D399]'
                          : 'text-[#7C3AED] dark:text-[#C4B5FD]'
                      }`}
                    >
                      {row.done ? 'Done' : 'Open'}
                    </span>
                  </div>
                ))}
              </div>

              {/* Mobile Fixed Bottom Nav (Thumb Zone) */}
              <div className="grid grid-cols-5 border-t border-[#7C3AED]/10 dark:border-[#C4B5FD]/12 bg-white/88 dark:bg-[#1C162D]/90 backdrop-blur-md px-1.5 py-1.5">
                {NAV_ITEMS.map((item) => {
                  const Icon = item.icon;
                  const active = activeNav === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveNav(item.id)}
                      className={`flex min-h-[50px] flex-col items-center justify-center gap-0.5 rounded-xl transition-colors cursor-pointer ${
                        showTouchOverlay
                          ? 'outline outline-1 outline-dashed outline-[#7C3AED]'
                          : ''
                      } ${
                        active
                          ? 'bg-[#7C3AED]/12 text-[#7C3AED] dark:bg-[#7C3AED]/20 dark:text-[#EDE9FE]'
                          : 'text-[var(--deone-text-muted)] dark:text-[var(--deone-text-muted)]'
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                      <span className="text-[10px] font-medium">
                        {item.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* TABLET FRAME */}
          {viewport === 'tablet' && (
            <div className="mx-auto flex w-[680px] sm:w-full max-w-[740px] min-h-[410px] overflow-hidden rounded-3xl border-2 border-[#7C3AED]/20 dark:border-[#C4B5FD]/22 bg-[#F8F6FF] dark:bg-[#14101F] shadow-xl">
              {/* Tablet Navigation Rail */}
              <aside className="flex w-[76px] shrink-0 flex-col items-center justify-between border-r border-[#7C3AED]/10 dark:border-[#C4B5FD]/12 bg-white/80 dark:bg-[#1C162D]/85 py-4">
                <BrandAppIcon size={34} />
                <nav className="flex flex-col gap-2">
                  {NAV_ITEMS.map((item) => {
                    const Icon = item.icon;
                    const active = activeNav === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setActiveNav(item.id)}
                        className={`flex h-12 w-12 flex-col items-center justify-center gap-0.5 rounded-2xl transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#7C3AED] text-white dark:bg-[#7C3AED]'
                            : 'text-[var(--deone-text-muted)] hover:bg-[#7C3AED]/10 dark:text-[var(--deone-text-muted)]'
                        }`}
                      >
                        <Icon className="h-4 w-4" />
                        <span className="text-[9px] font-medium">
                          {item.label}
                        </span>
                      </button>
                    );
                  })}
                </nav>
                <div className="deone-brand-gradient flex h-8 w-8 items-center justify-center rounded-full text-[11px] font-bold text-white">
                  ML
                </div>
              </aside>

              {/* Tablet 2-Column Workspace */}
              <div className="flex-1 p-5 space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs text-[var(--deone-text-muted)] dark:text-[var(--deone-text-muted)]">
                      Tablet Adaptive Rail
                    </p>
                    <h3 className="font-heading text-lg font-bold capitalize text-[#251B38] dark:text-[#F5F2FC]">
                      {activeNav} Overview
                    </h3>
                  </div>
                  <span className="text-xs font-semibold tabular-nums text-[#7C3AED] dark:text-[#C4B5FD]">
                    72% Today
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="rounded-2xl border border-[#7C3AED]/12 dark:border-[#C4B5FD]/12 bg-white/80 dark:bg-[#1F1930]/80 p-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-[#251B38] dark:text-[#F5F2FC]">
                        Daily Ring
                      </span>
                      <span className="text-xs text-[var(--deone-text-muted)] dark:text-[var(--deone-text-muted)] tabular-nums">
                        5/7
                      </span>
                    </div>
                    <div className="flex justify-center py-2">
                      <CircularProgress
                        value={72}
                        size={96}
                        strokeWidth={8}
                        idSuffix="tab-frame"
                      />
                    </div>
                  </div>
                  <div className="rounded-2xl border border-[#7C3AED]/12 dark:border-[#C4B5FD]/12 bg-white/80 dark:bg-[#1F1930]/80 p-4 flex flex-col justify-between">
                    <div>
                      <span className="text-xs font-semibold text-[#251B38] dark:text-[#F5F2FC]">
                        Active Focus Block
                      </span>
                      <p className="mt-2 font-heading text-3xl font-bold tabular-nums text-[#251B38] dark:text-[#F5F2FC]">
                        24:38
                      </p>
                      <p className="mt-1 text-xs text-[var(--deone-text-muted)] dark:text-[var(--deone-text-muted)]">
                        Design System Tokens
                      </p>
                    </div>
                    <LinearProgress value={68} size="sm" />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* DESKTOP FRAME */}
          {viewport === 'desktop' && (
            <div className="mx-auto flex w-[840px] lg:w-full min-h-[410px] overflow-hidden rounded-3xl border-2 border-[#7C3AED]/20 dark:border-[#C4B5FD]/22 bg-[#F8F6FF] dark:bg-[#14101F] shadow-xl">
              {/* Desktop Collapsible Sidebar */}
              <aside
                className={`flex shrink-0 flex-col justify-between border-r border-[#7C3AED]/10 dark:border-[#C4B5FD]/12 bg-white/80 dark:bg-[#1C162D]/85 p-3.5 transition-[width] duration-200 ${
                  desktopSidebarCollapsed
                    ? 'w-[76px] items-center'
                    : 'w-[220px]'
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <BrandAppIcon size={32} />
                      {!desktopSidebarCollapsed && (
                        <span className="font-heading text-base font-bold text-[#251B38] dark:text-[#F5F2FC]">
                          deone
                        </span>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => setDesktopSidebarCollapsed((c) => !c)}
                      aria-label={
                        desktopSidebarCollapsed
                          ? 'Expand sidebar'
                          : 'Collapse sidebar'
                      }
                      className="flex h-8 w-8 items-center justify-center rounded-lg text-[var(--deone-text-muted)] hover:bg-[#7C3AED]/10 dark:text-[var(--deone-text-muted)] cursor-pointer"
                    >
                      {desktopSidebarCollapsed ? (
                        <PanelLeftOpen className="h-4 w-4" />
                      ) : (
                        <PanelLeftClose className="h-4 w-4" />
                      )}
                    </button>
                  </div>

                  <nav className="space-y-1">
                    {NAV_ITEMS.map((item) => {
                      const Icon = item.icon;
                      const active = activeNav === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setActiveNav(item.id)}
                          className={`flex min-h-[42px] w-full items-center gap-3 rounded-xl px-3 text-sm font-medium transition-colors cursor-pointer ${
                            desktopSidebarCollapsed ? 'justify-center px-0' : ''
                          } ${
                            active
                              ? 'bg-[#7C3AED]/12 text-[#5B21B6] dark:bg-[#7C3AED]/22 dark:text-[#EDE9FE]'
                              : 'text-[#5B4E75] hover:bg-[#7C3AED]/7 dark:text-[#C5BCD9]'
                          }`}
                        >
                          <Icon className="h-4 w-4 shrink-0" />
                          {!desktopSidebarCollapsed && (
                            <span>{item.label}</span>
                          )}
                        </button>
                      );
                    })}
                  </nav>
                </div>

                {!desktopSidebarCollapsed && (
                  <p className="px-2 text-[11px] text-[var(--deone-text-muted)] dark:text-[var(--deone-text-muted)]">
                    Click top icon to test collapsible sidebar state.
                  </p>
                )}
              </aside>

              {/* Desktop Multi-Column Content */}
              <div className="flex-1 p-6 space-y-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs text-[var(--deone-text-muted)] dark:text-[var(--deone-text-muted)]">
                      Desktop Workspace · Spacious 3-Column Rhythm
                    </p>
                    <h3 className="font-heading text-xl font-bold capitalize text-[#251B38] dark:text-[#F5F2FC]">
                      {activeNav} — Day One
                    </h3>
                  </div>
                  <span className="text-xs font-medium text-[#5B4E75] dark:text-[#C5BCD9] tabular-nums">
                    Tue, Dec 1 · 18d streak
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div className="rounded-2xl border border-[#7C3AED]/12 dark:border-[#C4B5FD]/12 bg-white/80 dark:bg-[#1F1930]/80 p-4 flex flex-col items-center justify-center gap-2">
                    <CircularProgress
                      value={78}
                      size={96}
                      strokeWidth={8}
                      idSuffix="desk-frame"
                    />
                    <span className="text-xs text-[#5B4E75] dark:text-[#C5BCD9]">
                      Daily Completion
                    </span>
                  </div>
                  <div className="rounded-2xl border border-[#7C3AED]/12 dark:border-[#C4B5FD]/12 bg-white/80 dark:bg-[#1F1930]/80 p-4 flex flex-col justify-between">
                    <span className="text-xs font-semibold text-[#251B38] dark:text-[#F5F2FC]">
                      Focus Timer
                    </span>
                    <span className="font-heading text-3xl font-bold tabular-nums text-[#251B38] dark:text-[#F5F2FC]">
                      25:00
                    </span>
                    <LinearProgress value={45} size="sm" />
                  </div>
                  <div className="rounded-2xl border border-[#7C3AED]/12 dark:border-[#C4B5FD]/12 bg-white/80 dark:bg-[#1F1930]/80 p-4 flex flex-col justify-between">
                    <span className="text-xs font-semibold text-[#251B38] dark:text-[#F5F2FC]">
                      Hydration Goal
                    </span>
                    <span className="font-heading text-2xl font-bold tabular-nums text-[#251B38] dark:text-[#F5F2FC]">
                      2.0 / 2.5 L
                    </span>
                    <LinearProgress value={80} tone="success" size="sm" />
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </GlassCard>
    </div>
  );
}
