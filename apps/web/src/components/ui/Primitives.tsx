import { useDialog } from './useDialog';
import type React from 'react';
import { useId } from 'react';
import {
  Check,
  Search,
  X,
  CheckCircle2,
  AlertTriangle,
  AlertCircle,
  Info,
} from 'lucide-react';
import { BRAND_ASSETS } from '../brand';

/* -------------------------------------------------------------------------- */
/* Brand Logo (Original Unmodified Assets)                                    */
/* -------------------------------------------------------------------------- */

interface BrandIconProps {
  size?: number;
  className?: string;
}

export function BrandAppIcon({ size = 36, className = '' }: BrandIconProps) {
  return (
    <div
      style={{ width: size, height: size }}
      className={`shrink-0 overflow-hidden rounded-[26%] border border-[#7C3AED]/15 bg-[#F8F6FF] shadow-sm ${className}`}
    >
      <img
        src={BRAND_ASSETS.appIcon}
        alt="deone app icon"
        referrerPolicy="no-referrer"
        className="h-full w-full object-cover scale-[1.36]"
      />
    </div>
  );
}

interface BrandWordmarkProps {
  height?: number;
  className?: string;
}

export function BrandWordmark({
  height = 24,
  className = '',
}: BrandWordmarkProps) {
  return (
    <img
      src={BRAND_ASSETS.wordmark}
      alt="deone"
      referrerPolicy="no-referrer"
      style={{ height }}
      className={`deone-wordmark w-auto object-contain select-none ${className}`}
    />
  );
}

/* -------------------------------------------------------------------------- */
/* Glass Surface Container                                                    */
/* -------------------------------------------------------------------------- */

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'surface' | 'elevated' | 'subtle';
  padding?: 'none' | 'sm' | 'md' | 'lg';
}

export function GlassCard({
  variant = 'surface',
  padding = 'md',
  className = '',
  children,
  ...rest
}: GlassCardProps) {
  const variantClass =
    variant === 'elevated'
      ? 'deone-glass-elevated'
      : variant === 'subtle'
        ? 'deone-glass-subtle'
        : 'deone-glass';

  const padClass =
    padding === 'none'
      ? ''
      : padding === 'sm'
        ? 'p-3.5 sm:p-4'
        : padding === 'lg'
          ? 'p-4 sm:p-6'
          : 'p-4 sm:p-5';

  return (
    <div
      className={`min-w-0 rounded-[20px] transition-colors duration-200 ${variantClass} ${padClass} ${className}`}
      {...rest}
    >
      {children}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Buttons                                                                    */
/* -------------------------------------------------------------------------- */

export type ButtonVariant =
  'primary' | 'secondary' | 'outline' | 'ghost' | 'icon';
export type ButtonSize = 'sm' | 'md' | 'lg';

interface DeoneButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  active?: boolean;
}

export function DeoneButton({
  variant = 'primary',
  size = 'md',
  leftIcon,
  rightIcon,
  active = false,
  className = '',
  children,
  disabled,
  type = 'button',
  ...rest
}: DeoneButtonProps) {
  const base =
    'inline-flex items-center justify-center gap-2 font-medium whitespace-nowrap shrink-0 select-none rounded-xl transition-all duration-150 ease-out active:scale-[0.98] disabled:opacity-45 disabled:pointer-events-none cursor-pointer';

  const sizeClasses: Record<ButtonSize, string> =
    variant === 'icon'
      ? {
          sm: 'h-11 w-11 p-0',
          md: 'h-12 w-12 p-0',
          lg: 'h-14 w-14 p-0',
        }
      : {
          sm: 'min-h-[44px] sm:min-h-[40px] px-3.5 py-2 text-[13px]',
          md: 'min-h-[48px] sm:min-h-[44px] px-4 sm:px-5 py-2.5 text-sm',
          lg: 'min-h-[48px] px-5 sm:px-6 py-3 text-[15px]',
        };

  const variantClasses: Record<ButtonVariant, string> = {
    primary:
      'bg-[#7C3AED] text-white hover:bg-[#6D28D9] dark:bg-[#7C3AED] dark:hover:bg-[#7C3AED] shadow-[0_8px_20px_-8px_rgba(124,58,237,0.55)]',
    secondary:
      'bg-[#7C3AED]/10 text-[#5B21B6] hover:bg-[#7C3AED]/16 dark:bg-[#C4B5FD]/14 dark:text-[#DDD6FE] dark:hover:bg-[#C4B5FD]/22',
    outline:
      'bg-white/60 dark:bg-[#1F1930]/60 text-[#251B38] dark:text-[#F5F2FC] border border-[#7C3AED]/20 dark:border-[#C4B5FD]/20 hover:border-[#7C3AED]/40 dark:hover:border-[#C4B5FD]/38 hover:bg-white/90 dark:hover:bg-[#2A2242]/80',
    ghost:
      'bg-transparent text-[#5B4E75] dark:text-[#C5BCD9] hover:bg-[#7C3AED]/8 dark:hover:bg-[#C4B5FD]/10 hover:text-[#251B38] dark:hover:text-[#F5F2FC]',
    icon: 'bg-white/70 dark:bg-[#1F1930]/75 text-[#251B38] dark:text-[#F5F2FC] border border-[#7C3AED]/14 dark:border-[#C4B5FD]/16 hover:border-[#7C3AED]/35 dark:hover:border-[#C4B5FD]/34 hover:bg-white dark:hover:bg-[#2B2344]',
  };

  const activeClass = active
    ? variant === 'primary'
      ? 'ring-2 ring-[#C4B5FD] ring-offset-2 ring-offset-[#F8F6FF] dark:ring-offset-[#14101F]'
      : 'bg-[#7C3AED]/14 dark:bg-[#C4B5FD]/18 border-[#7C3AED]/40 text-[#5B21B6] dark:text-[#EDE9FE]'
    : '';

  return (
    <button
      type={type}
      disabled={disabled}
      className={`${base} ${sizeClasses[size]} ${variantClasses[variant]} ${activeClass} ${className}`}
      {...rest}
    >
      {leftIcon && <span className="shrink-0">{leftIcon}</span>}
      {children}
      {rightIcon && <span className="shrink-0">{rightIcon}</span>}
    </button>
  );
}

/* -------------------------------------------------------------------------- */
/* Inputs & Search Fields                                                     */
/* -------------------------------------------------------------------------- */

interface DeoneInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  helperText?: string;
  errorText?: string;
  leftIcon?: React.ReactNode;
}

export function DeoneInput({
  label,
  helperText,
  errorText,
  leftIcon,
  className = '',
  id,
  disabled,
  ...rest
}: DeoneInputProps) {
  const generatedId = useId();
  const inputId = id || generatedId;

  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      {label && (
        <label
          htmlFor={inputId}
          className="text-[13px] font-medium text-[#251B38] dark:text-[#E9E4F5]"
        >
          {label}
        </label>
      )}
      <div className="relative flex items-center">
        {leftIcon && (
          <span className="pointer-events-none absolute left-3.5 text-[var(--deone-text-muted)] dark:text-[var(--deone-text-muted)]">
            {leftIcon}
          </span>
        )}
        <input
          id={inputId}
          disabled={disabled}
          aria-invalid={Boolean(errorText)}
          aria-describedby={
            errorText || helperText ? `${inputId}-help` : undefined
          }
          className={`min-h-[48px] sm:min-h-[44px] w-full rounded-xl bg-white/75 dark:bg-[#191427]/80 px-3.5 py-2.5 text-sm text-[#251B38] dark:text-[#F5F2FC] placeholder:text-[var(--deone-text-muted)]/80 dark:placeholder:text-[var(--deone-text-muted)] border transition-all duration-150 ${
            leftIcon ? 'pl-10' : ''
          } ${
            errorText
              ? 'border-[#DC2626] dark:border-[#F87171] focus:border-[#DC2626]'
              : 'border-[#7C3AED]/16 dark:border-[#C4B5FD]/16 hover:border-[#7C3AED]/32 dark:hover:border-[#C4B5FD]/30 focus:border-[#7C3AED] dark:focus:border-[#A78BFA] focus:bg-white dark:focus:bg-[#1F1930]'
          } disabled:opacity-50 disabled:cursor-not-allowed`}
          {...rest}
        />
      </div>
      {errorText ? (
        <p
          id={`${inputId}-help`}
          className="flex items-center gap-1.5 text-xs font-medium text-[#DC2626] dark:text-[#F87171]"
        >
          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
          <span>{errorText}</span>
        </p>
      ) : helperText ? (
        <p
          id={`${inputId}-help`}
          className="text-xs text-[var(--deone-text-muted)] dark:text-[var(--deone-text-muted)]"
        >
          {helperText}
        </p>
      ) : null}
    </div>
  );
}

interface DeoneSearchInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
  disabled?: boolean;
}

export function DeoneSearchInput({
  value,
  onChange,
  placeholder = 'Search activities, goals, or routines...',
  className = '',
  disabled = false,
}: DeoneSearchInputProps) {
  return (
    <div className={`relative flex items-center ${className}`}>
      <Search className="pointer-events-none absolute left-3.5 h-4 w-4 text-[var(--deone-text-muted)] dark:text-[var(--deone-text-muted)]" />
      <input
        type="search"
        value={value}
        disabled={disabled}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label={placeholder}
        className="min-h-[48px] sm:min-h-[44px] w-full rounded-xl bg-white/75 dark:bg-[#191427]/80 pl-10 pr-11 py-2.5 text-sm text-[#251B38] dark:text-[#F5F2FC] placeholder:text-[var(--deone-text-muted)]/80 dark:placeholder:text-[var(--deone-text-muted)] border border-[#7C3AED]/16 dark:border-[#C4B5FD]/16 hover:border-[#7C3AED]/30 focus:border-[#7C3AED] dark:focus:border-[#A78BFA] transition-all duration-150 disabled:opacity-50"
      />
      {value && !disabled && (
        <button
          type="button"
          onClick={() => onChange('')}
          aria-label="Clear search"
          className="absolute right-1.5 flex h-9 w-9 items-center justify-center rounded-lg text-[var(--deone-text-muted)] hover:bg-[#7C3AED]/10 hover:text-[#251B38] dark:text-[var(--deone-text-muted)] dark:hover:text-[#F5F2FC] transition-colors cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Dropdown Select                                                            */
/* -------------------------------------------------------------------------- */

export interface SelectOption {
  value: string;
  label: string;
  description?: string | undefined;
}

interface DeoneSelectProps {
  label?: string;
  options: SelectOption[];
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
  className?: string;
}

export function DeoneSelect({
  label,
  options,
  value,
  onChange,
  disabled = false,
  className = '',
}: DeoneSelectProps) {
  const id = useId();
  return (
    <div className={className}>
      <label htmlFor={id} className="block text-sm mb-2">
        {label || 'Choose an option'}
      </label>
      <select
        id={id}
        disabled={disabled}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="deone-select w-full rounded-xl px-3 min-h-12"
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Segmented Control                                                          */
/* -------------------------------------------------------------------------- */

export interface SegmentedOption<T extends string> {
  value: T;
  label: string;
  icon?: React.ReactNode;
}

interface SegmentedControlProps<T extends string> {
  options: SegmentedOption<T>[];
  value: T;
  onChange: (value: T) => void;
  ariaLabel?: string;
  size?: 'sm' | 'md';
  className?: string;
}

export function SegmentedControl<T extends string>({
  options,
  value,
  onChange,
  ariaLabel = 'Options',
  size = 'md',
  className = '',
}: SegmentedControlProps<T>) {
  return (
    <div
      role="group"
      aria-label={ariaLabel}
      className={`inline-flex max-w-full flex-wrap items-center gap-1 rounded-xl bg-[#EFEAFA]/90 dark:bg-[#191427]/90 p-1 border border-[#7C3AED]/10 dark:border-[#C4B5FD]/12 ${className}`}
    >
      {options.map((opt) => {
        const active = opt.value === value;
        return (
          <button
            key={opt.value}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(opt.value)}
            className={`inline-flex items-center justify-center gap-1.5 rounded-[9px] font-medium whitespace-nowrap shrink-0 transition-all duration-150 cursor-pointer ${
              size === 'sm'
                ? 'min-h-[40px] px-2.5 sm:px-3 text-xs'
                : 'min-h-[44px] sm:min-h-[40px] px-2.5 sm:px-3.5 text-xs sm:text-[13px]'
            } ${
              active
                ? 'bg-white dark:bg-[#2C2445] text-[#251B38] dark:text-[#F5F2FC] shadow-sm'
                : 'text-[#5B4E75] dark:text-[#A99EC4] hover:text-[#251B38] dark:hover:text-[#F5F2FC]'
            }`}
          >
            {opt.icon}
            <span>{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Checkbox & Toggle Switch                                                   */
/* -------------------------------------------------------------------------- */

interface DeoneCheckboxProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: string;
  description?: string | undefined;
  disabled?: boolean;
}

export function DeoneCheckbox({
  checked,
  onChange,
  label,
  description,
  disabled = false,
}: DeoneCheckboxProps) {
  return (
    <label
      className={`group flex min-h-[48px] items-center gap-3 select-none ${
        disabled ? 'opacity-45 cursor-not-allowed' : 'cursor-pointer'
      }`}
    >
      <span className="relative flex h-6 w-6 shrink-0 items-center justify-center">
        <input
          type="checkbox"
          checked={checked}
          disabled={disabled}
          onChange={(e) => onChange(e.target.checked)}
          className="peer sr-only"
        />
        <span
          className={`flex h-5 w-5 items-center justify-center rounded-[7px] border transition-all duration-150 peer-focus-visible:ring-2 peer-focus-visible:ring-[#7C3AED] peer-focus-visible:ring-offset-2 dark:peer-focus-visible:ring-offset-[#14101F] ${
            checked
              ? 'border-[#7C3AED] bg-[#7C3AED] text-white dark:border-[#8B5CF6] dark:bg-[#7C3AED]'
              : 'border-[#7C3AED]/30 dark:border-[#C4B5FD]/30 bg-white/80 dark:bg-[#191427]/80 group-hover:border-[#7C3AED]'
          }`}
        >
          {checked && <Check className="h-3.5 w-3.5 stroke-[2.6]" />}
        </span>
      </span>
      <span className="min-w-0">
        <span className="block text-sm font-medium text-[#251B38] dark:text-[#F5F2FC]">
          {label}
        </span>
        {description && (
          <span className="block text-xs text-[var(--deone-text-muted)] dark:text-[var(--deone-text-muted)]">
            {description}
          </span>
        )}
      </span>
    </label>
  );
}

interface DeoneSwitchProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: string;
  description?: string | undefined;
  disabled?: boolean;
}

export function DeoneSwitch({
  checked,
  onChange,
  label,
  description,
  disabled = false,
}: DeoneSwitchProps) {
  return (
    <div
      className={`flex min-h-[48px] items-center justify-between gap-4 ${
        disabled ? 'opacity-45' : ''
      }`}
    >
      <div className="min-w-0">
        <span className="block text-sm font-medium text-[#251B38] dark:text-[#F5F2FC]">
          {label}
        </span>
        {description && (
          <span className="block text-xs text-[var(--deone-text-muted)] dark:text-[var(--deone-text-muted)]">
            {description}
          </span>
        )}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full border p-0.5 transition-colors duration-200 cursor-pointer disabled:cursor-not-allowed ${
          checked
            ? 'border-[#7C3AED] bg-[#7C3AED] dark:border-[#8B5CF6] dark:bg-[#7C3AED]'
            : 'border-[#7C3AED]/22 dark:border-[#C4B5FD]/22 bg-[#E9E2FA] dark:bg-[#251E38]'
        }`}
      >
        <span
          className={`block h-5 w-5 rounded-full bg-white shadow-sm transition-transform duration-200 ${
            checked ? 'translate-x-5' : 'translate-x-0.5'
          }`}
        />
      </button>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Progress Indicators (Circular & Linear)                                    */
/* -------------------------------------------------------------------------- */

interface CircularProgressProps {
  value: number; // 0-100
  size?: number;
  strokeWidth?: number;
  label?: string;
  sublabel?: string;
  idSuffix?: string;
}

export function CircularProgress({
  value,
  size = 112,
  strokeWidth = 9,
  label,
  sublabel,
  idSuffix = 'ring',
}: CircularProgressProps) {
  const clamped = Number.isFinite(value)
    ? Math.max(0, Math.min(100, value))
    : 0;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (clamped / 100) * circumference;
  const uniqueId = useId();
  const gradId = `deone-ring-grad-${idSuffix}-${uniqueId}`;

  return (
    <div
      role="progressbar"
      aria-valuenow={Math.round(clamped)}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={label || 'Daily progress'}
      style={{ width: size, height: size }}
      className="relative inline-flex shrink-0 items-center justify-center"
    >
      <svg width={size} height={size} className="-rotate-90">
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#7C3AED" />
            <stop offset="58%" stopColor="#A78BFA" />
            <stop offset="100%" stopColor="#F5B8E4" />
          </linearGradient>
        </defs>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          className="text-[#7C3AED]/12 dark:text-[#C4B5FD]/14"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={`url(#${gradId})`}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
          className="transition-[stroke-dashoffset] duration-300 ease-out"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <span className="font-heading text-xl font-bold tabular-nums text-[#251B38] dark:text-[#F5F2FC]">
          {label ?? `${Math.round(clamped)}%`}
        </span>
        {sublabel && (
          <span className="text-[11px] font-medium text-[var(--deone-text-muted)] dark:text-[var(--deone-text-muted)]">
            {sublabel}
          </span>
        )}
      </div>
    </div>
  );
}

interface LinearProgressProps {
  value: number;
  label?: string;
  valueLabel?: string;
  tone?: 'brand' | 'success' | 'warning' | 'error';
  size?: 'sm' | 'md';
}

export function LinearProgress({
  value,
  label,
  valueLabel,
  tone = 'brand',
  size = 'md',
}: LinearProgressProps) {
  const clamped = Number.isFinite(value)
    ? Math.max(0, Math.min(100, value))
    : 0;
  const fillClass =
    tone === 'success'
      ? 'bg-[#047857] dark:bg-[#34D399]'
      : tone === 'warning'
        ? 'bg-[#B45309] dark:bg-[#FBBF24]'
        : tone === 'error'
          ? 'bg-[#DC2626] dark:bg-[#F87171]'
          : 'deone-brand-gradient';

  return (
    <div className="w-full">
      {(label || valueLabel) && (
        <div className="mb-1.5 flex items-baseline justify-between gap-2 text-xs">
          {label && (
            <span className="font-medium text-[#5B4E75] dark:text-[#C5BCD9]">
              {label}
            </span>
          )}
          {valueLabel && (
            <span className="font-semibold tabular-nums text-[#251B38] dark:text-[#F5F2FC]">
              {valueLabel}
            </span>
          )}
        </div>
      )}
      <div
        role="progressbar"
        aria-label={label || 'Progress'}
        aria-valuenow={Math.round(clamped)}
        aria-valuemin={0}
        aria-valuemax={100}
        className={`w-full overflow-hidden rounded-full bg-[#7C3AED]/12 dark:bg-[#C4B5FD]/14 ${
          size === 'sm' ? 'h-1.5' : 'h-2.5'
        }`}
      >
        <div
          style={{ width: `${clamped}%` }}
          className={`h-full rounded-full transition-[width] duration-300 ease-out ${fillClass}`}
        />
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Modal Dialog                                                               */
/* -------------------------------------------------------------------------- */

interface DeoneModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string | undefined;
  children: React.ReactNode;
  footer?: React.ReactNode;
}

export function DeoneModal({
  open,
  onClose,
  title,
  description,
  children,
  footer,
}: DeoneModalProps) {
  const dialogRef = useDialog(open);
  const titleId = useId();

  if (!open) return null;

  return (
    <dialog
      ref={dialogRef}
      onCancel={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      <div
        onClick={onClose}
        className="fixed inset-0 bg-[#14101F]/45 backdrop-blur-sm transition-opacity"
      />
      <div className="deone-glass-elevated relative z-10 w-full max-w-md rounded-3xl p-6 shadow-2xl">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3
              id={titleId}
              className="font-heading text-lg font-semibold text-[#251B38] dark:text-[#F5F2FC]"
            >
              {title}
            </h3>
            {description && (
              <p className="mt-1 text-sm text-[#5B4E75] dark:text-[#C5BCD9]">
                {description}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-[var(--deone-text-muted)] hover:bg-[#7C3AED]/10 hover:text-[#251B38] dark:text-[var(--deone-text-muted)] dark:hover:text-[#F5F2FC] transition-colors cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="mt-5">{children}</div>
        {footer && (
          <div className="mt-6 flex items-center justify-end gap-2.5">
            {footer}
          </div>
        )}
      </div>
    </dialog>
  );
}

/* -------------------------------------------------------------------------- */
/* Toast Notifications                                                        */
/* -------------------------------------------------------------------------- */

export type ToastTone = 'success' | 'info' | 'warning' | 'error';

export interface ToastMessage {
  id: string;
  tone: ToastTone;
  title: string;
  description?: string | undefined;
}

export function ToastViewport({
  toasts,
  onDismiss,
}: {
  toasts: ToastMessage[];
  onDismiss: (id: string) => void;
}) {
  return (
    <div
      aria-live="polite"
      className="fixed bottom-[calc(4.75rem+env(safe-area-inset-bottom))] right-3 left-3 sm:left-auto sm:right-4 z-50 flex sm:w-full sm:max-w-sm flex-col gap-2.5 md:bottom-6 md:right-6"
    >
      {toasts.map((toast) => (
        <ToastCard key={toast.id} toast={toast} onDismiss={onDismiss} />
      ))}
    </div>
  );
}

export function ToastCard({
  toast,
  onDismiss,
}: {
  toast: ToastMessage;
  onDismiss?: (id: string) => void;
}) {
  const meta: Record<
    ToastTone,
    { icon: React.ReactNode; color: string; label: string }
  > = {
    success: {
      icon: <CheckCircle2 className="h-4 w-4 shrink-0" />,
      color: 'text-[#047857] dark:text-[#34D399]',
      label: 'Success',
    },
    info: {
      icon: <Info className="h-4 w-4 shrink-0" />,
      color: 'text-[#1D4ED8] dark:text-[#60A5FA]',
      label: 'Info',
    },
    warning: {
      icon: <AlertTriangle className="h-4 w-4 shrink-0" />,
      color: 'text-[#B45309] dark:text-[#FBBF24]',
      label: 'Warning',
    },
    error: {
      icon: <AlertCircle className="h-4 w-4 shrink-0" />,
      color: 'text-[#DC2626] dark:text-[#F87171]',
      label: 'Error',
    },
  };

  const current = meta[toast.tone];

  return (
    <div
      role="status"
      className="deone-glass-elevated flex items-start gap-3 rounded-2xl p-4"
    >
      <span
        className={`mt-0.5 ${current.color}`}
        role="img"
        aria-label={current.label}
      >
        {current.icon}
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold text-[#251B38] dark:text-[#F5F2FC]">
          {toast.title}
        </p>
        {toast.description && (
          <p className="mt-0.5 text-xs text-[#5B4E75] dark:text-[#C5BCD9]">
            {toast.description}
          </p>
        )}
      </div>
      {onDismiss && (
        <button
          type="button"
          onClick={() => onDismiss(toast.id)}
          aria-label="Dismiss notification"
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[var(--deone-text-muted)] hover:bg-[#7C3AED]/10 hover:text-[#251B38] dark:text-[var(--deone-text-muted)] dark:hover:text-[#F5F2FC] transition-colors cursor-pointer"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      )}
    </div>
  );
}
