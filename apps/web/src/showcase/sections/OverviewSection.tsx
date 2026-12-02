import {
  ArrowRight,
  Check,
  Layers,
  Moon,
  Sparkles,
  Sun,
  Monitor,
  Smartphone,
} from 'lucide-react';
import { useTheme } from '../../theme/context';
import type { ThemePreference } from '../../theme/theme-store';
import { BRAND_ASSETS } from '../referenceCatalog';
import {
  BrandAppIcon,
  CircularProgress,
  DeoneButton,
  GlassCard,
  LinearProgress,
  SegmentedControl,
} from '../../components/ui/Primitives';

interface OverviewSectionProps {
  onNavigate: (tab: string) => void;
}

export function OverviewSection({ onNavigate }: OverviewSectionProps) {
  const { preference, resolvedTheme, setPreference } = useTheme();

  return (
    <div className="space-y-6 sm:space-y-9">
      {/* Hero Brand Summary */}
      <GlassCard
        variant="elevated"
        padding="lg"
        className="relative overflow-hidden"
      >
        <div className="grid gap-5 sm:gap-7 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-[#5B4E75] dark:text-[#C5BCD9]">
              <h1>deone design system ? Phase 02B</h1>
              <span aria-hidden="true">·</span>
              <span>Design System</span>
            </div>

            <p className="max-w-xl text-sm sm:text-base leading-relaxed text-[#251B38] dark:text-[#F5F2FC]">
              Reusable visual foundations, interactive components, and adaptive
              responsive layouts for{' '}
              <strong className="font-semibold">deone</strong>.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <DeoneButton
                variant="primary"
                size="lg"
                rightIcon={<ArrowRight className="h-4 w-4" />}
                onClick={() => onNavigate('components')}
              >
                Explore Component Library
              </DeoneButton>
              <DeoneButton
                variant="outline"
                size="lg"
                onClick={() => onNavigate('home-preview')}
              >
                View Sample Home
              </DeoneButton>
            </div>
          </div>

          {/* Original Unmodified Brand Lockup Card */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-[#7C3AED]/14 dark:border-[#C4B5FD]/16 bg-[#F8F6FF]/85 dark:bg-[#1A1528]/85 p-6 sm:p-8 shadow-sm">
              <div className="flex flex-col items-center justify-center gap-5 text-center">
                <div className="h-24 w-24 overflow-hidden rounded-[26px] border border-[#7C3AED]/12 bg-white shadow-[0_18px_36px_-14px_rgba(124,58,237,0.28)]">
                  <img
                    src={BRAND_ASSETS.appIcon}
                    alt="deone original app icon"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover scale-[1.34]"
                  />
                </div>
                <img
                  src={BRAND_ASSETS.wordmark}
                  alt="deone original wordmark"
                  referrerPolicy="no-referrer"
                  className="deone-wordmark h-10 w-auto object-contain select-none"
                />
                <p className="text-xs font-medium text-[#5B4E75] dark:text-[#C5BCD9]">
                  Original brand assets · Always lowercase{' '}
                  <span className="font-semibold text-[#251B38] dark:text-[#F5F2FC]">
                    deone
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </GlassCard>

      {/* Brand Identity & Liquid Glass Principles */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#251B38] dark:text-[#F5F2FC]">
              Brand Identity & Visual Principles
            </h2>
            <p className="mt-1 text-sm text-[#5B4E75] dark:text-[#C5BCD9]">
              Restrained Liquid Glass craft that prioritizes legibility, calm
              motivation, and mobile-first touch comfort.
            </p>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              icon: <Layers className="h-5 w-5" />,
              title: 'Measured Liquid Glass',
              body: '72–90% translucent surfaces paired with 10–28px backdrop blur and crisp hairline borders — never muddy or over-layered.',
            },
            {
              icon: <Sparkles className="h-5 w-5" />,
              title: 'Day One Clarity',
              body: 'Generous whitespace, calm violet-lavender-pink hierarchy, and clean unboxed metadata eliminate daily planning friction.',
            },
            {
              icon: <Smartphone className="h-5 w-5" />,
              title: 'Native Mobile Ergonomics',
              body: '48px touch floors, thumb-zone bottom navigation, and intelligent scaling across tablet rails and desktop sidebars.',
            },
            {
              icon: <Check className="h-5 w-5" />,
              title: 'Accessible Contrast First',
              body: 'Contrast targets verified with automated checks across both light (#F8F6FF) and dark (#14101F) canvases with tabular figures and reduced-motion support.',
            },
          ].map((item) => (
            <GlassCard
              key={item.title}
              padding="md"
              className="flex flex-col gap-3"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#7C3AED]/10 text-[#7C3AED] dark:bg-[#C4B5FD]/14 dark:text-[#C4B5FD]">
                {item.icon}
              </div>
              <h3 className="font-heading text-[15px] font-semibold text-[#251B38] dark:text-[#F5F2FC]">
                {item.title}
              </h3>
              <p className="text-xs leading-relaxed text-[#5B4E75] dark:text-[#C5BCD9]">
                {item.body}
              </p>
            </GlassCard>
          ))}
        </div>
      </section>

      {/* Logo Usage Preview (Unmodified Assets) */}
      <section className="space-y-4">
        <div>
          <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#251B38] dark:text-[#F5F2FC]">
            Original Brand Assets
          </h2>
          <p className="mt-1 text-sm text-[#5B4E75] dark:text-[#C5BCD9]">
            The uploaded deone wordmark and monogram app icon are preserved
            intact without changing the source files; dark mode uses the
            approved grayscale filter.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <GlassCard
            padding="lg"
            className="flex flex-col justify-between gap-6"
          >
            <div className="flex items-center justify-between text-xs font-medium text-[#5B4E75] dark:text-[#C5BCD9]">
              <span>Primary Wordmark</span>
              <span>Always lowercase · deone</span>
            </div>
            <div className="flex min-h-[120px] items-center justify-center rounded-2xl bg-[#F8F6FF] dark:bg-[#191427] border border-[#7C3AED]/10 dark:border-[#C4B5FD]/10 p-6">
              <img
                src={BRAND_ASSETS.wordmark}
                alt="deone primary wordmark"
                referrerPolicy="no-referrer"
                className="deone-wordmark h-12 w-auto object-contain select-none"
              />
            </div>
            <p className="text-xs text-[var(--deone-text-muted)] dark:text-[var(--deone-text-muted)]">
              Use on clean light lavender surfaces (#F8F6FF) with the approved
              white wordmark treatment in dark themes.
            </p>
          </GlassCard>

          <GlassCard
            padding="lg"
            className="flex flex-col justify-between gap-6"
          >
            <div className="flex items-center justify-between text-xs font-medium text-[#5B4E75] dark:text-[#C5BCD9]">
              <span>App Icon Monogram</span>
              <span>iOS · Android · Web Favicon</span>
            </div>
            <div className="flex min-h-[120px] items-center justify-center gap-6 rounded-2xl bg-[#F4F0FE] dark:bg-[#191427] border border-[#7C3AED]/10 dark:border-[#C4B5FD]/10 p-6">
              <BrandAppIcon size={72} />
              <BrandAppIcon size={52} />
              <BrandAppIcon size={36} />
            </div>
            <p className="text-xs text-[var(--deone-text-muted)] dark:text-[var(--deone-text-muted)]">
              The glossy “d1” ring monogram anchors mobile home screens,
              navigation headers, and loading surfaces across all sizes.
            </p>
          </GlassCard>
        </div>
      </section>

      {/* Dual Theme Architecture & Live Comparison */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#251B38] dark:text-[#F5F2FC]">
              Intentional Light & Dark Themes
            </h2>
            <p className="mt-1 text-sm text-[#5B4E75] dark:text-[#C5BCD9]">
              Both modes are individually tuned — never crudely inverted.
              Currently viewing{' '}
              <span className="font-semibold text-[#251B38] dark:text-[#F5F2FC]">
                {resolvedTheme}
              </span>{' '}
              mode ({preference} preference).
            </p>
          </div>
          <SegmentedControl<ThemePreference>
            ariaLabel="Theme mode selector"
            value={preference}
            onChange={setPreference}
            options={[
              {
                value: 'light',
                label: 'Light',
                icon: <Sun className="h-3.5 w-3.5" />,
              },
              {
                value: 'dark',
                label: 'Dark',
                icon: <Moon className="h-3.5 w-3.5" />,
              },
              {
                value: 'system',
                label: 'System',
                icon: <Monitor className="h-3.5 w-3.5" />,
              },
            ]}
          />
        </div>

        <div className="grid gap-5 lg:grid-cols-2">
          {/* Light Mode Specimen */}
          <div
            className="rounded-3xl border border-[#7C3AED]/15 p-6 text-[#251B38] shadow-sm"
            style={{
              backgroundColor: '#F8F6FF',
              backgroundImage:
                'radial-gradient(65% 55% at 15% 0%, rgba(196,181,253,0.30) 0%, transparent 70%), radial-gradient(50% 45% at 95% 5%, rgba(245,184,228,0.28) 0%, transparent 65%)',
            }}
          >
            <div className="flex items-center justify-between gap-2 pb-4 border-b border-[#7C3AED]/10">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#5B4E75]">
                <Sun className="h-4 w-4 text-[#7C3AED]" />
                <span>Light Theme · #F8F6FF Canvas</span>
              </div>
              <span className="text-xs font-medium text-[var(--deone-text-muted)] tabular-nums">
                14.5:1 Ink Contrast
              </span>
            </div>

            <div className="mt-4 rounded-2xl border border-[#7C3AED]/12 bg-white/80 p-4 sm:p-5 backdrop-blur-md shadow-[0_8px_22px_-12px_rgba(76,40,140,0.10)]">
              <div className="flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-xs font-medium text-[var(--deone-text-muted)]">
                    Tuesday, Dec 1
                  </p>
                  <h3 className="mt-0.5 font-heading text-base sm:text-lg font-bold text-[#251B38]">
                    Today&apos;s Progress
                  </h3>
                  <p className="mt-0.5 text-xs text-[#5B4E75]">
                    5 of 7 activities completed
                  </p>
                </div>
                <CircularProgress
                  value={72}
                  size={74}
                  strokeWidth={7}
                  idSuffix="light-preview"
                />
              </div>
              <div className="mt-3.5">
                <LinearProgress
                  value={72}
                  label="Focus Goal"
                  valueLabel="90 / 125 min"
                  size="sm"
                />
              </div>
            </div>
          </div>

          {/* Dark Mode Specimen */}
          <div
            className="rounded-3xl border border-[#C4B5FD]/18 p-6 text-[#F5F2FC] shadow-lg"
            style={{
              backgroundColor: '#14101F',
              backgroundImage:
                'radial-gradient(60% 50% at 15% 0%, rgba(124,58,237,0.24) 0%, transparent 70%), radial-gradient(48% 42% at 95% 5%, rgba(245,184,228,0.12) 0%, transparent 65%)',
            }}
          >
            <div className="flex items-center justify-between gap-2 pb-4 border-b border-[#C4B5FD]/12">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#C5BCD9]">
                <Moon className="h-4 w-4 text-[#C4B5FD]" />
                <span>Dark Theme · #14101F Canvas</span>
              </div>
              <span className="text-xs font-medium text-[#988EB2] tabular-nums">
                16.4:1 Ink Contrast
              </span>
            </div>

            <div className="mt-4 rounded-2xl border border-[#C4B5FD]/15 bg-[#1F1930]/80 p-4 sm:p-5 backdrop-blur-md shadow-[0_10px_26px_-12px_rgba(5,3,12,0.5)]">
              <div className="flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-xs font-medium text-[#988EB2]">
                    Tuesday, Dec 1
                  </p>
                  <h3 className="mt-0.5 font-heading text-base sm:text-lg font-bold text-[#F5F2FC]">
                    Today&apos;s Progress
                  </h3>
                  <p className="mt-0.5 text-xs text-[#C5BCD9]">
                    6 of 7 activities completed
                  </p>
                </div>
                <div className="relative inline-flex h-[78px] w-[78px] shrink-0 items-center justify-center">
                  <svg width={78} height={78} className="-rotate-90">
                    <defs>
                      <linearGradient
                        id="dark-spec-ring"
                        x1="0%"
                        y1="0%"
                        x2="100%"
                        y2="100%"
                      >
                        <stop offset="0%" stopColor="#8B5CF6" />
                        <stop offset="55%" stopColor="#C4B5FD" />
                        <stop offset="100%" stopColor="#F5B8E4" />
                      </linearGradient>
                    </defs>
                    <circle
                      cx={39}
                      cy={39}
                      r={32}
                      fill="none"
                      stroke="rgba(196,181,253,0.16)"
                      strokeWidth={7}
                    />
                    <circle
                      cx={39}
                      cy={39}
                      r={32}
                      fill="none"
                      stroke="url(#dark-spec-ring)"
                      strokeWidth={7}
                      strokeLinecap="round"
                      strokeDasharray={2 * Math.PI * 32}
                      strokeDashoffset={2 * Math.PI * 32 * (1 - 0.86)}
                    />
                  </svg>
                  <span className="absolute font-heading text-base font-bold tabular-nums text-[#F5F2FC]">
                    86%
                  </span>
                </div>
              </div>
              <div className="mt-4">
                <div className="mb-1.5 flex items-baseline justify-between text-xs">
                  <span className="font-medium text-[#C5BCD9]">Focus Goal</span>
                  <span className="font-semibold tabular-nums text-[#F5F2FC]">
                    108 / 125 min
                  </span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#C4B5FD]/14">
                  <div className="deone-brand-gradient h-full w-[86%] rounded-full" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
