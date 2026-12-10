import { test, expect } from '@playwright/test';

/**
 * Test 1: Login.
 * A user logs in and sees the products page.
 * When your steps are done, change test.fixme to test, then run: npm test
 * (test.fixme means "skip this test for now".)
 */
test('login: a valid user sees the products page', async ({ page }) => {
  // Open the login page. baseURL in playwright.config.ts fills in the address.
  await page.goto('/');

  await page.getByPlaceholder('Username').fill('standard_user');

  // TODO 1: Type "standard_user" into the Username box.
  // Hint: page.getByPlaceholder('Username').fill(...)
  // (A password box has no role, so we find both boxes by their placeholder text.)

  await page.getByPlaceholder('Password').fill('secret_sauce');
  // TODO 2: Type "secret_sauce" into the Password box.
  await page.getByRole('button', { name: 'Login' }).click();
  // TODO 3: Click the Login button. Use getByRole.
  // Hint: page.getByRole('button', { name: 'Login' })
  await expect(page).toHaveURL(/inventory\.html/);

  // TODO 4: Check the address now has "inventory.html".
  // Hint: await expect(page).toHaveURL(/inventory\.html/);
  await expect(page.getByText('Products', { exact: true })).toBeVisible();

  // TODO 5: Check the "Products" heading is visible.
  // Hint: page.getByText('Products', { exact: true })

  // Remember: put await in front of every page action and every expect.
});
