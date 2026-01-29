/***************************************************************
 *                                                             *
 *   author:   automationrockstar@gmail.com (dob: may 17)      * 
 *   linkedin: https://www.linkedin.com/in/automationrockstar  *
 *   location: xxxx magnolia bridge drive, san ramon, ca, usa  *
 *   date:     jan 21, 2026                                    *
 ***************************************************************/

const { test } = require('@playwright/test');
const { PricingPage } = require('../pages/PricingPage');

test('pricing page test', async ({ page }) => {
  await page.goto('https://login.account.wal-mart.com/authorize?responseType=code&state=HWIWQW9OST&scope=openId&nonce=F06YPPAZSX&clientType=seller&redirectUri=https://seller.walmart.com/aurora/v1/auroraScCoreService/rest/login/sso/hook&clientId=66620dfd-1f3f-479b-8b9c-e11f36c5438b');
  
  // Do your login here (you might have loginpage.js and call it here)

  // Then instantiate PricingPage
  const pricingPage = new PricingPage(page);

  // Create strategy
  await pricingPage.createNewMatchStrategy('1', 'AutomationWalmartUSA');

  // Close dialog
  await pricingPage.closeFullPageLayoutDialog();

  // Search by name
  await pricingPage.searchByItemName('AutomationWalmartUSA');

  // Search by ID
  await pricingPage.searchByItemID('15689023784');

  // Select an item checkbox
  await pricingPage.selectItemCheckbox('sg-table-select-test-12398889');

  // Bulk repricing flow
  await pricingPage.bulkRepriceSelectedItem();

  // Skip modals
  await pricingPage.skipModals();
});
