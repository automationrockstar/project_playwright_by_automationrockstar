/***************************************************************
 *                                                             *
 *   author:   automationrockstar@gmail.com (dob: may 17)      * 
 *   linkedin: https://www.linkedin.com/in/automationrockstar  *
 *   location: xxxx magnolia bridge drive, san ramon, ca, usa  *
 *   date:     jan 21, 2026                                    *
 ***************************************************************/

class Mouse {

  // ------------------------------------------------------------
  // ⭐ FUNCTIONS 
  // ------------------------------------------------------------
    

  async buttonMouseClick(page, elementLoc) {
    const locator = typeof elementLoc === 'string' ? page.locator(elementLoc) : elementLoc;
    await locator.first().hover();
    await locator.first().click();
  }
  // ------------------------------------------------------------


  async clickOut(page, element) {
    if (!element) {
      await page.mouse.move(200, 200);
      await page.mouse.click(200, 200);
    } else {
      const locator = typeof element === 'string' ? page.locator(element) : element;
      await locator.first().click();
    }
  }
  // ------------------------------------------------------------


  async mousePointerMove(page, xCoordinate = 700, yCoordinate = 400) {
    await page.mouse.move(xCoordinate, yCoordinate);
  }
  // ------------------------------------------------------------


  async mouseOverElement(page, elementLoc) {
    const locator = typeof elementLoc === 'string' ? page.locator(elementLoc) : elementLoc;
    await locator.first().hover();
  }
  // ------------------------------------------------------------


  async mouseOverAndClick(page, mouseOverLoc, clickElementLoc) {
    const mouseOverLocator = typeof mouseOverLoc === 'string' ? page.locator(mouseOverLoc) : mouseOverLoc;
    const clickLocator = typeof clickElementLoc === 'string' ? page.locator(clickElementLoc) : clickElementLoc;
    await mouseOverLocator.first().hover();
    await clickLocator.first().click();
  }
  // ------------------------------------------------------------


}

module.exports =  Mouse;
