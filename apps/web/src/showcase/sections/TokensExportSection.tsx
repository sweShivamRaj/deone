import { useMemo, useState } from 'react';
import { Check, Copy, Download } from 'lucide-react';
import {
  DEONE_TOKENS,
  generateCssTokens,
  generateJsonTokens,
} from '../referenceCatalog';
import {
  DeoneButton,
  GlassCard,
  SegmentedControl,
  type ToastTone,
} from '../../components/ui/Primitives';

interface TokensExportSectionProps {
  onNotify: (tone: ToastTone, title: string, description?: string) => void;
}

type ExportFormat = 'css' | 'json' | 'spec';

export function TokensExportSection({ onNotify }: TokensExportSectionProps) {
  const [format, setFormat] = useState<ExportFormat>('css');
  const [copied, setCopied] = useState(false);

  const cssString = useMemo(() => generateCssTokens(), []);
  const jsonString = useMemo(() => generateJsonTokens(), []);

  const activeCode = format === 'css' ? cssString : jsonString;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(activeCode);
    } catch {
      onNotify(
        'error',
        'Copy unavailable',
        'Select and copy the value manually.',
      );
      return;
    }
    setCopied(true);
    onNotify(
      'success',
      `Copied ${format.toUpperCase()} tokens`,
      'Ready to paste into your stylesheet or design token pipeline.',
    );
    setTimeout(() => setCopied(false), 1800);
  };

  const handleDownload = (type: 'css' | 'json') => {
    const content = type === 'css' ? cssString : jsonString;
    const mime = type === 'css' ? 'text/css' : 'application/json';
    const filename = type === 'css' ? 'deone-tokens.css' : 'deone-tokens.json';

    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    onNotify(
      'success',
      `Downloaded ${filename}`,
      'Exportable design tokens saved locally.',
    );
  };

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-[var(--deone-text-muted)] dark:text-[var(--deone-text-muted)]">
            Exportable System Tokens · CSS Custom Properties & JSON
          </p>
          <h1 className="mt-1 font-heading text-2xl sm:text-3xl font-bold text-[#251B38] dark:text-[#F5F2FC]">
            Design Tokens & Export
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-[#5B4E75] dark:text-[#C5BCD9]">
            Single source of truth for colours, typography, 4px spacing, border
            radii, Liquid Glass transparency, shadows, motion durations,
            breakpoints, and component states.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <DeoneButton
            variant="outline"
            size="md"
            leftIcon={<Download className="h-4 w-4" />}
            onClick={() => handleDownload('css')}
          >
            Download CSS
          </DeoneButton>
          <DeoneButton
            variant="primary"
            size="md"
            leftIcon={<Download className="h-4 w-4" />}
            onClick={() => handleDownload('json')}
          >
            Download JSON
          </DeoneButton>
        </div>
      </div>

      {/* Format Switcher + Viewer */}
      <GlassCard padding="lg" className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <SegmentedControl<ExportFormat>
            ariaLabel="Token format view"
            value={format}
            onChange={setFormat}
            options={[
              { value: 'css', label: 'CSS Variables' },
              { value: 'json', label: 'Tokens JSON' },
              { value: 'spec', label: 'States & Shadow Spec' },
            ]}
          />

          {format !== 'spec' && (
            <DeoneButton
              variant="secondary"
              size="sm"
              leftIcon={
                copied ? (
                  <Check className="h-3.5 w-3.5" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )
              }
              onClick={handleCopy}
            >
              {copied ? 'Copied' : `Copy ${format.toUpperCase()}`}
            </DeoneButton>
          )}
        </div>

        {format !== 'spec' ? (
          <pre
            tabIndex={0}
            aria-label="Exported design tokens"
            className="max-h-[460px] max-w-full overflow-auto rounded-2xl border border-[#7C3AED]/12 dark:border-[#C4B5FD]/14 bg-[#F4F0FE]/90 dark:bg-[#14101F]/90 p-4 sm:p-5 text-xs leading-relaxed font-mono text-[#251B38] dark:text-[#DDD6FE]"
          >
            <code>{activeCode}</code>
          </pre>
        ) : (
          <div className="space-y-6">
            {/* Shadows Table */}
            <div className="space-y-2.5">
              <h3 className="font-heading text-sm font-semibold text-[#251B38] dark:text-[#F5F2FC]">
                Elevation Shadows (Light & Dark)
              </h3>
              <div className="overflow-x-auto rounded-2xl border border-[#7C3AED]/10 dark:border-[#C4B5FD]/12">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#F4F0FE]/90 dark:bg-[#191427]/90 text-[#5B4E75] dark:text-[#C5BCD9]">
                    <tr>
                      <th className="px-4 py-3 font-semibold">Token</th>
                      <th className="px-4 py-3 font-semibold">Usage</th>
                      <th className="px-4 py-3 font-semibold">Light Spec</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#7C3AED]/10 dark:divide-[#C4B5FD]/10">
                    {DEONE_TOKENS.shadows.map((s) => (
                      <tr key={s.token}>
                        <td className="px-4 py-3 font-mono font-semibold text-[#7C3AED] dark:text-[#C4B5FD] whitespace-nowrap">
                          {s.token}
                        </td>
                        <td className="px-4 py-3 text-[#251B38] dark:text-[#F5F2FC]">
                          {s.usage}
                        </td>
                        <td className="px-4 py-3 font-mono text-[11px] text-[var(--deone-text-muted)] dark:text-[var(--deone-text-muted)]">
                          {s.light}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Component States Table */}
            <div className="space-y-2.5">
              <h3 className="font-heading text-sm font-semibold text-[#251B38] dark:text-[#F5F2FC]">
                Component Interaction States
              </h3>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {DEONE_TOKENS.states.map((st) => (
                  <div
                    key={st.state}
                    className="rounded-2xl border border-[#7C3AED]/10 dark:border-[#C4B5FD]/12 bg-white/60 dark:bg-[#191427]/70 p-4 space-y-1"
                  >
                    <p className="font-heading text-sm font-semibold text-[#251B38] dark:text-[#F5F2FC]">
                      {st.state}
                    </p>
                    <p className="text-xs leading-relaxed text-[#5B4E75] dark:text-[#C5BCD9]">
                      {st.visual}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </GlassCard>
    </div>
  );
}
