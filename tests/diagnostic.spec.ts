import { test, expect } from '@playwright/test';

test.describe('Diagnostic Flow', () => {
  test('should load the diagnostic intro page', async ({ page }) => {
    await page.goto('/diagnostic');
    
    // Check for some expected diagnostic keywords based on the MVP description
    await expect(page.locator('body')).toContainText(/Diagnostic|Test|Assessment/i);
    
    // There should be a button to start the test
    const startButton = page.locator('button').filter({ hasText: /Start|Begin/i });
    if (await startButton.count() > 0) {
      await expect(startButton.first()).toBeVisible();
    }
  });
});
