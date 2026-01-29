/***************************************************************
 *                                                             *
 *   author:   automationrockstar@gmail.com (dob: may 17)      * 
 *   linkedin: https://www.linkedin.com/in/automationrockstar  *
 *   location: xxxx magnolia bridge drive, san ramon, ca, usa  *
 *   date:     jan 21, 2026                                    *
 ***************************************************************/

import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://login.account.wal-mart.com/authorize?responseType=code&state=HWIWQW9OST&scope=openId&nonce=F06YPPAZSX&clientType=seller&redirectUri=https://seller.walmart.com/aurora/v1/auroraScCoreService/rest/login/sso/hook&clientId=66620dfd-1f3f-479b-8b9c-e11f36c5438b');
  await page.locator('input[type="text"]').fill('wmmpcoee+us.in.ad.10002910111@gmail.com');
  await page.locator('input[type="password"]').click();
  await page.locator('input[type="password"]').fill('Welcome@123');
  await page.getByRole('button', { name: 'LOG IN' }).click();
  await page.getByRole('link', { name: 'Pricing' }).click();
  await page.getByRole('link', { name: 'Automate pricing' }).click();
  await page.getByTestId('create-strategy-btn').click();
  await page.locator('div').filter({ hasText: /^Match$/ }).click();
  await page.getByRole('row', { name: 'Above' }).getByRole('cell').nth(1).click();
  await page.getByTestId('adjustmentAmount-input').click();
  await page.getByTestId('adjustmentAmount-input').fill('1');
  await page.getByRole('checkbox', { name: 'Include items in promotion.' }).check();
  await page.getByTestId('restoreSellerPriceWithoutTarget').click();
  await page.getByRole('checkbox', { name: 'Compare only with 3P items—' }).check();
  await page.getByTestId('strategy-name-input').click();
  await page.getByTestId('strategy-name-input').press('CapsLock');
  await page.getByTestId('strategy-name-input').fill('Automation');
  await page.getByTestId('strategy-name-input').press('CapsLock');
  await page.getByTestId('strategy-name-input').fill('AutomationWalmart');
  await page.getByTestId('strategy-name-input').press('CapsLock');
  await page.getByTestId('strategy-name-input').fill('AutomationWalmartUSA');
  await page.getByTestId('full-page-layout-btn').click();
  await page.getByRole('button', { name: 'Close dialog' }).click();
  await page.getByTestId('search-select-filter').locator('svg').click();
  await page.getByTestId('dropdown-popover').getByRole('cell', { name: 'Item name' }).click();
  await page.getByTestId('sg-table-search').click();
  await page.getByTestId('sg-table-search').press('CapsLock');
  await page.getByTestId('sg-table-search').fill('Automation');
  await page.getByTestId('sg-table-search').press('CapsLock');
  await page.getByTestId('sg-table-search').fill('AutomationWalmart');
  await page.getByTestId('sg-table-search').press('CapsLock');
  await page.getByTestId('sg-table-search').fill('AutomationWalmartUSA');
  await page.getByTestId('sg-table-search').press('Enter');
  await page.getByTestId('sg-table-search').click();
  await page.getByTestId('sg-table-search').press('Enter');
  await page.getByTestId('sg-table-search').click();
  await page.getByTestId('sg-table-search').press('Enter');
  await page.getByTestId('sg-table-search').press('Enter');
  await page.getByTestId('sg-table-search').press('Enter');
  await page.getByTestId('search-select-filter').locator('svg').click();
  await page.getByRole('cell', { name: 'Item ID' }).click();
  await page.getByTestId('sg-table-search').click();
  await page.getByTestId('sg-table-search').press('Enter');
  await page.getByTestId('search-select-filter').locator('svg').click();
  await page.getByTestId('dropdown-popover').getByRole('cell', { name: 'Item name' }).click();
  await page.getByTestId('sg-table-search').click();
  await page.getByTestId('sg-table-search').press('Enter');
  await page.getByTestId('search-select-filter').locator('path').click();
  await page.getByTestId('search-select-filter').locator('svg').click();
  await page.getByRole('cell', { name: 'Item ID' }).click();
  await page.getByTestId('sg-table-search').click();
  await page.getByTestId('sg-table-search').fill('AutomationWalmartUSA 15689023784');
  await page.getByTestId('sg-table-search').click();
  await page.getByTestId('sg-table-search').click();
  await page.getByTestId('sg-table-search').click();
  await page.getByTestId('sg-table-search').fill('15689023784');
  await page.getByTestId('sg-table-search').press('Enter');
  await page.getByTestId('sg-table-select-test-12398889').getByLabel('').check();
  await page.getByRole('table').click();
  await page.getByTestId('item-name-cell').click();
  await page.getByTestId('bulk-into-repricer').click();
  await page.getByRole('button', { name: 'Close dialog' }).click();
  await page.getByTestId('full-page-layout_secondary-btn').click();
  await page.getByTestId('skip-modal-primary-button').click();
  await page.getByTestId('skip-modal-primary-button').click();
});