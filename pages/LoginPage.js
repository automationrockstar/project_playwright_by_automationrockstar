/***************************************************************
 *                                                             *
 *   author:   automationrockstar@gmail.com (dob: may 17)      * 
 *   linkedin: https://www.linkedin.com/in/automationrockstar  *
 *   location: xxxx magnolia bridge drive, san ramon, ca, usa  *
 *   date:     jan 21, 2026                                    *
 ***************************************************************/

 // LoginPage.js

const { expect } = require('@playwright/test');
const Input = require('../utilities/Input');
const Click = require('../utilities/Click');
const BrowserUtils = require('../utilities/BrowserUtils');

// ------------------------------------------------------------
// ⭐ LOCATORS  
// ------------------------------------------------------------
const emailInput = '[data-automation-id="uname"]';
const passwordInput = '[data-automation-id="pwd"]';
const loginButton = '[data-automation-id="loginBtn"]';
//const dashboardText = 'text=Seller Center';
const dashboardText = 'text=Seller Center logo';
const loginErrorMessage = '.login-error-message';
// ------------------------------------------------------------

class LoginPage {

    // ------------------------------------------------------------
    // ⭐ CONSTRUCTOR 
    // ------------------------------------------------------------
    constructor(page) {
        this.page = page;
        this.input = new Input();
        this.click = new Click();
        this.frameLocator = page.frameLocator('iframe');

        this.locators = {
            emailInput,
            passwordInput,
            loginButton,
            dashboardText,
            loginErrorMessage,};
    }
    // ------------------------------------------------------------

    // ------------------------------------------------------------
    // ⭐ FUNCTIONS 
    // ------------------------------------------------------------
    
    async loginAndVerifyLandingPage(url, username, password) {

        await this.goto(url);
        await this.enterUsername(username);
        await this.enterPassword(password);
        await this.clickLoginButton();
        //this.checkLoginSuccessful();
        await this.verifyLandingPage ();

    }

    /*async goto() {
        await this.page.goto('/');
        await this.page.waitForLoadState('domcontentloaded');
      await this.page.locator(emailInput).waitFor({ state: 'visible', timeout: 10000 });
    }*/
    // ------------------------------------------------------------

    async goto(url) {
        // Read baseURL from config (if exists)
        const baseURL = this.page.context()._options?.baseURL;

        let finalUrl;

        if (url) {
            // If user provided full URL, use it directly
            if (url.startsWith('http')) {
                finalUrl = url;
            } else {
            // If relative path & baseURL exists → combine
            finalUrl = baseURL ? `${baseURL}${url}` : url;}
            } else {
            // No parameter → use baseURL or fallback '/'
            finalUrl = baseURL || '/';
    }

  await this.page.goto(finalUrl, { waitUntil: 'domcontentloaded' });

  await this.page.locator(emailInput).waitFor({
    state: 'visible',
    timeout: 10000
  });
}

    async enterUsername(username) {
        await this.input.setTextFieldValue(this.page, emailInput, username);
    }
    // ------------------------------------------------------------

    async enterPassword(password) {
        await this.input.setTextFieldValue(this.page, passwordInput, password);
    }
    // ------------------------------------------------------------

    async clickLoginButton() {
        await this.click.clickElement(this.page, loginButton);

        await Promise.race([
            this.page.locator(dashboardText).waitFor({ state: 'visible', timeout: 40000 }).catch(() => {}),
            this.frameLocator.locator(loginErrorMessage).waitFor({ state: 'visible', timeout: 20000 }).catch(() => {}),
        ]);
    }
    // ------------------------------------------------------------

    async verifyLandingPage (){

      //await this.page.waitForTimeout(20000);
      const title = await this.page.title();

      if (title.includes('Walmart Seller Center')) {
          console.log('====================================================================================');
          console.log('✅ Page title is:', title);
          console.log('✅ Page title matches');
          console.log('====================================================================================');
      } else {
          console.log('❌ Page title not matched:', title);}
    }
    // ------------------------------------------------------------

    async clickPricing() {
        await this.page.locator(pricingLink).waitFor({ state: 'visible', timeout: 10000 });
        await this.page.locator(pricingLink).click();
    }
    // ------------------------------------------------------------

    async assertLoginSuccessful() {
        const element = this.page.locator(dashboardText);
        //const title = await this.page.title();
        //console.log("Page title is:", title);
    
        await expect(this.page.locator(dashboardText)).toBeVisible({ timeout: 40000 });
        //const isVisible = await element.isVisible();
        //console.log('====================================================================================');
        //console.log('✅ Visible: ', isVisible);
        //console.log('✅ Element: ', element);
        //console.log('====================================================================================');
    }
    // ------------------------------------------------------------

    async assertLoginErrorVisible() {
        await expect(this.frameLocator.locator(loginErrorMessage)).toBeVisible({ timeout: 10000 });
    }
    // ------------------------------------------------------------

    async assertLoginNotSuccessful() {
        await expect(this.page.locator(dashboardText)).not.toBeVisible({ timeout: 15000 });
    }
    // ------------------------------------------------------------
}
module.exports = { LoginPage };
