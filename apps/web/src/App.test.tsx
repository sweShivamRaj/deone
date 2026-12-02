import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { FoundationScreen as App } from './FoundationScreen';

describe('Phase 01 development screen', () => {
  it('renders the product name and foundation status in a main landmark', () => {
    const html = renderToStaticMarkup(<App />);
    expect(html).toMatch(/^<main\b/);
    expect(html).toMatch(/<h1\b[^>]*>deone<\/h1>/);
    expect(html).toContain('Phase 01 — Technical Foundation Ready');
  });
});
