import { test, expect } from '@playwright/test';
import { RETIRED_GAME_IDS } from '../lib/registry/gameOverrides';

/**
 * Games retired in code (duplicates and decks unsuited to ages 2–10) are no longer
 * listed, but an old link or bookmark must land on a friendly notice, not on the game.
 */
test.describe('Retired games', () => {
  for (const id of RETIRED_GAME_IDS) {
    test(`${id} shows the "not available" notice`, async ({ page }) => {
      const response = await page.goto(`/games/${id}`);
      expect(response?.status()).not.toBe(500);
      await expect(page.getByRole('heading', { level: 1, name: 'המשחק הזה לא זמין כרגע' })).toBeVisible();
      await expect(page.getByRole('link', { name: /לכל המשחקים/ })).toBeVisible();
    });
  }

  test('the home page does not list them', async ({ page }) => {
    // Skip the splash and the first-visit onboarding modal, which would block the tab click.
    await page.addInitScript(() => {
      sessionStorage.setItem('hasVisited', '1');
      localStorage.setItem('gfk_onboarded', 'true');
    });
    await page.goto('/');
    await page.getByRole('tab', { name: /כל המשחקים/ }).click();
    await expect(page.locator('a[href="/games/snake"]').first()).toBeAttached();
    for (const id of RETIRED_GAME_IDS) {
      await expect(page.locator(`a[href="/games/${id}"]`)).toHaveCount(0);
    }
  });
});
