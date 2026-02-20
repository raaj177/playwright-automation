import { test, expect } from '@playwright/test';

// test('has title', async ({ page }) => {
//   await page.goto('https://playwright.dev/');

//   // Expect a title "to contain" a substring.
//   await expect(page).toHaveTitle(/Playwright/);
// });

// test('get started link', async ({ page }) => {
//   await page.goto('https://playwright.dev/');

//   // Click the get started link.
//   await page.getByRole('link', { name: 'Get started' }).click();

//   // Expects page to have a heading with the name of Installation.
//   await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
// });

test('Login_Logout', async ({ page }) => {
  await page.goto('https://qa-rms.regenesys.digital/student/auth/login/');
  await page.getByText('Login With Username & Password').click();
  await page.getByRole('textbox', { name: 'Email Address or User Name' }).fill('reg1534921');
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill('reg1534921');
  await page.getByRole('button', { name: 'Log In' }).click();
  // Wait for the Close button (with CloseIcon SVG) to be visible and click it
  await expect(page.locator('button:has([data-testid="CloseIcon"])')).toBeVisible();
  await page.locator('button:has([data-testid="CloseIcon"])').click();
  await page.getByRole('link', { name: 'My Applications' }).click();
  await page.locator('.MuiBackdrop-root').click();
  await page.getByRole('banner').getByText('Test data').click();
  await page.getByRole('menuitem', { name: 'Logout' }).click();
});

// test('Login_Logout_Using_Test_Data', async ({ page }) => {
//   // Use URL from data file
//   await page.goto('https://qa-rms.regenesys.digital/student/auth/login/');

//   await page.getByText('Login With Username & Password').click();

//   // Use username from data file
//   await page.getByRole('textbox', { name: 'Email Address or User Name' })
//     .fill('reg1534921');

//   await page.getByRole('textbox', { name: 'Password' }).click();

//   // Use password from data file
//   await page.getByRole('textbox', { name: 'Password' })
//     .fill('reg1534921');

//   await page.getByRole('button', { name: 'Log In' }).click();

//   // Wait for popup close button
//   await expect(page.locator('button:has([data-testid="CloseIcon"])')).toBeVisible();
//   await page.locator('button:has([data-testid="CloseIcon"])').click();

//   await page.getByRole('link', { name: 'My Applications' }).click();
//   await page.locator('.MuiBackdrop-root').click();

//   await page.getByRole('banner').getByText('Test data').click();

//   await page.getByRole('menuitem', { name: 'Logout' }).click();
// });