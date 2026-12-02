import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
for (const width of [320, 360, 390, 430, 768, 1024, 1280, 1440, 1920]) {
  test('workspace at ' + width + 'px', async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto('/');
    await expect(page).toHaveTitle('Home · deone');
    await expect(page.getByRole('heading', { name: /Good / })).toBeVisible();
    const nav = page.getByRole('navigation', { name: 'Workspace' });
    await nav.getByRole('link', { name: 'Tracker', exact: true }).click();
    await expect(nav.getByRole('link', { name: 'Tracker' })).toHaveAttribute(
      'aria-current',
      'page',
    );
    if (width < 768)
      await nav.getByRole('button', { name: 'More destinations' }).click();
    await page.getByRole('link', { name: 'Calendar', exact: true }).click();
    await expect(page).toHaveTitle('Calendar · deone');
    await page.reload();
    await expect(
      page.getByRole('heading', { name: 'Calendar', exact: true }),
    ).toBeVisible();
    await page.goBack();
    await expect(page).toHaveTitle('Tracker · deone');
    await page.goForward();
    await expect(page).toHaveTitle('Calendar · deone');
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
    await page.getByRole('button', { name: 'Add Activity' }).click();
    await expect(page.getByRole('dialog')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(
      page.getByRole('button', { name: 'Add Activity' }),
    ).toBeFocused();
  });
}
test('preferences, deep links and unknown routes', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/settings');
  await page.locator('main select').selectOption('dark');
  await page.getByRole('button', { name: 'Collapse sidebar' }).click();
  await page.reload();
  await expect(page.locator('html')).toHaveClass('dark');
  await expect(
    page.getByRole('button', { name: 'Expand sidebar' }),
  ).toBeVisible();
  for (const [path, title] of [
    ['/activities', 'Activities'],
    ['/goals', 'Goals'],
    ['/analytics', 'Analytics'],
    ['/profile', 'Profile'],
    ['/focus', 'Focus'],
    ['/focus/timer', 'Fullscreen Timer'],
    ['/focus/deep', 'Deep Focus'],
    ['/unknown', 'Page not found'],
  ]) {
    await page.goto(path!);
    await expect(page).toHaveTitle(title + ' · deone');
    if (path!.startsWith('/focus/'))
      await expect(page.getByRole('navigation')).toHaveCount(0);
  }
  await page.getByRole('link', { name: 'Return Home' }).click();
  await expect(page).toHaveTitle('Home · deone');
});
test('shell accessibility and calendar navigation', async ({ page }) => {
  for (const width of [320, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    await page.getByRole('button', { name: 'Next day' }).click();
    await page.getByRole('button', { name: 'Today', exact: true }).click();
    for (const theme of ['light', 'dark'] as const) {
      await page.emulateMedia({ colorScheme: theme });
      expect(
        (await new AxeBuilder({ page }).analyze()).violations.map((v) => v.id),
      ).toEqual([]);
    }
  }
});
