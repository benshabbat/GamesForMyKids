import { test, expect } from '@playwright/test';

test.describe('Animals game', () => {
  test('menu page loads with title', async ({ page }) => {
    await page.goto('/games/animals');
    // The start screen's own heading — the loading screen before it also names the
    // game ("בעלי חיים"), so plain text matching would pass before the menu loads.
    await expect(page.getByRole('heading', { level: 1, name: /משחק חיות/ })).toBeVisible({ timeout: 10_000 });
  });

  test('shows start screen with difficulty and start buttons', async ({ page }) => {
    await page.goto('/games/animals');
    // Look for the start screen's own buttons, not a count of any buttons: a count taken
    // while the loading screen hands over to the start screen can see either one.
    await expect(page.getByRole('button', { name: /בואו נתחיל לשחק/ })).toBeVisible({ timeout: 10_000 });
    for (const level of ['קל', 'בינוני', 'קשה']) {
      await expect(page.getByRole('button', { name: level, exact: true })).toBeVisible();
    }
  });

  test('clicking start begins the game and hides the start screen', async ({ page }) => {
    await page.goto('/games/animals');
    const startBtn = page.getByRole('button', { name: /בואו נתחיל לשחק/i });
    await startBtn.waitFor({ state: 'visible', timeout: 10_000 });
    await startBtn.click();
    // Start screen is replaced by the game challenge
    await expect(startBtn).not.toBeVisible({ timeout: 5_000 });
  });
});
