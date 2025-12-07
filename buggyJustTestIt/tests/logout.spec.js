import { test, expect } from '@playwright/test';    

test('test logout case', async ({ page }) => {
  await page.context().clearCookies();

  // login steps
  await page.goto('https://buggy.justtestit.org/');
  await page.getByRole('textbox', { name: 'Login' }).click();
  await page.getByRole('textbox', { name: 'Login' }).fill('TestingBuggy');
  await page.locator('input[name="password"]').click();
  await page.locator('input[name="password"]').fill('Test@123');
  await page.getByRole('button', { name: 'Login' }).click();

  // logout steps
  await page.getByRole('link', { name: 'Logout' }).click();
  await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();
});