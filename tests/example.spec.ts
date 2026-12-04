import { test, expect } from '@playwright/test';

test('Verify application', async ({ page }) => {

  const url = process.env.BASE_URL;

  if (!url) {
    throw new Error('BASE_URL is missing');
  }

  await page.goto(url);

  await expect(page).toHaveTitle('Example Domain');
});
