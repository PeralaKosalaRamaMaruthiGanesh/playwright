import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test('Invalid login shows error and required messages', async ({ page }) => {
  const url = 'https://rahulshettyacademy.com/client/'; 
  const loginPage = new LoginPage(page);

  await loginPage.launchURL(url);

  await loginPage.loginIntoApplication('invalidUser@example.com', 'wrongPassword');

  await expect(loginPage.errorMessage).toHaveText(/Invalid credentials|invalid/i);
  await expect(loginPage.emailRequired).toBeVisible();
});
