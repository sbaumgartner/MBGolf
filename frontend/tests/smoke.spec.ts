import { test, expect } from '@playwright/test';

test.describe('Smoke Tests', () => {
  test('should load the application without crashing', async ({ page }) => {
    await page.goto('/');
    
    // Should not show any JavaScript errors
    const errors: string[] = [];
    page.on('pageerror', (error) => {
      errors.push(error.message);
    });
    
    // Wait a bit for the app to load
    await page.waitForTimeout(2000);
    
    // Should not have any console errors
    expect(errors).toHaveLength(0);
    
    // Should have a title
    await expect(page).toHaveTitle(/MBGolfers|Vite/);
  });

  test('should have basic HTML structure', async ({ page }) => {
    await page.goto('/');
    
    // Should have a root element
    const root = page.locator('#root');
    await expect(root).toBeVisible();
    
    // Should have some content (even if it's loading)
    const hasContent = await root.textContent();
    expect(hasContent).toBeTruthy();
  });

  test('should be responsive', async ({ page }) => {
    // Test mobile viewport
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto('/');
    
    const root = page.locator('#root');
    await expect(root).toBeVisible();
    
    // Test desktop viewport
    await page.setViewportSize({ width: 1920, height: 1080 });
    await page.reload();
    
    await expect(root).toBeVisible();
  });

  test('should handle navigation', async ({ page }) => {
    await page.goto('/');
    
    // Try navigating to different routes
    await page.goto('/login');
    await expect(page).toHaveURL('/login');
    
    await page.goto('/dashboard');
    // This might redirect to login, which is expected behavior
    const currentUrl = page.url();
    expect(currentUrl).toMatch(/(login|dashboard)/);
  });
});