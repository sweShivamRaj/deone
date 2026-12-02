import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import {
  CircularProgress,
  DeoneInput,
  DeoneButton,
  LinearProgress,
  DeoneSelect,
} from './Primitives';

describe('reusable UI contracts', () => {
  it('clamps invalid and out-of-range progress', () => {
    for (const [value, expected] of [
      [NaN, 0],
      [-8, 0],
      [120, 100],
      [42, 42],
    ]) {
      const html = renderToStaticMarkup(
        <LinearProgress value={value!} label="Reading" />,
      );
      expect(html).toContain(`aria-valuenow="${expected}"`);
      expect(html).toContain('aria-label="Reading"');
    }
  });
  it('allocates unique input and SVG identifiers in repeated cards', () => {
    const html = renderToStaticMarkup(
      <>
        <DeoneInput label="Title" errorText="Required" />
        <DeoneInput label="Title" />
        <CircularProgress value={25} />
        <CircularProgress value={50} />
      </>,
    );
    const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]);
    expect(new Set(ids).size).toBe(ids.length);
    expect(html).toContain('aria-invalid="true"');
    expect(html).toContain('aria-describedby=');
  });
  it('defaults actions to non-submit buttons and preserves disabled state', () => {
    expect(
      renderToStaticMarkup(<DeoneButton disabled>Save</DeoneButton>),
    ).toMatch(/type="button" disabled/);
  });
  it('uses a labelled native select for built-in keyboard navigation', () => {
    const html = renderToStaticMarkup(
      <DeoneSelect
        label="Cadence"
        value="daily"
        onChange={() => {}}
        options={[{ value: 'daily', label: 'Daily' }]}
      />,
    );
    expect(html).toContain('<select');
    expect(html).toContain('<label for=');
    expect(html).toContain('selected=""');
  });
});
