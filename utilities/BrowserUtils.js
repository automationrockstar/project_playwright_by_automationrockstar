/***************************************************************
 *                                                             *
 *   author:   automationrockstar@gmail.com (dob: may 17)      * 
 *   linkedin: https://www.linkedin.com/in/automationrockstar  *
 *   location: xxxx magnolia bridge drive, san ramon, ca, usa  *
 *   date:     jan 21, 2026                                    *
 ***************************************************************/

class BrowserUtils {

  // ------------------------------------------------------------
  // ⭐ FUNCTIONS 
  // ------------------------------------------------------------
    
  /**
   * Navigate to a URL.
   * @param {import('@playwright/test').Page} page
   * @param {string} url
   */
  async pageNavigation(page, url) {
    await page.goto(url);
  }
  // ------------------------------------------------------------


  /**
   * Switch to a tab by index.
   * @param {number} pageNo
   * @param {import('@playwright/test').BrowserContext} context
   * @returns {Promise<import('@playwright/test').Page>}
   */
  async switchToTabNumber(pageNo, context) {
    const pages = await context.pages();
    const target = pages[pageNo];
    await target.bringToFront();
    return target;
  }
  // ------------------------------------------------------------


  /**
   * Open a new browser tab (window).
   * @param {import('@playwright/test').Page} page
   */
  async createNewBrowserTab(page) {
    await page.evaluate(() => window.open());
  }
  // ------------------------------------------------------------


  /**
   * Get the current URL of the page.
   * @param {import('@playwright/test').Page} page
   * @returns {Promise<string>}
   */
  async getCurrentUrl(page) {
    return page.url();
  }
  // ------------------------------------------------------------


  //async getBrowserTitle(page) {
  //const title = await page.title();
  //console.log("Page title is: ", title);
  //}
  /**
   * Get an item from sessionStorage.
   * @param {import('@playwright/test').Page} page
   * @param {string} key
   * @returns {Promise<string | null>}
   */
  async fetchSessionStorageAttribute(page, key) {
    return page.evaluate((k) => window.sessionStorage.getItem(k), key);
  }
  // ------------------------------------------------------------


  /**
   * Reload the page.
   * @param {import('@playwright/test').Page} page
   */
  async reloadPage(page) {
    await page.reload();
  }
  // ------------------------------------------------------------


  /**
   * Close the current page (tab).
   * @param {import('@playwright/test').Page} page
   */
  async closeBrowserTab(page) {
    await page.close();
  }
  // ------------------------------------------------------------


  /**
   * Handle pagination logic (light version).
   * @param {import('@playwright/test').Page} page
   * @param {number} totalCount
   * @param {number} countPerPage
   * @param {string} totalItemsLocator
   * @param {string} pageDropDownLocator
   * @param {string} nextPageLocator
   * @param {string} previousPageLocator
   * @returns {Promise<boolean>}
   */
  async pagination(
    page,
    totalCount,
    countPerPage,
    totalItemsLocator,
    pageDropDownLocator,
    nextPageLocator,
    previousPageLocator,
    startIndex = 0
    ) {
    let paginationCorrect = true;

    if (totalCount > countPerPage) {
      // Click next page
      await page.locator(nextPageLocator).click();
      const nextText = await page.locator(totalItemsLocator).textContent();
      const indexPos = nextText.indexOf('-');
      const pageStart = parseInt(nextText.substring(startIndex, indexPos).trim(), 10);

      if (pageStart !== countPerPage + 1) {
        paginationCorrect = false;
      }

      // Click previous page
      await page.locator(previousPageLocator).click();
      const prevText = await page.locator(totalItemsLocator).textContent();
      const prevIndexPos = prevText.indexOf('-');
      const prevStart = parseInt(prevText.substring(startIndex, prevIndexPos).trim(), 10);

      if (prevStart !== 1) {
        paginationCorrect = false;
      }
    }

    return paginationCorrect;
  }
  // ------------------------------------------------------------


  /**
   * Click a Pendo popup close button if present.
   * @param {import('@playwright/test').Page} page
   */
  async handlePendoPopup(page) {
    const popup = page.locator("//*[contains(@id,'pendo-close')]|//div[button[contains(@id,'pendo-button')]]").first();
    if (await popup.isVisible().catch(() => false)) {
      await popup.click({ timeout: 15000 });
      await page.reload();
      await page.waitForLoadState();
    }
  }
  // ------------------------------------------------------------


  /**
   * Add a locator handler — simplified version.
   * @param {import('@playwright/test').Page} page
   * @param {string} elementToWait
   * @param {string} elementToClick
   */
  async addLocatorHandler(page, elementToWait, elementToClick) {
    await page.addLocatorHandler(
      page.locator(elementToWait),
      async () => {
        await page.locator(elementToClick).first().click();
      }
    );
  }
  // ------------------------------------------------------------

}

module.exports = BrowserUtils;
