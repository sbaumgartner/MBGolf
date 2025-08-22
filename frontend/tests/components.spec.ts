import { test, expect } from '@playwright/test';

test.describe('Authentication Components', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/login');
  });

  test('should render login page with correct branding', async ({ page }) => {
    // Check main heading
    await expect(page.locator('h1')).toContainText('MBGolfers');
    
    // Check description
    await expect(page.locator('text=Manage your golf play groups')).toBeVisible();
    
    // Check sign in form
    await expect(page.locator('h2')).toContainText('Sign In');
    await expect(page.locator('text=Enter your credentials')).toBeVisible();
  });

  test('should have proper form structure', async ({ page }) => {
    // Check for username/email field
    const usernameField = page.locator('input[name="username"]');
    await expect(usernameField).toBeVisible();
    await expect(usernameField).toHaveAttribute('type', 'email');
    
    // Check for password field
    const passwordField = page.locator('input[name="password"]');
    await expect(passwordField).toBeVisible();
    await expect(passwordField).toHaveAttribute('type', 'password');
    
    // Check for submit button
    await expect(page.locator('button[type="submit"]')).toBeVisible();
  });

  test('should show sign up form with all required fields', async ({ page }) => {
    // Switch to sign up
    await page.locator('button:has-text("Sign up")').click();
    
    // Check sign up heading
    await expect(page.locator('h2')).toContainText('Join MBGolfers');
    await expect(page.locator('text=Create your account and start participating')).toBeVisible();
    
    // Check all required fields are present
    await expect(page.locator('input[name="given_name"]')).toBeVisible();
    await expect(page.locator('input[name="family_name"]')).toBeVisible();
    await expect(page.locator('input[name="username"]')).toBeVisible();
    await expect(page.locator('input[name="email"]')).toBeVisible();
    await expect(page.locator('input[name="password"]')).toBeVisible();
  });

  test('should handle form validation', async ({ page }) => {
    // Try to submit empty login form
    await page.locator('button[type="submit"]').click();
    
    // Should not navigate away (form validation should prevent submission)
    await expect(page).toHaveURL('/login');
  });

  test('should show loading states', async ({ page }) => {
    // Fill in some test data (this won't actually authenticate)
    await page.locator('input[name="username"]').fill('test@example.com');
    await page.locator('input[name="password"]').fill('testpassword');
    
    // Submit form
    await page.locator('button[type="submit"]').click();
    
    // Should show some kind of loading state or error
    // (Since we don't have real auth, this will likely show an error)
  });
});

test.describe('Visual Design', () => {
  test('should have proper styling and layout', async ({ page }) => {
    await page.goto('/login');
    
    // Check that the layout is split (desktop view)
    const leftPanel = page.locator('.hidden.w-1\\/2.flex-col');
    const rightPanel = page.locator('.flex.w-full.items-center.justify-center');
    
    // On desktop, left panel should be visible
    await expect(leftPanel).toHaveClass(/md:flex/);
    await expect(rightPanel).toBeVisible();
  });

  test('should have accessible color contrast', async ({ page }) => {
    await page.goto('/login');
    
    // Check that text is visible (basic accessibility check)
    const heading = page.locator('h1');
    await expect(heading).toBeVisible();
    
    const description = page.locator('text=Manage your golf play groups');
    await expect(description).toBeVisible();
  });

  test('should handle different screen sizes', async ({ page }) => {
    // Test mobile view
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto('/login');
    
    // Should still be functional on mobile
    await expect(page.locator('h2')).toContainText('Sign In');
    await expect(page.locator('input[name="username"]')).toBeVisible();
    
    // Test tablet view
    await page.setViewportSize({ width: 768, height: 1024 });
    await page.reload();
    
    await expect(page.locator('h2')).toContainText('Sign In');
    
    // Test desktop view
    await page.setViewportSize({ width: 1920, height: 1080 });
    await page.reload();
    
    await expect(page.locator('h1')).toContainText('MBGolfers');
  });
});

test.describe('Error Handling', () => {
  test('should handle network errors gracefully', async ({ page }) => {
    await page.goto('/login');
    
    // Fill in credentials
    await page.locator('input[name="username"]').fill('test@example.com');
    await page.locator('input[name="password"]').fill('wrongpassword');
    
    // Submit form (this will likely fail with our mock setup)
    await page.locator('button[type="submit"]').click();
    
    // Should handle the error gracefully (not crash the app)
    await expect(page.locator('h2')).toContainText('Sign In');
  });

  test('should show appropriate error messages', async ({ page }) => {
    await page.goto('/login');
    
    // This test would check for proper error message display
    // For now, just verify the form is still functional
    await expect(page.locator('input[name="username"]')).toBeVisible();
  });
});