import { test, expect } from '@playwright/test';

/**
 * Test 1: Login.
 * A user logs in and sees the products page.
 */
test('login: a valid user sees the products page', async ({ page }) => {
  // Open the login page. baseURL in playwright.config.ts fills in the address.
  await page.goto('/');

  // A password box has no role, so we find both boxes by their placeholder text.
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');

  // getByRole: find the button the way a user sees it.
  await page.getByRole('button', { name: 'Login' }).click();

  // We land on the products page. No sleep needed: expect waits for it.
  await expect(page).toHaveURL(/inventory\.html/);
  await expect(page.getByText('Products', { exact: true })).toBeVisible();
});
