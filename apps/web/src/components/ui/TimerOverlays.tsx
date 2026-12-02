import { useDialog } from './useDialog';
import { useState } from 'react';
import {
  Moon,
  Pause,
  Play,
  RotateCcw,
  VolumeX,
  X,
  Maximize2,
} from 'lucide-react';
import { BrandAppIcon, CircularProgress, DeoneButton } from './Primitives';

interface TimerOverlayProps {
  open: boolean;
  onClose: () => void;
  onSwitchMode: () => void;
}

export function FullscreenTimerModal({
  open,
  onClose,
  onSwitchMode,
}: TimerOverlayProps) {
  const [paused, setPaused] = useState(false);

  const dialogRef = useDialog(open);

  if (!open) return null;

  return (
    <dialog
      ref={dialogRef}
      onCancel={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Fullscreen timer preview"
      className="fixed inset-0 z-50 flex flex-col justify-between bg-[#F8F6FF]/95 dark:bg-[#14101F]/96 backdrop-blur-2xl p-6 sm:p-10"
    >
      {/* Top Bar */}
      <div className="mx-auto flex flex-wrap w-full max-w-4xl items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <BrandAppIcon size={32} />
          <div>
            <p className="text-xs font-medium text-[var(--deone-text-muted)] dark:text-[var(--deone-text-muted)]">
              Fullscreen Timer Preview
            </p>
            <p className="font-heading text-sm font-semibold text-[#251B38] dark:text-[#F5F2FC]">
              Design System Architecture
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <DeoneButton
            variant="secondary"
            size="sm"
            leftIcon={<Moon className="h-3.5 w-3.5" />}
            onClick={onSwitchMode}
          >
            Switch to Deep Focus
          </DeoneButton>
          <DeoneButton
            variant="icon"
            size="sm"
            aria-label="Close fullscreen timer"
            onClick={onClose}
          >
            <X className="h-4 w-4" />
          </DeoneButton>
        </div>
      </div>

      {/* Center Focus Ring */}
      <div className="mx-auto flex flex-col items-center justify-center text-center my-auto">
        <div className="relative flex items-center justify-center">
          <CircularProgress
            value={paused ? 64 : 68}
            size={260}
            strokeWidth={12}
            label={paused ? '16:08' : '15:54'}
            sublabel={paused ? 'Paused' : 'Remaining · 25m block'}
            idSuffix="fullscreen-timer"
          />
        </div>

        <div className="mt-7 flex items-center gap-3">
          <DeoneButton
            variant="primary"
            size="lg"
            leftIcon={
              paused ? (
                <Play className="h-4 w-4" />
              ) : (
                <Pause className="h-4 w-4" />
              )
            }
            onClick={() => setPaused((p) => !p)}
          >
            {paused ? 'Resume Session' : 'Pause Session'}
          </DeoneButton>
          <DeoneButton
            variant="icon"
            size="md"
            aria-label="Reset visual timer"
            onClick={() => setPaused(true)}
          >
            <RotateCcw className="h-4 w-4" />
          </DeoneButton>
        </div>
      </div>

      {/* Bottom Quiet Metadata */}
      <div className="mx-auto flex w-full max-w-4xl items-center justify-center gap-3 text-xs text-[var(--deone-text-muted)] dark:text-[var(--deone-text-muted)]">
        <span>Visual prototype preview</span>
        <span aria-hidden="true">·</span>
        <span>Press Esc to exit</span>
      </div>
    </dialog>
  );
}

export function DeepFocusModal({
  open,
  onClose,
  onSwitchMode,
}: TimerOverlayProps) {
  const [ambientDimmed, setAmbientDimmed] = useState(true);

  const dialogRef = useDialog(open);

  if (!open) return null;

  return (
    <dialog
      ref={dialogRef}
      onCancel={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Deep Focus mode preview"
      className="fixed inset-0 z-50 flex flex-col justify-between bg-[#110D1B] text-[#F5F2FC] p-6 sm:p-10"
      style={{
        backgroundImage: ambientDimmed
          ? 'radial-gradient(50% 45% at 50% 48%, rgba(124, 58, 237, 0.24) 0%, rgba(245, 184, 228, 0.06) 45%, transparent 72%)'
          : 'radial-gradient(55% 48% at 50% 48%, rgba(124, 58, 237, 0.34) 0%, rgba(245, 184, 228, 0.12) 48%, transparent 75%)',
      }}
    >
      {/* Minimal Header */}
      <div className="mx-auto flex flex-wrap w-full max-w-4xl items-center justify-between gap-4">
        <div className="flex items-center gap-2.5 text-xs font-medium text-[#C5BCD9]">
          <VolumeX className="h-4 w-4 text-[#C4B5FD]" />
          <span>Deep Focus Sanctuary · Notifications silenced</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onSwitchMode}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-[#C4B5FD]/18 bg-white/5 px-3.5 text-xs font-medium text-[#EDE9FE] hover:bg-white/10 transition-colors cursor-pointer"
          >
            <Maximize2 className="h-3.5 w-3.5" />
            <span>Standard Timer</span>
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="Exit Deep Focus mode"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#C4B5FD]/18 bg-white/5 text-[#EDE9FE] hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Serene Center Sanctuary */}
      <div className="mx-auto flex max-w-xl flex-col items-center justify-center text-center my-auto">
        <div className="rounded-3xl border border-[#C4B5FD]/16 bg-[#1C162D]/70 px-8 py-10 sm:px-12 sm:py-12 backdrop-blur-2xl shadow-[0_32px_80px_-20px_rgba(0,0,0,0.75)]">
          <p className="text-xs font-medium text-[#C4B5FD]">
            Single Active Intention
          </p>
          <h3 className="mt-2 font-heading text-2xl sm:text-3xl font-bold text-white deone-text-balance">
            Complete Liquid Glass token architecture
          </h3>

          <div className="mt-8 font-heading text-6xl sm:text-7xl font-bold tracking-tight tabular-nums text-white">
            38:15
          </div>

          <div className="mt-4 flex items-center justify-center gap-2 text-xs text-[#C5BCD9] tabular-nums">
            <span>45 min deep block</span>
            <span aria-hidden="true">·</span>
            <span>Ends at 10:15</span>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => setAmbientDimmed((d) => !d)}
              className="min-h-[44px] rounded-xl border border-[#C4B5FD]/22 bg-white/8 px-5 text-sm font-medium text-[#F5F2FC] hover:bg-white/14 transition-colors cursor-pointer"
            >
              {ambientDimmed ? 'Brighten Ambient Halo' : 'Dim Ambient Halo'}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="min-h-[44px] rounded-xl bg-[#7C3AED] px-5 text-sm font-medium text-white hover:bg-[#7C3AED] transition-colors cursor-pointer"
            >
              Exit Deep Focus
            </button>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="mx-auto flex w-full max-w-4xl items-center justify-center gap-3 text-xs text-[#988EB2]">
        <span>deone Deep Focus visual preview</span>
        <span aria-hidden="true">·</span>
        <span>Zero distracting chrome</span>
      </div>
    </dialog>
  );
}
