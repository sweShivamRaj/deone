import type React from 'react';
import { useCallback, useState } from 'react';
import {
  Code2,
  Component,
  Home,
  LayoutGrid,
  Monitor,
  Moon,
  Palette,
  PanelLeftClose,
  PanelLeftOpen,
  Smartphone,
  Sun,
} from 'lucide-react';
import { ThemeProvider } from '../theme/ThemeProvider';
import { useTheme } from '../theme/context';
import type { ThemePreference } from '../theme/theme-store';
import {
  BrandAppIcon,
  BrandWordmark,
  type ToastMessage,
  type ToastTone,
  ToastViewport,
} from '../components/ui/Primitives';
import {
  DeepFocusModal,
  FullscreenTimerModal,
} from '../components/ui/TimerOverlays';
import { OverviewSection } from './sections/OverviewSection';
import { FoundationsSection } from './sections/FoundationsSection';
import { ComponentsSection } from './sections/ComponentsSection';
import { ResponsiveSection } from './sections/ResponsiveSection';
import { HomePreviewSection } from './sections/HomePreviewSection';
import { TokensExportSection } from './sections/TokensExportSection';

type SectionId =
  | 'overview'
  | 'foundations'
  | 'components'
  | 'responsive'
  | 'home-preview'
  | 'tokens';

const SECTIONS: {
  id: SectionId;
  label: string;
  shortLabel: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  {
    id: 'overview',
    label: 'Brand & Overview',
    shortLabel: 'Brand',
    icon: LayoutGrid,
  },
  {
    id: 'foundations',
    label: 'Foundations',
    shortLabel: 'Style',
    icon: Palette,
  },
  {
    id: 'components',
    label: 'Components',
    shortLabel: 'UI Kit',
    icon: Component,
  },
  {
    id: 'responsive',
    label: 'Responsive',
    shortLabel: 'Layout',
    icon: Smartphone,
  },
  { id: 'home-preview', label: 'Sample Home', shortLabel: 'Home', icon: Home },
  { id: 'tokens', label: 'Tokens & Export', shortLabel: 'Tokens', icon: Code2 },
];

function DeoneDesignSystemShell() {
  const { preference, setPreference } = useTheme();
  const [activeSection, setActiveSection] = useState<SectionId>('overview');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [fullscreenTimerOpen, setFullscreenTimerOpen] = useState(false);
  const [deepFocusOpen, setDeepFocusOpen] = useState(false);

  const notify = useCallback(
    (tone: ToastTone, title: string, description?: string) => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      setToasts((prev) => [
        ...prev.slice(-2),
        { id, tone, title, description },
      ]);
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 3600);
    },
    [],
  );

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const cycleTheme = () => {
    const order: ThemePreference[] = ['light', 'dark', 'system'];
    const next = order[(order.indexOf(preference) + 1) % order.length];
    setPreference(next!);
    notify(
      'info',
      `Theme set to ${next}`,
      'Supports Light, Dark, and System preference.',
    );
  };

  const handleNavigate = (id: string) => {
    setActiveSection(id as SectionId);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const themeIcon =
    preference === 'light' ? (
      <Sun className="h-4 w-4" />
    ) : preference === 'dark' ? (
      <Moon className="h-4 w-4" />
    ) : (
      <Monitor className="h-4 w-4" />
    );

  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      {/* TABLET ADAPTIVE RAIL (md to xl) & DESKTOP COLLAPSIBLE SIDEBAR (xl+) */}
      {/* ================================================================== */}
      <aside
        aria-label="Design system navigation"
        className={`hidden md:flex md:sticky md:top-0 md:h-screen shrink-0 flex-col justify-between border-r border-[#7C3AED]/10 dark:border-[#C4B5FD]/12 bg-white/75 dark:bg-[#191427]/80 backdrop-blur-xl transition-[width] duration-200 z-30 ${
          sidebarCollapsed ? 'md:w-20' : 'md:w-20 xl:w-64'
        }`}
      >
        <div className="flex flex-col gap-6 p-3.5 xl:p-4">
          {/* Brand Row */}
          <div className="flex items-center justify-center xl:justify-between gap-2">
            <button
              type="button"
              onClick={() => handleNavigate('overview')}
              className="flex items-center gap-2.5 cursor-pointer rounded-xl focus-visible:outline-none"
              aria-label="deone home"
            >
              <BrandAppIcon size={36} />
              {!sidebarCollapsed && (
                <span className="hidden xl:inline-flex">
                  <BrandWordmark height={20} />
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setSidebarCollapsed((c) => !c)}
              aria-label={
                sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'
              }
              className="hidden xl:flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-[var(--deone-text-muted)] hover:bg-[#7C3AED]/10 hover:text-[#251B38] dark:text-[var(--deone-text-muted)] dark:hover:text-[#F5F2FC] transition-colors cursor-pointer"
            >
              {sidebarCollapsed ? (
                <PanelLeftOpen className="h-4 w-4" />
              ) : (
                <PanelLeftClose className="h-4 w-4" />
              )}
            </button>
          </div>

          {/* Primary Nav */}
          <nav className="flex flex-col gap-1.5">
            {SECTIONS.map((sec) => {
              const Icon = sec.icon;
              const active = activeSection === sec.id;
              return (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => handleNavigate(sec.id)}
                  title={sec.label}
                  aria-label={sec.label}
                  aria-current={active ? 'page' : undefined}
                  className={`flex min-h-[46px] items-center rounded-xl px-3 text-sm font-medium whitespace-nowrap transition-all duration-150 cursor-pointer ${
                    sidebarCollapsed
                      ? 'justify-center px-0'
                      : 'justify-center xl:justify-start xl:gap-3'
                  } ${
                    active
                      ? 'bg-[#7C3AED] text-white shadow-[0_8px_20px_-8px_rgba(124,58,237,0.55)] dark:bg-[#7C3AED]'
                      : 'text-[#5B4E75] hover:bg-[#7C3AED]/8 hover:text-[#251B38] dark:text-[#C5BCD9] dark:hover:bg-[#C4B5FD]/10 dark:hover:text-[#F5F2FC]'
                  }`}
                >
                  <Icon className="h-[18px] w-[18px] shrink-0" />
                  {!sidebarCollapsed && (
                    <span className="hidden xl:inline truncate">
                      {sec.label}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Theme Switcher Footer */}
        <div className="p-3.5 xl:p-4 border-t border-[#7C3AED]/10 dark:border-[#C4B5FD]/10">
          {!sidebarCollapsed ? (
            <div className="hidden xl:flex items-center justify-between gap-1 rounded-xl bg-[#EFEAFA]/90 dark:bg-[#14101F]/85 p-1 border border-[#7C3AED]/10 dark:border-[#C4B5FD]/12">
              {(['light', 'dark', 'system'] as ThemePreference[]).map(
                (mode) => {
                  const active = preference === mode;
                  const Icon =
                    mode === 'light' ? Sun : mode === 'dark' ? Moon : Monitor;
                  return (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => setPreference(mode)}
                      aria-pressed={active}
                      className={`flex min-h-[36px] flex-1 items-center justify-center gap-1.5 rounded-lg text-xs font-medium capitalize transition-colors cursor-pointer ${
                        active
                          ? 'bg-white dark:bg-[#2C2445] text-[#251B38] dark:text-[#F5F2FC] shadow-sm'
                          : 'text-[#5B4E75] dark:text-[var(--deone-text-muted)] hover:text-[#251B38] dark:hover:text-[#F5F2FC]'
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5" />
                      <span>{mode}</span>
                    </button>
                  );
                },
              )}
            </div>
          ) : null}

          <button
            type="button"
            onClick={cycleTheme}
            aria-label={`Switch theme (current: ${preference})`}
            title={`Theme: ${preference}`}
            className={`${
              sidebarCollapsed ? 'flex' : 'flex xl:hidden'
            } mx-auto h-11 w-11 items-center justify-center rounded-xl border border-[#7C3AED]/14 dark:border-[#C4B5FD]/16 bg-white/75 dark:bg-[#221B36] text-[#251B38] dark:text-[#F5F2FC] hover:border-[#7C3AED]/35 cursor-pointer`}
          >
            {themeIcon}
          </button>
        </div>
      </aside>

      {/* ================================================================== */}
      {/* MOBILE COMPACT TOP BAR (md:hidden, 52px height)                    */}
      {/* ================================================================== */}
      <header className="sticky top-0 z-30 flex h-[54px] items-center justify-between gap-3 border-b border-[#7C3AED]/10 dark:border-[#C4B5FD]/12 bg-[#F8F6FF]/85 dark:bg-[#14101F]/85 backdrop-blur-xl px-3.5 sm:px-4 md:hidden">
        <button
          type="button"
          onClick={() => handleNavigate('overview')}
          className="flex min-h-[48px] items-center gap-2 cursor-pointer shrink-0"
          aria-label="deone home"
        >
          <BrandAppIcon size={28} />
          <BrandWordmark height={18} />
        </button>

        <span className="text-xs font-medium text-[#5B4E75] dark:text-[#C5BCD9] truncate">
          {SECTIONS.find((s) => s.id === activeSection)?.label}
        </span>

        <button
          type="button"
          onClick={cycleTheme}
          aria-label={`Theme: ${preference}. Tap to switch`}
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#7C3AED]/14 dark:border-[#C4B5FD]/16 bg-white/75 dark:bg-[#1F1930]/80 text-[#251B38] dark:text-[#F5F2FC] cursor-pointer"
        >
          {themeIcon}
        </button>
      </header>

      {/* ================================================================== */}
      {/* MAIN CONTENT VIEWPORT                                              */}
      {/* ================================================================== */}
      <main
        id="main-content"
        tabIndex={-1}
        className="flex-1 min-w-0 deone-main-bottom-clearance"
      >
        <div className="mx-auto w-full max-w-6xl px-3.5 py-4 sm:px-6 sm:py-7 lg:px-10 lg:py-9">
          {activeSection === 'overview' && (
            <OverviewSection onNavigate={handleNavigate} />
          )}
          {activeSection === 'foundations' && (
            <FoundationsSection onNotify={notify} />
          )}
          {activeSection === 'components' && (
            <ComponentsSection
              onNotify={notify}
              onOpenFullscreenTimer={() => setFullscreenTimerOpen(true)}
              onOpenDeepFocus={() => setDeepFocusOpen(true)}
            />
          )}
          {activeSection === 'responsive' && <ResponsiveSection />}
          {activeSection === 'home-preview' && (
            <HomePreviewSection
              onNotify={notify}
              onOpenFullscreenTimer={() => setFullscreenTimerOpen(true)}
              onOpenDeepFocus={() => setDeepFocusOpen(true)}
            />
          )}
          {activeSection === 'tokens' && (
            <TokensExportSection onNotify={notify} />
          )}

          {/* Quiet Footer */}
          <footer className="mt-10 sm:mt-14 flex flex-wrap items-center justify-between gap-2 border-t border-[#7C3AED]/10 dark:border-[#C4B5FD]/10 pt-5 text-xs text-[var(--deone-text-muted)] dark:text-[var(--deone-text-muted)]">
            <span>deone · Phase 02B Visual Design System</span>
            <span>Light · Dark · System</span>
          </footer>
        </div>
      </main>

      {/* ================================================================== */}
      {/* MOBILE FIXED BOTTOM NAVIGATION (Thumb Zone, 48px+ targets)         */}
      {/* ================================================================== */}
      <nav
        aria-label="Mobile bottom navigation"
        className="deone-safe-bottom fixed bottom-0 left-0 right-0 z-30 grid grid-cols-6 border-t border-[#7C3AED]/12 dark:border-[#C4B5FD]/14 bg-[#F8F6FF]/92 dark:bg-[#14101F]/92 backdrop-blur-xl px-1 pt-1 md:hidden"
      >
        {SECTIONS.map((sec) => {
          const Icon = sec.icon;
          const active = activeSection === sec.id;
          return (
            <button
              key={sec.id}
              type="button"
              onClick={() => handleNavigate(sec.id)}
              aria-current={active ? 'page' : undefined}
              className={`flex min-h-[52px] min-w-0 flex-col items-center justify-center gap-0.5 rounded-xl px-0.5 transition-colors cursor-pointer ${
                active
                  ? 'bg-[#7C3AED]/12 text-[#7C3AED] dark:bg-[#7C3AED]/22 dark:text-[#EDE9FE]'
                  : 'text-[var(--deone-text-muted)] dark:text-[var(--deone-text-muted)]'
              }`}
            >
              <Icon className="h-[18px] w-[18px] shrink-0" />
              <span className="text-[10px] font-medium truncate max-w-full">
                {sec.shortLabel}
              </span>
            </button>
          );
        })}
      </nav>

      {/* Global Overlays */}
      <ToastViewport toasts={toasts} onDismiss={dismissToast} />
      <FullscreenTimerModal
        open={fullscreenTimerOpen}
        onClose={() => setFullscreenTimerOpen(false)}
        onSwitchMode={() => {
          setFullscreenTimerOpen(false);
          setDeepFocusOpen(true);
        }}
      />
      <DeepFocusModal
        open={deepFocusOpen}
        onClose={() => setDeepFocusOpen(false)}
        onSwitchMode={() => {
          setDeepFocusOpen(false);
          setFullscreenTimerOpen(true);
        }}
      />
    </div>
  );
}

export default function Showcase() {
  return (
    <ThemeProvider>
      <DeoneDesignSystemShell />
    </ThemeProvider>
  );
}
