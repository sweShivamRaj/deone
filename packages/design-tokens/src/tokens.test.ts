import { test } from 'node:test';
import assert from 'node:assert/strict';
import { tokens } from './index.ts';
const luminance = (hex: string) => {
  const rgb = hex
    .slice(1)
    .match(/../g)!
    .map((value) => {
      const n = parseInt(value, 16) / 255;
      return n <= 0.04045 ? n / 12.92 : ((n + 0.055) / 1.055) ** 2.4;
    });
  return rgb[0]! * 0.2126 + rgb[1]! * 0.7152 + rgb[2]! * 0.0722;
};
const contrast = (a: string, b: string) => {
  const x = luminance(a),
    y = luminance(b);
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
};
test('readable semantic text on both canvas and opaque surface', () => {
  for (const theme of Object.values(tokens.themes)) {
    for (const key of [
      'text',
      'secondary',
      'muted',
      'success',
      'warning',
      'error',
      'info',
    ] as const) {
      for (const bg of [theme.bg, theme.surface])
        assert.ok(contrast(theme[key], bg) >= 4.5, `${key} on ${bg}`);
    }
    assert.ok(contrast('#FFFFFF', theme.primary) >= 4.5);
  }
});
test('tokens serialize without platform runtime dependencies', () => {
  assert.deepEqual(JSON.parse(JSON.stringify(tokens)), tokens);
  assert.equal(tokens.states.touchTarget, 48);
  assert.ok(tokens.breakpoints.tablet < tokens.breakpoints.desktop);
});
