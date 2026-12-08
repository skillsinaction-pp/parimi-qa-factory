const { test, expect } = require('@playwright/test');
const path = require('path');
const page_url = 'file://' + path.resolve(__dirname, '../../app/cancel.html');

test('BR-CANCEL-OK: cancelling 48 hours before the visit succeeds', async ({ page }) => {
  await page.goto(page_url);
  await page.getByLabel('Hours before the visit').fill('48');
  await page.getByRole('button', { name: 'Cancel booking' }).click();
  await expect(page.getByRole('status'), 'BR-CANCEL-OK: cancellation succeeds at 48 hours')
    .toHaveText('Booking cancelled (48 hours before the visit)');
});
