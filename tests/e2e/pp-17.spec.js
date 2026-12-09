const { test, expect } = require('@playwright/test');
const path = require('path');
const page_url = 'file://' + path.resolve(__dirname, '../../app/cancel.html');

test('PP-17: cancel exactly 24 hours before the visit', async ({ page }) => {
  await page.goto(page_url);
  await page.getByLabel('Hours before the visit').fill('24');
  await page.getByRole('button', { name: 'Cancel booking' }).click();
  await expect(page.getByRole('status'), 'PP-17: Cancelling a booking exactly 24 hours before the visit succeeds').toHaveText(
    'Booking cancelled (24 hours before the visit)'
  );
});
