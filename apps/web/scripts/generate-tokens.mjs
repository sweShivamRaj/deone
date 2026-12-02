import { writeFileSync } from 'node:fs';
import { generateCssTokens } from '../src/theme/css-tokens.ts';
writeFileSync(
  new URL('../src/tokens.css', import.meta.url),
  '/* Generated from @deone/design-tokens. Do not edit. */\n' +
    generateCssTokens(),
);
