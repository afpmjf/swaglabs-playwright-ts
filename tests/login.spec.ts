import { test, expect } from '@playwright/test';
import { LoginPage } from '../page-objects/login-page/login-page';
import { config } from '../data/environments';

/**
 * Negative login scenarios. These tests start from a clean, logged-out browser,
 * so they do not use the storage state prepared by the auth setup project.
 */
test.use({ storageState: { cookies: [], origins: [] } });

test.describe('Login validation', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('Locked out user cannot log in', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.login(config.users.lockedOut.username, config.users.lockedOut.password);

    await expect(page.locator('[data-test="error"]')).toHaveText(
      'Epic sadface: Sorry, this user has been locked out.'
    );
    await expect(page).not.toHaveURL(/inventory/);
  });

  test('Wrong password shows an error', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.login(config.users.standard.username, 'wrong_password');

    await expect(page.locator('[data-test="error"]')).toHaveText(
      'Epic sadface: Username and password do not match any user in this service'
    );
  });

  test('Username is required', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.clickLogin();

    await expect(page.locator('[data-test="error"]')).toHaveText(
      'Epic sadface: Username is required'
    );
  });

  test('Inventory page is not available without logging in', async ({ page }) => {
    await page.goto('/inventory.html');

    await expect(page.locator('[data-test="error"]')).toContainText(
      "You can only access '/inventory.html' when you are logged in."
    );
  });
});
