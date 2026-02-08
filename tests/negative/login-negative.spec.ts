import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';

test('Negative Login: show error message for invalid credentials', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto();
  await loginPage.login('invalid_user', 'wrong_password');

  await expect(loginPage.getErrorMessage()).toBeVisible();
  await expect(loginPage.getErrorMessage()).toHaveText(
    'Epic sadface: Username and password do not match any user in this service'
  );
});
