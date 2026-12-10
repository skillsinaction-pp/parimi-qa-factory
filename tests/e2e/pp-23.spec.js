const { test, expect } = require('@playwright/test');
const path = require('path');
const page_url = 'file://' + path.resolve(__dirname, '../../app/cancel.html');

test('PP-22: cancel 25 hours before the visit succeeds', async ({ page }) => {
  await page.goto(page_url);
  await page.getByLabel('Hours before the visit').fill('25');
  await page.getByRole('button', { name: 'Cancel booking' }).click();
  await expect(page.getByRole('status'), 'PP-22: Cancelling a booking 25 hours before the visit succeeds').toHaveText(
    'Booking cancelled (25 hours before the visit)'
  );
});
