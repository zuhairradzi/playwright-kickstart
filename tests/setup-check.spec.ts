import { test, expect } from '@playwright/test';

/**
 * Setup check.
 * Run this once after you install everything: npm run setup-check
 * If it passes (green), your Node.js, Playwright and browser are all working.
 */
test('setup check: saucedemo.com opens and shows the right title', async ({ page }) => {
  // Open the home page. baseURL in playwright.config.ts fills in the address.
  await page.goto('/');

  // The browser tab title should be "Swag Labs".
  await expect(page).toHaveTitle('Swag Labs');
});
test('make sure the login page is visible', async ({ page }) => {
  // Open the home page. baseURL in playwright.config.ts fills in the address.
  await page.goto('/');
  await expect(page.getByRole('button',{ name: 'Login' })).toBeVisible();
});
