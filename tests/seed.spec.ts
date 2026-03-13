import { test, expect } from '@playwright/test';

test.describe('Seed tests', () => {
  test('should load the login page', async ({ page }) => {
    await page.goto('/');

    // Basic sanity check - this is the Saucedemo login page.
    await expect(page).toHaveTitle(/Swag Labs/);
    await expect(page.locator('#user-name')).toBeVisible();
  });
});
