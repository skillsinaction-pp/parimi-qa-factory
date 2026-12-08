// Style example for the factory: Playwright test, role/label locators, expect() with the rule named in the message.
const { test, expect } = require('@playwright/test');
const path = require('path');
const page_url = 'file://' + path.resolve(__dirname, '../../app/cancel.html');

test('BR-CANCEL-EXAMPLE: the page loads with the booking heading', async ({ page }) => {
  await page.goto(page_url);
  await expect(page.getByRole('heading', { name: 'Your bookings' })).toBeVisible();
});
