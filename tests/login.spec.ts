import { test, expect } from '@playwright/test';

test('Asana demo login', async ({ page }) => {

  // Navigate to application
  await page.goto('https://create-asana-like-pr-39y5.bolt.host/');

  // Verify application loaded
  await expect(page).toHaveURL(/create-asana-like-pr-39y5/);

  // Inspect the login page
  await expect(page.locator('body')).toBeVisible();

});