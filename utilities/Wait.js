/***************************************************************
 *                                                             *
 *   author:   automationrockstar@gmail.com (dob: may 17)      * 
 *   linkedin: https://www.linkedin.com/in/automationrockstar  *
 *   location: xxxx magnolia bridge drive, san ramon, ca, usa  *
 *   date:     jan 21, 2026                                    *
 ***************************************************************/

class WaitHelper {

  // ------------------------------------------------------------
  // ⭐ FUNCTIONS 
  // ------------------------------------------------------------
    
  async waitToBePresent(page, selector, timeout = 30000) {
    await page.locator(selector).first().waitFor({ state: 'attached', timeout });
  }
  // ------------------------------------------------------------


  async waitToBeInvisible(page, selector, timeout = 30000) {
    await page.locator(selector).first().waitFor({ state: 'hidden', timeout });
  }
  // ------------------------------------------------------------


  async waitToBeClickable(page, selector, timeout = 30000) {
    await page.locator(selector).first().waitFor({ state: 'visible', timeout });
  }
  // ------------------------------------------------------------


  async waitForPageLoad(page) {
    await page.waitForLoadState();
  }
  // ------------------------------------------------------------


  async waitToBeVisible(page, selector, timeout = 30000) {
    await page.locator(selector).first().waitFor({ state: 'visible', timeout });
  }
  // ------------------------------------------------------------


  async waitAndClickOnElement(page, selector, timeout = 30000) {
    const element = page.locator(selector).first();
    await element.waitFor({ state: 'visible', timeout });
    await element.click();
  }
  // ------------------------------------------------------------


  async waitAndClickOnElementNoHealing(page, selector, timeout = 30000) {
    const element = page.locator(selector).first();
    await element.waitFor({ state: 'visible', timeout });
    await element.click();
  }
  // ------------------------------------------------------------


  async waitAndMoveClickOnElement(page, selector, timeout = 30000) {
    const element = page.locator(selector).first();
    await element.waitFor({ state: 'attached', timeout });
    await element.waitFor({ state: 'visible', timeout });
    await element.hover();
    await element.click();
  }
  // ------------------------------------------------------------


  async waitForSpinnerToDisappear(page, spinnerSelector, timeout = 200000) {
    try {
      await page.locator(spinnerSelector).first().waitFor({ state: 'attached', timeout: 5000 });
      await page.locator(spinnerSelector).first().waitFor({ state: 'hidden', timeout });
    } catch {
      // Spinner not found or already gone; ignore
    }
  }
  // ------------------------------------------------------------


  async waitForDomContentLoaded(page) {
    await page.waitForLoadState('domcontentloaded');
  }
  // ------------------------------------------------------------


  async waitForPageNetworkLoad(page, url) {
    await page.waitForResponse(url);
  }
  // ------------------------------------------------------------

}

module.exports = WaitHelper;
