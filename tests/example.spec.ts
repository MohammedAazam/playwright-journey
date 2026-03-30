import { test, expect } from '@playwright/test';


test('Test1', async ({ page }) => {
  await page.goto('https://github.com/MohammedAazam');

  await expect(page.getByRole('heading', { name: 'Mohammed Aazam Sheikh H'})).toBeVisible();
})
