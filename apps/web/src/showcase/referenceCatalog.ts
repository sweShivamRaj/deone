import { tokens } from '@deone/design-tokens';
export { BRAND_ASSETS } from '../components/brand';
export { generateCssTokens } from '../theme/css-tokens';
export interface ColorToken {
  name: string;
  token: string;
  hex: string;
  darkHex?: string;
  usage: string;
  contrastNote: string;
}
const color = (name: string, hex: string, darkHex = hex): ColorToken => ({
  name,
  token: name,
  hex,
  darkHex,
  usage: name,
  contrastNote: 'See verified pairings in docs',
});
export const DEONE_TOKENS = {
  colors: {
    brand: Object.entries(tokens.brand).map(([name, value]) =>
      color(name, value),
    ),
    surfaces: (
      [
        'bg',
        'subtle',
        'text',
        'secondary',
        'muted',
        'surface',
        'border',
      ] as const
    ).map((key) =>
      color(key, tokens.themes.light[key], tokens.themes.dark[key]),
    ),
    semantic: (['success', 'warning', 'error', 'info'] as const).map((key) =>
      color(key, tokens.themes.light[key], tokens.themes.dark[key]),
    ),
  },
  typography: Object.entries(tokens.typography.sizes).map(([name, size]) => ({
    name,
    token: `type.${name}`,
    font:
      name === 'body' || name === 'small' || name === 'caption'
        ? tokens.typography.bodyFamily
        : tokens.typography.headingFamily,
    size: `${size}px`,
    lineHeight: String(tokens.typography.lineHeights.body),
    weight: String(
      name === 'body'
        ? tokens.typography.weights.regular
        : tokens.typography.weights.semibold,
    ),
    tracking: '0em',
    sample: name === 'timer' ? '24:59' : 'Today’s activities',
    tabular: name === 'timer' || name === 'metric',
  })),
  spacing: tokens.spacing.map((px) => ({
    token: `space-${px / 4}`,
    px,
    rem: `${px / 16}rem`,
    role: '4px spacing scale',
  })),
  radii: Object.entries(tokens.radii).map(([name, value]) => ({
    token: `radius-${name}`,
    value: `${value}px`,
    usage: name,
  })),
  glass: Object.entries(tokens.glass).map(([name, value]) => ({
    token: `glass.${name}`,
    blur: `${value.blur}px`,
    lightBg: `${value.light * 100}%`,
    darkBg: `${value.dark * 100}%`,
    usage: `${name} translucent surface`,
  })),
  shadows: Object.entries(tokens.shadows).map(([name, value]) => ({
    token: `shadow.${name}`,
    usage: `${name} elevation`,
    light: `${value.offsetX}px ${value.offsetY}px ${value.blur}px ${value.spread}px; ${value.opacity} opacity`,
  })),
  motion: (['fast', 'base', 'slow'] as const).map((name) => ({
    token: `duration.${name}`,
    value: `${tokens.motion[name]}ms`,
    usage: 'Disabled for reduced motion',
  })),
  breakpoints: [
    {
      token: 'bp.mobile',
      range: `0–${tokens.breakpoints.tablet - 1}px`,
      layout: 'Bottom navigation; single-column content',
    },
    {
      token: 'bp.tablet',
      range: `${tokens.breakpoints.tablet}–${tokens.breakpoints.desktop - 1}px`,
      layout: '80px navigation rail',
    },
    {
      token: 'bp.desktop',
      range: `${tokens.breakpoints.desktop}px+`,
      layout: 'Collapsible 256px sidebar',
    },
  ],
  states: Object.entries(tokens.states).map(([state, value]) => ({
    state,
    visual: String(value),
  })),
};
export function generateJsonTokens() {
  return JSON.stringify(tokens, null, 2);
}
