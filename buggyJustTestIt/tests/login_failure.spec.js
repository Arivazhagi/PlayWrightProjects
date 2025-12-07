import { test, expect } from '@playwright/test';    

test('test login failure case', async ({ page }) => {
  await page.context().clearCookies();
  await page.goto('https://buggy.justtestit.org/');
  await page.getByRole('textbox', { name: 'Login' }).click();
  await page.getByRole('textbox', { name: 'Login' }).fill('TestingBuggy');
  await page.locator('input[name="password"]').click();
  await page.locator('input[name="password"]').fill('Test123');
  await page.getByRole('button', { name: 'Login' }).click();
  await expect (page.getByText('Invalid username/password')).toBeVisible();
});