const { test, expect } = require('@playwright/test');
const path = require('path');
const page_url = 'file://' + path.resolve(__dirname, '../../app/cancel.html');

test('BR-CANCEL-24: a booking can be cancelled 36 hours before the visit', async ({ page }) => {
  await page.goto(page_url);
  await page.getByLabel('Hours before the visit').fill('36');
  await page.getByRole('button', { name: 'Cancel booking' }).click();
  await expect(page.getByRole('status'), 'BR-CANCEL-24: cancellation is allowed 36 hours before the visit')
    .toHaveText('Booking cancelled (36 hours before the visit)');
});
