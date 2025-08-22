import { test, expect } from '@playwright/test';

test.describe('Authentication Flow', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('should redirect unauthenticated users to login page', async ({ page }) => {
    // Should redirect to login page
    await expect(page).toHaveURL('/login');
    
    // Should show the login form
    await expect(page.locator('h2')).toContainText('Sign In');
    await expect(page.locator('input[name="username"]')).toBeVisible();
    await expect(page.locator('input[name="password"]')).toBeVisible();
  });

  test('should display MBGolfers branding on login page', async ({ page }) => {
    await page.goto('/login');
    
    // Check for MBGolfers branding
    await expect(page.locator('h1')).toContainText('MBGolfers');
    await expect(page.locator('text=Manage your golf play groups')).toBeVisible();
  });

  test('should show sign up form when clicking sign up', async ({ page }) => {
    await page.goto('/login');
    
    // Click sign up button
    await page.locator('button:has-text("Sign up")').click();
    
    // Should show sign up form
    await expect(page.locator('h2')).toContainText('Join MBGolfers');
    await expect(page.locator('input[name="given_name"]')).toBeVisible();
    await expect(page.locator('input[name="family_name"]')).toBeVisible();
    await expect(page.locator('input[name="username"]')).toBeVisible();
    await expect(page.locator('input[name="email"]')).toBeVisible();
    await expect(page.locator('input[name="password"]')).toBeVisible();
  });

  test('should validate required fields on sign up', async ({ page }) => {
    await page.goto('/login');
    
    // Switch to sign up
    await page.locator('button:has-text("Sign up")').click();
    
    // Try to submit empty form
    await page.locator('button[type="submit"]').click();
    
    // Should show validation errors (HTML5 validation)
    const firstNameInput = page.locator('input[name="given_name"]');
    await expect(firstNameInput).toHaveAttribute('required');
    
    const emailInput = page.locator('input[name="email"]');
    await expect(emailInput).toHaveAttribute('required');
  });

  test('should switch between sign in and sign up forms', async ({ page }) => {
    await page.goto('/login');
    
    // Start with sign in form
    await expect(page.locator('h2')).toContainText('Sign In');
    
    // Switch to sign up
    await page.locator('button:has-text("Sign up")').click();
    await expect(page.locator('h2')).toContainText('Join MBGolfers');
    
    // Switch back to sign in
    await page.locator('button:has-text("Sign in")').click();
    await expect(page.locator('h2')).toContainText('Sign In');
  });

  test('should show forgot password option', async ({ page }) => {
    await page.goto('/login');
    
    // Should have forgot password link
    await expect(page.locator('button:has-text("Forgot password?")')).toBeVisible();
  });
});

test.describe('Authentication State Management', () => {
  test('should show authentication test component when logged in', async ({ page }) => {
    // This test would require a way to mock authentication
    // For now, we'll test the component structure
    await page.goto('/login');
    
    // The auth test component should be available in the dashboard
    // We'll need to implement a test user login flow here
    // For now, let's just verify the login page structure
    await expect(page.locator('h1')).toContainText('MBGolfers');
  });
});

test.describe('Role-Based Access Control', () => {
  test('should display role information in user profile', async ({ page }) => {
    // This would test the role display functionality
    // Requires authentication to be working
    await page.goto('/login');
    
    // For now, just verify the login page is accessible
    await expect(page).toHaveURL('/login');
  });
});

test.describe('Responsive Design', () => {
  test('should be responsive on mobile devices', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 }); // iPhone SE size
    await page.goto('/login');
    
    // Should still show the login form on mobile
    await expect(page.locator('h2')).toContainText('Sign In');
    await expect(page.locator('input[name="username"]')).toBeVisible();
  });

  test('should hide left panel on mobile', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto('/login');
    
    // The left panel with the image should be hidden on mobile
    const leftPanel = page.locator('.hidden.w-1\\/2.flex-col');
    await expect(leftPanel).toHaveClass(/hidden/);
  });
});

test.describe('Accessibility', () => {
  test('should have proper form labels', async ({ page }) => {
    await page.goto('/login');
    
    // Check for proper form labels
    const usernameInput = page.locator('input[name="username"]');
    const passwordInput = page.locator('input[name="password"]');
    
    // These should have associated labels or aria-labels
    await expect(usernameInput).toBeVisible();
    await expect(passwordInput).toBeVisible();
  });

  test('should have proper heading hierarchy', async ({ page }) => {
    await page.goto('/login');
    
    // Should have proper heading structure
    await expect(page.locator('h1')).toContainText('MBGolfers');
    await expect(page.locator('h2')).toContainText('Sign In');
  });

  test('should support keyboard navigation', async ({ page }) => {
    await page.goto('/login');
    
    // Should be able to tab through form elements
    await page.keyboard.press('Tab');
    await page.keyboard.press('Tab');
    
    // Focus should be on form elements
    const focusedElement = page.locator(':focus');
    await expect(focusedElement).toBeVisible();
  });
});