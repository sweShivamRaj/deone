import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { type ColorToken, DEONE_TOKENS } from '../referenceCatalog';
import {
  GlassCard,
  SegmentedControl,
  type ToastTone,
} from '../../components/ui/Primitives';

interface FoundationsSectionProps {
  onNotify: (tone: ToastTone, title: string, description?: string) => void;
}

export function FoundationsSection({ onNotify }: FoundationsSectionProps) {
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const [glassLevel, setGlassLevel] = useState<
    'subtle' | 'surface' | 'elevated'
  >('surface');

  const handleCopy = async (hex: string, name: string) => {
    try {
      await navigator.clipboard.writeText(hex);
    } catch {
      onNotify(
        'error',
        'Copy unavailable',
        'Select and copy the value manually.',
      );
      return;
    }
    setCopiedHex(hex);
    onNotify(
      'success',
      `Copied ${hex}`,
      `${name} colour token copied to clipboard.`,
    );
    setTimeout(() => setCopiedHex(null), 1600);
  };

  const renderColorRow = (
    title: string,
    subtitle: string,
    list: ColorToken[],
  ) => (
    <div className="space-y-3">
      <div>
        <h2 className="font-heading text-base font-semibold text-[#251B38] dark:text-[#F5F2FC]">
          {title}
        </h2>
        <p className="text-xs text-[var(--deone-text-muted)] dark:text-[var(--deone-text-muted)]">
          {subtitle}
        </p>
      </div>
      <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((c) => {
          const isCopied = copiedHex === c.hex;
          return (
            <button
              key={c.name}
              type="button"
              onClick={() => handleCopy(c.hex, c.name)}
              className="deone-glass group flex flex-col justify-between gap-3 rounded-2xl p-4 text-left transition-all duration-150 hover:border-[#7C3AED]/30 dark:hover:border-[#C4B5FD]/30 cursor-pointer"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span
                    style={{ backgroundColor: c.hex }}
                    className="h-11 w-11 shrink-0 rounded-xl border border-black/10 dark:border-white/12 shadow-sm"
                  />
                  <div>
                    <p className="font-heading text-sm font-semibold text-[#251B38] dark:text-[#F5F2FC]">
                      {c.name}
                    </p>
                    <p className="font-mono text-xs tabular-nums text-[#5B4E75] dark:text-[#C5BCD9]">
                      {c.hex}
                      {c.darkHex && c.darkHex !== c.hex
                        ? ` · Dark ${c.darkHex}`
                        : ''}
                    </p>
                  </div>
                </div>
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[var(--deone-text-muted)] group-hover:bg-[#7C3AED]/10 group-hover:text-[#7C3AED] dark:text-[var(--deone-text-muted)] dark:group-hover:text-[#C4B5FD] transition-colors">
                  {isCopied ? (
                    <Check className="h-4 w-4 text-[#047857] dark:text-[#34D399]" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                </span>
              </div>

              <p className="text-xs leading-relaxed text-[#5B4E75] dark:text-[#C5BCD9]">
                {c.usage}
              </p>

              <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#7C3AED]/8 dark:border-[#C4B5FD]/10 text-[11px] text-[var(--deone-text-muted)] dark:text-[var(--deone-text-muted)]">
                <span className="font-mono truncate">{c.token}</span>
                <span className="shrink-0 font-medium">{c.contrastNote}</span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );

  return (
    <div className="space-y-7 sm:space-y-10">
      {/* Header */}
      <div>
        <p className="text-xs font-medium text-[var(--deone-text-muted)] dark:text-[var(--deone-text-muted)]">
          Foundations · Colour, Typography, Spacing & Materials
        </p>
        <h1 className="mt-1 font-heading text-2xl sm:text-3xl font-bold text-[#251B38] dark:text-[#F5F2FC]">
          Design Foundations
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[#5B4E75] dark:text-[#C5BCD9]">
          Core brand colours, accessible semantic pairings, Plus Jakarta Sans
          and Inter type hierarchy, 4px spacing geometry, and Liquid Glass depth
          layers. Click any colour swatch to copy its hex value.
        </p>
      </div>

      {/* 1. Colour Palette */}
      <section className="space-y-7">
        {renderColorRow(
          'Brand Identity Colours',
          'Violet, soft lavender, and soft pink define deone’s calm, motivating character.',
          DEONE_TOKENS.colors.brand,
        )}
        {renderColorRow(
          'Canvas & Typography Neutrals',
          'Violet-tinted neutrals calibrated for long daily sessions in both light and dark modes.',
          DEONE_TOKENS.colors.surfaces,
        )}
        {renderColorRow(
          'Semantic & State Colours',
          'Always paired with explicit icons or text labels — never communicated by hue alone.',
          DEONE_TOKENS.colors.semantic,
        )}
      </section>

      {/* 2. Typography Scale */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-heading text-xl font-bold text-[#251B38] dark:text-[#F5F2FC]">
              Typography System
            </h2>
            <p className="mt-1 text-sm text-[#5B4E75] dark:text-[#C5BCD9]">
              <strong className="font-semibold text-[#251B38] dark:text-[#F5F2FC]">
                Plus Jakarta Sans
              </strong>{' '}
              for headings and numerical focus displays ·{' '}
              <strong className="font-semibold text-[#251B38] dark:text-[#F5F2FC]">
                Inter
              </strong>{' '}
              for readable UI prose · Tabular figures enforced on all timers and
              statistics.
            </p>
          </div>
        </div>

        <GlassCard padding="none" className="overflow-hidden">
          <div className="divide-y divide-[#7C3AED]/10 dark:divide-[#C4B5FD]/10">
            {DEONE_TOKENS.typography.map((t) => (
              <div
                key={t.token}
                className="grid gap-3 p-5 sm:grid-cols-12 sm:items-center"
              >
                <div className="sm:col-span-4 space-y-0.5">
                  <p className="text-sm font-semibold text-[#251B38] dark:text-[#F5F2FC]">
                    {t.name}
                  </p>
                  <p className="text-xs text-[var(--deone-text-muted)] dark:text-[var(--deone-text-muted)]">
                    {t.font} · {t.weight}
                  </p>
                  <p className="font-mono text-[11px] text-[var(--deone-text-muted)] dark:text-[var(--deone-text-muted)] tabular-nums">
                    {t.size} · LH {t.lineHeight}
                  </p>
                </div>
                <div className="sm:col-span-8 min-w-0 overflow-hidden">
                  <p
                    style={{
                      fontFamily:
                        t.font === 'Plus Jakarta Sans'
                          ? 'var(--font-heading)'
                          : 'var(--font-sans)',
                      fontSize: t.size.split(' / ')[0],
                      lineHeight: t.lineHeight,
                      letterSpacing: t.tracking,
                      fontWeight: Number(t.weight.split(' ')[0]),
                    }}
                    className={`max-w-full truncate text-[#251B38] dark:text-[#F5F2FC] ${
                      t.tabular ? 'tabular-nums' : ''
                    }`}
                  >
                    {t.sample}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </GlassCard>
      </section>

      {/* 3. Liquid Glass Material Inspector */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-heading text-xl font-bold text-[#251B38] dark:text-[#F5F2FC]">
              Liquid Glass Surface Elevation
            </h2>
            <p className="mt-1 text-sm text-[#5B4E75] dark:text-[#C5BCD9]">
              Three disciplined translucency tiers keep hierarchy effortless
              without overwhelming content legibility.
            </p>
          </div>
          <SegmentedControl
            ariaLabel="Inspect glass tier"
            value={glassLevel}
            onChange={setGlassLevel}
            options={[
              { value: 'subtle', label: 'Subtle (8px)' },
              { value: 'surface', label: 'Surface (14px)' },
              { value: 'elevated', label: 'Elevated (20px)' },
            ]}
          />
        </div>

        <div className="relative overflow-hidden rounded-3xl border border-[#7C3AED]/15 dark:border-[#C4B5FD]/15 p-4 sm:p-8">
          {/* Subtle Ambient Gradient Backdrop solely to demonstrate real backdrop blur */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-75"
            style={{
              backgroundImage:
                'radial-gradient(circle at 22% 35%, rgba(124,58,237,0.34), transparent 45%), radial-gradient(circle at 78% 65%, rgba(245,184,228,0.42), transparent 48%), radial-gradient(circle at 55% 20%, rgba(196,181,253,0.36), transparent 42%)',
            }}
          />

          <div className="relative z-10 mx-auto max-w-xl">
            <GlassCard variant={glassLevel} padding="lg">
              <p className="text-xs font-medium text-[#7C3AED] dark:text-[#C4B5FD]">
                Active Tier · glass.{glassLevel}
              </p>
              <h2 className="mt-1 font-heading text-xl font-bold text-[#251B38] dark:text-[#F5F2FC]">
                Soft translucent depth with hairline glass edges
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#5B4E75] dark:text-[#C5BCD9]">
                {
                  DEONE_TOKENS.glass.find(
                    (g) => g.token === `glass.${glassLevel}`,
                  )?.usage
                }
                . Top inner highlight preserves subtle specular clarity in both
                themes.
              </p>
              <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs text-[#5B4E75] dark:text-[#C5BCD9] tabular-nums">
                <span>
                  Blur:{' '}
                  <strong className="text-[#251B38] dark:text-[#F5F2FC]">
                    {
                      DEONE_TOKENS.glass.find(
                        (g) => g.token === `glass.${glassLevel}`,
                      )?.blur
                    }
                  </strong>
                </span>
                <span>
                  Light Fill:{' '}
                  <strong className="font-mono text-[#251B38] dark:text-[#F5F2FC]">
                    {
                      DEONE_TOKENS.glass.find(
                        (g) => g.token === `glass.${glassLevel}`,
                      )?.lightBg
                    }
                  </strong>
                </span>
              </div>
            </GlassCard>
          </div>
        </div>
      </section>

      {/* 4. Spacing (4px System) & Radii */}
      <section className="grid gap-6 lg:grid-cols-2">
        <GlassCard padding="lg" className="space-y-4">
          <div>
            <h2 className="font-heading text-lg font-bold text-[#251B38] dark:text-[#F5F2FC]">
              4px Spacing Rhythm
            </h2>
            <p className="text-xs text-[var(--deone-text-muted)] dark:text-[var(--deone-text-muted)]">
              Consistent multiples of 4px with a 48px touch floor on mobile
              controls.
            </p>
          </div>
          <div className="space-y-3">
            {DEONE_TOKENS.spacing.map((s) => (
              <div key={s.token} className="flex items-center gap-3 text-xs">
                <span className="w-20 shrink-0 font-mono text-[#5B4E75] dark:text-[#C5BCD9]">
                  {s.token}
                </span>
                <span className="w-10 shrink-0 font-semibold tabular-nums text-[#251B38] dark:text-[#F5F2FC]">
                  {s.px}px
                </span>
                <div className="flex-1">
                  <div
                    style={{ width: `${Math.min(100, (s.px / 48) * 100)}%` }}
                    className="h-2.5 rounded-full deone-brand-gradient"
                  />
                </div>
                <span className="hidden sm:inline max-w-[180px] truncate text-[var(--deone-text-muted)] dark:text-[var(--deone-text-muted)]">
                  {s.role}
                </span>
              </div>
            ))}
          </div>
        </GlassCard>

        <GlassCard padding="lg" className="space-y-4">
          <div>
            <h2 className="font-heading text-lg font-bold text-[#251B38] dark:text-[#F5F2FC]">
              Border Radii & Motion Tokens
            </h2>
            <p className="text-xs text-[var(--deone-text-muted)] dark:text-[var(--deone-text-muted)]">
              Concentric rounded geometry paired with 150–300ms settling curves.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-2.5">
            {DEONE_TOKENS.radii.map((r) => (
              <div
                key={r.token}
                className="flex flex-col items-center justify-center gap-2 rounded-2xl bg-[#F4F0FE]/80 dark:bg-[#191427]/80 p-3 text-center border border-[#7C3AED]/10 dark:border-[#C4B5FD]/10"
              >
                <div
                  style={{ borderRadius: r.value }}
                  className="h-9 w-9 border-2 border-[#7C3AED] dark:border-[#C4B5FD] bg-[#7C3AED]/12 dark:bg-[#C4B5FD]/14"
                />
                <span className="font-mono text-[11px] font-semibold text-[#251B38] dark:text-[#F5F2FC]">
                  {r.value}
                </span>
                <span className="text-[10px] text-[var(--deone-text-muted)] dark:text-[var(--deone-text-muted)]">
                  {r.token}
                </span>
              </div>
            ))}
          </div>

          <div className="space-y-2 pt-2 border-t border-[#7C3AED]/10 dark:border-[#C4B5FD]/10">
            {DEONE_TOKENS.motion.map((m) => (
              <div
                key={m.token}
                className="flex items-center justify-between gap-2 text-xs"
              >
                <span className="font-mono font-medium text-[#251B38] dark:text-[#F5F2FC]">
                  {m.token} ·{' '}
                  <span className="tabular-nums text-[#7C3AED] dark:text-[#C4B5FD]">
                    {m.value}
                  </span>
                </span>
                <span className="truncate text-[var(--deone-text-muted)] dark:text-[var(--deone-text-muted)]">
                  {m.usage}
                </span>
              </div>
            ))}
          </div>
        </GlassCard>
      </section>
    </div>
  );
}
