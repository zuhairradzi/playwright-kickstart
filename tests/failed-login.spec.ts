import { test, expect } from '@playwright/test';

/**
 * Test 2: Failed login.
 * A wrong password shows an error message.
 */
test('failed login: a wrong password shows an error', async ({ page }) => {
  await page.goto('/');

  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('wrong_password');
  await page.getByRole('button', { name: 'Login' }).click();

  // We see the error and stay on the login page.
  await expect(
    page.getByText('Username and password do not match any user in this service'),
  ).toBeVisible();
  await expect(page).not.toHaveURL(/inventory\.html/);
});
