import { test, expect } from '@playwright/test';

test('test registration success case', async ({ page }) => {
  await page.context().clearCookies();
  
  const uniqueUsername = `TestingBuggy${Date.now()}`;
  
  await page.goto('https://buggy.justtestit.org/');
  await page.getByRole('link', { name: 'Register' }).click();
  await page.getByLabel('Login').click();
  await page.getByLabel('Login').fill(uniqueUsername);
  await page.getByRole('textbox', { name: 'First Name' }).click();
  await page.getByRole('textbox', { name: 'First Name' }).fill('Test');
  await page.getByRole('textbox', { name: 'Last Name' }).click();
  await page.getByRole('textbox', { name: 'Last Name' }).fill('Data');
  await page.getByRole('textbox', { name: 'Password', exact: true }).click();
  await page.getByRole('textbox', { name: 'Password', exact: true }).fill('Test@123');
  await page.getByRole('textbox', { name: 'Confirm Password' }).click();
  await page.getByRole('textbox', { name: 'Confirm Password' }).fill('Test@123');
  await page.getByRole('button', { name: 'Register' }).click();
  await expect(page.getByText('Registration is successful')).toBeVisible();
});