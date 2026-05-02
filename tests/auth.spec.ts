import { test, expect } from '@playwright/test';

test.describe('Authentication Flow UI', () => {
  test('should load the login page', async ({ page }) => {
    await page.goto('/login');
    // Assuming there's a heading or button with "Log in" or similar
    await expect(page.locator('body')).toContainText(/Log in/i);
    
    // Check for email and password inputs
    const emailInput = page.getByRole('textbox', { name: /email/i }).first().or(page.locator('input[type="email"]'));
    const passwordInput = page.getByRole('textbox', { name: /password/i }).first().or(page.locator('input[type="password"]'));
    
    await expect(emailInput).toBeVisible();
    await expect(passwordInput).toBeVisible();
  });

  test('should load the signup page', async ({ page }) => {
    await page.goto('/signup');
    // Assuming there's a heading with "Sign up" or "Create an account"
    await expect(page.locator('body')).toContainText(/Sign up|Create account|Create an account/i);
  });
});
