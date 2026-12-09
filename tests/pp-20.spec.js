const { test, expect } = require('@playwright/test');
const path = require('path');
const page_url = 'file://' + path.resolve(__dirname, '../../app/cancel.html');

test('PP-20: cancelling a week before the visit succeeds', async ({ page }) => {
  await page.goto(page_url);
  await page.getByLabel('Hours before the visit').fill('168');
  await page.getByRole('button', { name: 'Cancel booking' }).click();
  await expect(page.getByRole('status'), 'cancellation succeeds a week before')
    .toHaveText('Booking cancelled (168 hours before the visit)');
});
