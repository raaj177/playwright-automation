import { test, expect } from '@playwright/test';
import { loginData } from '../test-data/loginData';

test.only('Login_Logout00', async ({ page }) => {
  await page.goto(loginData.url);

  await page.getByText('Login With Username & Password').click();

  await page.getByRole('textbox', { name: 'Email Address or User Name' })
    .fill(loginData.username);

  await page.getByRole('textbox', { name: 'Password' })
    .fill(loginData.password);

  await page.getByRole('button', { name: 'Log In' }).click();

  await expect(page.locator('button:has([data-testid="CloseIcon"])')).toBeVisible();
  await page.locator('button:has([data-testid="CloseIcon"])').click();

  await page.getByRole('link', { name: 'My Applications' }).click();
  await page.locator('.MuiBackdrop-root').click();

  await page.getByRole('banner').getByText(loginData.expectedUser).click();
  await page.getByRole('menuitem', { name: 'Logout' }).click();
});
