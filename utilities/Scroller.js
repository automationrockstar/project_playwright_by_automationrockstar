/***************************************************************
 *                                                             *
 *   author:   automationrockstar@gmail.com (dob: may 17)      * 
 *   linkedin: https://www.linkedin.com/in/automationrockstar  *
 *   location: xxxx magnolia bridge drive, san ramon, ca, usa  *
 *   date:     jan 21, 2026                                    *
 ***************************************************************/

class Scroller {

  // ------------------------------------------------------------
  // ⭐ FUNCTIONS 
  // ------------------------------------------------------------
    

  async scrollToElement(page, elementLoc) {
    const locator = typeof elementLoc === 'string' ? page.locator(elementLoc) : elementLoc;
    await locator.first().focus();
    await locator.first().scrollIntoViewIfNeeded();
  }
  // ------------------------------------------------------------


  async scrollIntoView(page, elementLoc) {
    const locator = typeof elementLoc === 'string' ? page.locator(elementLoc) : elementLoc;
    const elementHandle = await locator.first().elementHandle();
    await page.evaluate((element) => element.scrollIntoView(), elementHandle);
  }
  // ------------------------------------------------------------


  async scrollByCoordinates(page, yCoordinate, xCoordinate = 0) {
    await page.evaluate(({ x, y }) => {
      window.scrollTo(x, y);
    }, { x: xCoordinate, y: yCoordinate });
  }
  // ------------------------------------------------------------


  async navigateToScreen(page, pageDropDown, element) {
    await this.scrollToElement(page, pageDropDown);
    const locator = typeof element === 'string' ? page.locator(element) : element;
    await locator.first().click();
  }
  // ------------------------------------------------------------

}

module.exports = Scroller;
