import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const sections = ['Brand', 'Style', 'UI Kit', 'Layout', 'Home', 'Tokens'];
async function navigate(page: import('@playwright/test').Page, index: number) {
  const mobile = (page.viewportSize()?.width ?? 0) < 768;
  const labels = [
    'Brand & Overview',
    'Foundations',
    'Components',
    'Responsive',
    'Sample Home',
    'Tokens & Export',
  ];
  if (mobile)
    await page
      .getByRole('navigation', { name: 'Mobile bottom navigation' })
      .getByRole('button', { name: sections[index], exact: true })
      .click();
  else await page.getByTitle(labels[index]!, { exact: true }).click();
}
for (const width of [320, 360, 390, 430, 768, 1024, 1440]) {
  test(`all sections fit ${width}px in both themes`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/design-system');
    for (const theme of ['light', 'dark']) {
      await page.evaluate((t) => {
        localStorage.setItem('deone-theme-preference', t);
      }, theme);
      await page.reload();
      for (let i = 0; i < 6; i++) {
        await navigate(page, i);
        await expect(page.locator('main')).toBeVisible();
        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth > innerWidth,
        );
        expect(overflow, `${theme} ${sections[i]} at ${width}`).toBe(false);
      }
    }
  });
}
test('theme persistence, system changes, reduced motion and original assets', async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: 'dark', reducedMotion: 'reduce' });
  await page.goto('/design-system');
  await expect(page.locator('html')).toHaveClass('dark');
  await page.emulateMedia({ colorScheme: 'light' });
  await expect(page.locator('html')).not.toHaveClass('dark');
  await page
    .getByRole('group', { name: 'Theme mode selector' })
    .getByRole('button', { name: 'Dark', exact: true })
    .click();
  await page.reload();
  await expect(page.locator('html')).toHaveClass('dark');
  expect(
    await page
      .locator('img')
      .evaluateAll((images) =>
        images.every((image) => image.complete && image.naturalWidth > 0),
      ),
  ).toBe(true);
  expect(
    await page
      .locator('body')
      .evaluate((element) => getComputedStyle(element).transitionDuration),
  ).toBe('0s');
});
test('component interactions, native selection and modal keyboard behavior', async ({
  page,
}) => {
  await page.goto('/design-system');
  await navigate(page, 2);
  const check = page.getByRole('checkbox').first();
  const before = await check.isChecked();
  await check.check({ force: true });
  if (before) await check.uncheck({ force: true });
  const toggle = page.getByRole('switch').first();
  const value = await toggle.getAttribute('aria-checked');
  await toggle.click();
  await expect(toggle).toHaveAttribute(
    'aria-checked',
    value === 'true' ? 'false' : 'true',
  );
  await page.locator('select').first().selectOption({ index: 1 });
  await navigate(page, 4);
  await page.getByRole('button', { name: 'Start Fullscreen Timer' }).click();
  await expect(page.getByRole('dialog')).toBeVisible();
  for (let i = 0; i < 12; i++) {
    await page.keyboard.press('Tab');
    expect(
      await page.evaluate(() => !!document.activeElement?.closest('dialog')),
    ).toBe(true);
  }
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await expect(
    page.getByRole('button', { name: 'Start Fullscreen Timer' }),
  ).toBeFocused();
});
test('axe accessibility on all sections in both themes', async ({ page }) => {
  test.setTimeout(60000);
  await page.goto('/design-system');
  for (const theme of ['light', 'dark']) {
    await page.evaluate(
      (t) => localStorage.setItem('deone-theme-preference', t),
      theme,
    );
    await page.reload();
    for (let i = 0; i < 6; i++) {
      await navigate(page, i);
      const results = await new AxeBuilder({ page }).analyze();
      expect(
        results.violations.map((v) => ({
          id: v.id,
          nodes: v.nodes.map((n) => n.target),
        })),
        `${theme} ${sections[i]}`,
      ).toEqual([]);
    }
  }
});

test('narrow calendar, tracker and sample card interactions', async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 900 });
  await page.goto('/design-system');
  await navigate(page, 2);
  const calendar = page.getByRole('combobox', { name: 'Choose date' });
  await expect(calendar).toBeVisible();
  await calendar.selectOption('15');
  await expect(calendar).toHaveValue('15');
  const box = await calendar.boundingBox();
  expect(box!.height).toBeGreaterThanOrEqual(48);
  const region = page.getByRole('region', {
    name: 'Monthly activity tracker, scroll horizontally',
  });
  expect(await region.evaluate((el) => el.scrollWidth > el.clientWidth)).toBe(
    true,
  );
  const cell = page.getByRole('button', {
    name: 'Morning walk, December 1: complete',
    exact: true,
  });
  await cell.click();
  await expect(
    page.getByRole('button', {
      name: 'Morning walk, December 1: empty',
      exact: true,
    }),
  ).toHaveAttribute('aria-pressed', 'false');
  await navigate(page, 4);
  const task = page.getByRole('button', {
    name: /Prepare product walkthrough/,
  });
  await task.click();
  await expect(task).toHaveAttribute('aria-pressed', 'true');
  await page.getByRole('button', { name: 'Increase Daily Hydration' }).click();
  await expect(
    page.getByText('2.25 / 2.5 L', { exact: true }).first(),
  ).toBeVisible();
  await page.getByRole('button', { name: 'Deep Focus', exact: true }).click();
  await expect(page.getByRole('dialog')).toBeVisible();
  expect(
    await page
      .getByRole('dialog')
      .evaluate((el) => el.scrollWidth <= el.clientWidth),
  ).toBe(true);
  expect(
    (await new AxeBuilder({ page }).analyze()).violations.map((v) => v.id),
  ).toEqual([]);
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toHaveCount(0);
});

test('storage denial remains usable and desktop sidebar collapses', async ({
  page,
}) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, 'localStorage', {
      get() {
        throw new Error('Storage blocked');
      },
    });
  });
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/design-system');
  await page
    .getByRole('group', { name: 'Theme mode selector' })
    .getByRole('button', { name: 'Dark', exact: true })
    .click();
  await expect(page.locator('html')).toHaveClass('dark');
  await page
    .getByRole('button', { name: 'Collapse sidebar', exact: true })
    .click();
  await expect(
    page.getByRole('button', { name: 'Expand sidebar', exact: true }),
  ).toBeVisible();
  await page.getByRole('button', { name: 'Sample Home', exact: true }).click();
  await expect(
    page.getByRole('heading', { name: 'Good morning, Maya' }),
  ).toBeVisible();
});

test('mobile accessibility and keyboard modal at 320px', async ({ page }) => {
  test.setTimeout(60000);
  await page.setViewportSize({ width: 320, height: 740 });
  await page.goto('/design-system');
  for (const theme of ['light', 'dark']) {
    await page.evaluate(
      (t) => localStorage.setItem('deone-theme-preference', t),
      theme,
    );
    await page.reload();
    for (let i = 0; i < 6; i++) {
      await navigate(page, i);
      const results = await new AxeBuilder({ page }).analyze();
      expect(
        results.violations.map((v) => ({
          id: v.id,
          nodes: v.nodes.map((n) => n.target),
        })),
        theme + ' ' + sections[i],
      ).toEqual([]);
    }
  }
  await navigate(page, 2);
  await page
    .getByRole('button', { name: 'Open Modal Preview', exact: true })
    .click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.keyboard.press('Shift+Tab');
  expect(
    await page.evaluate(() => !!document.activeElement?.closest('dialog')),
  ).toBe(true);
  await page.keyboard.press('Escape');
  await expect(
    page.getByRole('button', { name: 'Open Modal Preview', exact: true }),
  ).toBeFocused();
});
