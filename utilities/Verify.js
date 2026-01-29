/***************************************************************
 *                                                             *
 *   author:   automationrockstar@gmail.com (dob: may 17)      * 
 *   linkedin: https://www.linkedin.com/in/automationrockstar  *
 *   location: xxxx magnolia bridge drive, san ramon, ca, usa  *
 *   date:     jan 21, 2026                                    *
 ***************************************************************/

class Verify {

  // ------------------------------------------------------------
  // ⭐ FUNCTIONS 
  // ------------------------------------------------------------
    

  async checkElementPresence(page, elementLoc) {
    const locator = typeof elementLoc === 'string' ? page.locator(elementLoc) : elementLoc;
    return await locator.first().isVisible();
  }
  // ------------------------------------------------------------


  async checkElementIsChecked(page, elementLoc) {
    const locator = typeof elementLoc === 'string' ? page.locator(elementLoc) : elementLoc;
    return await locator.first().isChecked();
  }
  // ------------------------------------------------------------


  async checkElementIsEnabled(page, elementLoc, timeout = 30000) {
    const locator = typeof elementLoc === 'string' ? page.locator(elementLoc) : elementLoc;
    return await locator.isEnabled({ timeout });
  }
  // ------------------------------------------------------------

}

module.exports = Verify;
