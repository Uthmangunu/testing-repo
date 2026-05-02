import { test, expect } from '@playwright/test';

test.describe('MustPass Landing Page UI', () => {
  test('should load the homepage and display the outcome-driven headline', async ({ page }) => {
    // Navigate to the local instance
    await page.goto('/');

    // Verify the page title
    await expect(page).toHaveTitle(/MustPass/);

    // Verify the main headline
    const mainHeading = page.locator('h1');
    await expect(mainHeading).toContainText('Learn 2x Faster');
    await expect(mainHeading).toContainText('WAEC & JAMB');
  });

  test('should allow interaction with the How It Works tabs', async ({ page }) => {
    await page.goto('/');

    // Initially, the Diagnose tab should be active
    const diagnoseHeading = page.locator('h3', { hasText: 'Answer 5 Quick Questions' });
    await expect(diagnoseHeading).toBeVisible();

    // Click the second tab "Bite-Sized Study"
    const studyTab = page.locator('button', { hasText: 'Bite-Sized Study' });
    await studyTab.click();

    // Verify the content changed to the study section
    const studyHeading = page.locator('h3', { hasText: 'Learn Without the Boredom' });
    await expect(studyHeading).toBeVisible();

    // Click the third tab "Exam-Style Drills"
    const drillsTab = page.locator('button', { hasText: 'Exam-Style Drills' });
    await drillsTab.click();

    // Verify the content changed to the drills section
    const drillsHeading = page.locator('h3', { hasText: 'Smash the Real Exams' });
    await expect(drillsHeading).toBeVisible();
  });

  test('should have working CTA buttons', async ({ page }) => {
    await page.goto('/');

    // Check Start Free Diagnostic button
    const startDiagnosticBtn = page.locator('a', { hasText: 'Start Free Diagnostic' }).first();
    await expect(startDiagnosticBtn).toBeVisible();
    await expect(startDiagnosticBtn).toHaveAttribute('href', '/diagnostic');

    // Check Log In button
    const loginBtn = page.locator('a', { hasText: 'Log in' }).first();
    await expect(loginBtn).toBeVisible();
    await expect(loginBtn).toHaveAttribute('href', '/login');
  });
});
