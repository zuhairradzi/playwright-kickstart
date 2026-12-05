import { test, expect } from '@playwright/test';

/**
 * Test 3: Add to cart.
 * A user adds an item and the cart shows 1.
 */
test('add to cart: the cart shows 1 item', async ({ page }) => {
  // Log in first.
  await page.goto('/');
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page).toHaveURL(/inventory\.html/);

  // Every product has its own "Add to cart" button.
  // So we pick the Backpack card first, then the button inside it.
  const backpack = page.locator('.inventory_item').filter({ hasText: 'Sauce Labs Backpack' });
  await backpack.getByRole('button', { name: 'Add to cart' }).click();

  // The button changes to "Remove" and the cart badge shows 1.
  await expect(backpack.getByRole('button', { name: 'Remove' })).toBeVisible();
  await expect(page.locator('.shopping_cart_badge')).toHaveText('1');

  // Open the cart and check the Backpack is there.
  await page.locator('.shopping_cart_link').click();
  await expect(page).toHaveURL(/cart\.html/);
  await expect(page.getByText('Sauce Labs Backpack')).toBeVisible();
});
