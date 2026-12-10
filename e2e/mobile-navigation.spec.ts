import { expect, test } from '@playwright/test';

test.describe('Mobile Menu', () => {
  test('navigates to About and closes the mobile menu', async ({ page }) => {
    //set mobile view
    await page.setViewportSize({
      width: 390,
      height: 844,
    });

    await page.goto('/en');

    await expect(page).toHaveURL(/\/en\/?$/);

    const openMenuButton = page.getByRole('button', {
      name: 'Open navigation menu',
    });

    const mobileMenu = page.getByRole('dialog', {
      name: 'Navigation mobile menu',
    });

    const aboutLink = mobileMenu.getByRole('link', { name: 'About' });

    await expect(openMenuButton).toBeVisible();
    await expect(mobileMenu).toBeHidden();

    await openMenuButton.click();

    await expect(mobileMenu).toBeVisible();

    await aboutLink.click();

    await expect(page).toHaveURL(/\/en\/about/);
    await expect(mobileMenu).toBeHidden();
  });
});
