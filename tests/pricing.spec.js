/***************************************************************
 *                                                             *
 *   author:   automationrockstar@gmail.com (dob: may 17)      * 
 *   linkedin: https://www.linkedin.com/in/automationrockstar  *
 *   location: xxxx magnolia bridge drive, san ramon, ca, usa  *
 *   date:     jan 21, 2026                                    *
 ***************************************************************/

 /*const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/loginPage');
const { PricingPage } = require('../pages/pricingPage');

// ✅ Import test data
const loginData = require('../data/loginData');
const { username, password } = loginData.validCredentials;

test('Login and click on Pricing link', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const pricingPage = new PricingPage(page);

  await loginPage.goto();
  await loginPage.enterUsername(username);
  await loginPage.enterPassword(password);
  await loginPage.clickLoginButton();
  await pricingPage.clickPricingLink();
  await pricingPage.clickAutoPricingLink();
  await pricingPage.clickCreateStrategyButton();
  await pricingPage.selectCheckboxTermsConditions();
  //await pricingPage.acceptTermsConditions();
  await pricingPage.cancelTermsConditions();
  await pricingPage.clickCreateStrategyButton();
  await pricingPage.selectCheckboxTermsConditions();
  await page.pause();
    

});*/ //old working stuff

// tests/pricing.spec.js

const { test } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { PricingPage } = require('../pages/PricingPage');
const loginData = require('../data/loginData');

test.describe('Pricing Tests', () => {
  let loginPage;
  let pricingPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    pricingPage = new PricingPage(page);

    // Navigate to login page and perform login
    await loginPage.goto();
    const { username, password } = loginData.validCredentials;
    await loginPage.enterUsername(username);
    await loginPage.enterPassword(password);
    await loginPage.clickLoginButton();
  });

  test('Click on Pricing and Create Strategy Flow', async ({ page }) => {
    await pricingPage.clickPricingLink();
    await pricingPage.clickAutoPricingLink();
    await pricingPage.clickCreateStrategyButton();
    await pricingPage.selectCheckboxTermsConditions();
    // await pricingPage.acceptTermsConditions(); // Uncomment if needed
    await pricingPage.cancelTermsConditions();

    // Try again after cancel
    await pricingPage.clickCreateStrategyButton();
    await pricingPage.selectCheckboxTermsConditions();


    
    await pricingPage.selectPriceAdjDropDown();
    await pricingPage.selectPriceAdjDropDownItemAbove();
    await pricingPage.enterAdjustmentAmount("1");
    await pricingPage.checkConfigureStrategyCheckboxItems();
    await pricingPage.checkConfigureStrategyCheckboxPrice();
    await pricingPage.checkConfigureStrategyCheckbox3P();
    await pricingPage.enterStrategyNameTextField("AutomationPricing");
    await page.pause();
    await pricingPage.clickCreateStrategyButton();
   

  });
});

