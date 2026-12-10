const { test, expect } = require('@playwright/test');
const path = require('path');
const page_url = 'file://' + path.resolve(__dirname, '../../app/voucher.html');

test('PP-24: a member pays ninety on a hundred', async ({ page }) => {
  await page.goto(page_url);
  await page.getByLabel('Amount').fill('100');
  await page.getByLabel('Member').check();
  await page.getByRole('button', { name: 'Apply' }).click();
  await expect(page.getByRole('status'), 'PP-24: BR-MEMBER-10 - a member pays ninety on a hundred').toHaveText(
    'Member price: 90'
  );
});
