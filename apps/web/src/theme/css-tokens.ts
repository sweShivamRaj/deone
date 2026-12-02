import { tokens } from '@deone/design-tokens';
export function generateCssTokens() {
  const globals = `--deone-font-heading: 'Plus Jakarta Sans Variable', sans-serif; --deone-font-body: 'Inter Variable', sans-serif; --font-heading: var(--deone-font-heading); --font-sans: var(--deone-font-body);`;
  return (
    Object.entries(tokens.themes)
      .map(([mode, theme]) => {
        const values: Record<string, string> = {
          bg: theme.bg,
          'bg-subtle': theme.subtle,
          'text-primary': theme.text,
          'text-secondary': theme.secondary,
          'text-muted': theme.muted,
          primary: theme.primary,
          'primary-hover': tokens.brand.hover,
          lavender: tokens.brand.lavender,
          pink: tokens.brand.pink,
          success: theme.success,
          warning: theme.warning,
          error: theme.error,
          info: theme.info,
          'border-strong': theme.border,
          focus: mode === 'dark' ? tokens.brand.lavender : theme.primary,
        };
        for (const [key, value] of Object.entries(tokens.radii))
          values[`radius-${key}`] = `${value}px`;
        for (const value of tokens.spacing)
          values[`space-${value / 4}`] = `${value}px`;
        for (const key of ['fast', 'base', 'slow'] as const)
          values[`duration-${key}`] = `${tokens.motion[key]}ms`;
        for (const [key, glass] of Object.entries(tokens.glass)) {
          values[`glass-${key}-opacity`] = String(
            glass[mode as 'light' | 'dark'],
          );
          values[`blur-${key}`] = `${glass.blur}px`;
        }
        const rgb = (hex: string) =>
          hex
            .slice(1)
            .match(/../g)!
            .map((value) => parseInt(value, 16))
            .join(', ');
        for (const [key, glass] of Object.entries(tokens.glass)) {
          const suffix =
            key === 'surface' ? '' : key === 'subtle' ? '-muted' : '-elevated';
          values[`surface${suffix}`] =
            `rgba(${rgb(theme.surface)}, ${glass[mode as 'light' | 'dark']})`;
        }
        values['blur-sm'] = `${tokens.glass.subtle.blur}px`;
        values['blur-md'] = `${tokens.glass.surface.blur}px`;
        values['blur-lg'] = `${tokens.glass.elevated.blur}px`;
        const shadow = tokens.shadows[mode as 'light' | 'dark'];
        values['shadow-md'] =
          `${shadow.offsetX}px ${shadow.offsetY}px ${shadow.blur}px ${shadow.spread}px rgba(${rgb(shadow.color)}, ${shadow.opacity})`;
        for (const [key, size] of Object.entries(tokens.typography.sizes))
          values[`type-${key}`] = `${size}px`;
        values['ease'] = `cubic-bezier(${tokens.motion.easing.join(', ')})`;
        values['touch-target'] = `${tokens.states.touchTarget}px`;
        values['focus-width'] = `${tokens.states.focusWidth}px`;
        values['focus-offset'] = `${tokens.states.focusOffset}px`;
        return `${mode === 'light' ? ':root' : '.dark'} {${mode === 'light' ? globals : ''}\n${Object.entries(
          values,
        )
          .map(([key, value]) => `  --deone-${key}: ${value};`)
          .join('\n')}\n}`;
      })
      .join('\n') +
    `\n@theme { --breakpoint-md: ${tokens.breakpoints.tablet / 16}rem; --breakpoint-xl: ${tokens.breakpoints.desktop / 16}rem; }\n`
  );
}
