import { expect, test } from '@playwright/test';

test.describe('Theme toggle', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/en');
    await expect(page).toHaveURL(/\/en\/?$/);
  });
  test('switches between light and dark themes', async ({ page }) => {
    const html = page.locator('html');

    await expect(html).toHaveClass(/\bdark\b/);

    const switchToLightButton = page.getByRole('button', {
      name: 'Switch to light theme',
    });

    await expect(switchToLightButton).toBeVisible();

    await switchToLightButton.click();

    await expect(html).toHaveClass(/\blight\b/);

    const switchToDarkButton = page.getByRole('button', {
      name: 'Switch to dark theme',
    });

    await expect(switchToDarkButton).toBeVisible();

    await switchToDarkButton.click();

    await expect(html).toHaveClass(/\bdark\b/);
  });

  test('persists selected theme after page reload', async ({ page }) => {
    const html = page.locator('html');

    await expect(html).toHaveClass(/\bdark\b/);

    const switchToLightButton = page.getByRole('button', {
      name: 'Switch to light theme',
    });

    await expect(switchToLightButton).toBeVisible();

    await switchToLightButton.click();

    await expect(html).toHaveClass(/\blight\b/);

    await page.reload();

    await expect(html).toHaveClass(/\blight\b/);

    const switchToDarkButton = page.getByRole('button', {
      name: 'Switch to dark theme',
    });

    await expect(switchToDarkButton).toBeVisible();
  });
});
