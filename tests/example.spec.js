// @ts-check
import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('https://www.ttu.edu/');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Texas Tech University | Texas Tech/);
});

test('get started link', async ({ page }) => {
  await page.goto('https://www.depts.ttu.edu/ads/');

  // Click the get started link.
  await page.getByRole('link', { name: 'Reach out to ADS' }).click();
  
});
