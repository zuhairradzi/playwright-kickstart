import { test, expect } from '@playwright/test';

/**
 * Test 2: Failed login.
 * A wrong password shows an error message.
 * When your steps are done, change test.fixme to test, then run: npm test
 */
test('failed login: a wrong password shows an error', async ({ page }) => {
  await page.goto('/');

  // TODO 1: Type "standard_user" into the Username box.

  // TODO 2: Type a wrong password, for example "wrong_password".

  // TODO 3: Click the Login button.

  // TODO 4: Check this error text is visible:
  // "Username and password do not match any user in this service"
  // Hint: page.getByText('...')
  await expect(page.getByText('Username and password do not match any user in this service')).toBeVisible();
  await expect(page).not.toHaveURL(/inventory\.html/);

  // TODO 5: Check we did NOT go to the products page.
  // Hint: await expect(page).not.toHaveURL(/inventory\.html/);
});
