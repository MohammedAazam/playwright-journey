import { test, expect } from '@playwright/test';

test('Day1', async ({ page }) => {
    await page.goto('https://playwright.dev');

    await expect(page).toHaveTitle(/Playwright/);

    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();

})