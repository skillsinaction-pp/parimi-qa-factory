const { test, expect } = require('@playwright/test');
const path = require('path');
const page_url = 'file://' + path.resolve(__dirname, '../../app/cancel.html');

test('PP-19: cancelling 72 hours before the visit succeeds', async ({ page }) => {
  await page.goto(page_url);
  await page.getByLabel('Hours before the visit').fill('72');
  await page.getByRole('button', { name: 'Cancel booking' }).click();
  await expect(page.getByRole('status'), 'cancellation succeeds at 72 hours')
    .toHaveText('Booking cancelled (72 hours before the visit)');
});
