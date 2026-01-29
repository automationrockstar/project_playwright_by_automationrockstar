/***************************************************************
 *                                                             *
 *   author:   automationrockstar@gmail.com (dob: may 17)      * 
 *   linkedin: https://www.linkedin.com/in/automationrockstar  *
 *   location: xxxx magnolia bridge drive, san ramon, ca, usa  *
 *   date:     jan 21, 2026                                    *
 ***************************************************************/

const { expect } = require('@playwright/test');
const Input = require('../utilities/Input');
const Click = require('../utilities/Click');

class LoginPage {
  constructor(page) {
    this.page = page;
    this.frameLocator = page.frameLocator('iframe');
    this.input = new Input();
    this.click = new Click();

    this.locators = {
      emailInput: '[data-automation-id="uname"]',
      passwordInput: '[data-automation-id="pwd"]',
      loginButton: '[data-automation-id="loginBtn"]',
      dashboardText: 'text=Seller Center logo',
      loginErrorMessage: '.login-error-message',
       await page.locator("//span[normalize-space()='Pricing']").click();
    };
  }

  async goto() {
    await this.page.goto('/');
    await this.page.waitForLoadState('domcontentloaded');
    await this.page.locator(this.locators.emailInput).waitFor({ state: 'visible', timeout: 10000 });
  }

  async enterUsername(username) {
    await this.input.setTextFieldValue(this.page, this.locators.emailInput, username);
  }

  async enterPassword(password) {
    await this.input.setTextFieldValue(this.page, this.locators.passwordInput, password);
  }

  async clickLoginButton() {
    await this.click.clickElement(this.page, this.locators.loginButton);

    await Promise.race([
      this.page.locator(this.locators.dashboardText).waitFor({ state: 'visible', timeout: 20000 }).catch(() => {}),
      this.frameLocator.locator(this.locators.loginErrorMessage).waitFor({ state: 'visible', timeout: 20000 }).catch(() => {}),
    ]);
  }

  async assertLoginSuccessful() {
    await expect(this.page.locator(this.locators.dashboardText)).toBeVisible({ timeout: 25000 });
  }

  async assertLoginErrorVisible() {
    await expect(this.frameLocator.locator(this.locators.loginErrorMessage)).toBeVisible({ timeout: 10000 });
  }

  async assertLoginNotSuccessful() {
    await expect(this.page.locator(this.locators.dashboardText)).not.toBeVisible({ timeout: 15000 });
  }
}

module.exports = { LoginPage };
