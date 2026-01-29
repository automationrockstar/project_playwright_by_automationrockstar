/***************************************************************
 *                                                             *
 *   author:   automationrockstar@gmail.com (dob: may 17)      * 
 *   linkedin: https://www.linkedin.com/in/automationrockstar  *
 *   location: xxxx magnolia bridge drive, san ramon, ca, usa  *
 *   date:     jan 21, 2026                                    *
 ***************************************************************/

 /*************
 * Utility class for interacting with input elements on a page.
 * Supports text fields, dropdowns, checkboxes, radio buttons, etc.
 **************/

class Input {

  // ------------------------------------------------------------
  // ⭐ FUNCTIONS 
  // ------------------------------------------------------------
    
  async clearTextFieldValue(page, locator) {
    const field = page.locator(locator);
    await field.waitFor({ state: 'visible', timeout: 10000 });
    await field.clear();
  }
  // ------------------------------------------------------------


  async setTextFieldValue(page, locator, text) {
    const field = page.locator(locator);
    await field.waitFor({ state: 'visible', timeout: 10000 });
    await field.fill(text);
  }
  // ------------------------------------------------------------


  async getTextFieldValue(page, locator) {
    const field = page.locator(locator);
    await field.waitFor({ state: 'visible', timeout: 10000 });
    return await field.textContent();
  }
  // ------------------------------------------------------------


  async getTextFromInputField(page, locator) {
    const field = page.locator(locator);
    await field.waitFor({ state: 'visible', timeout: 10000 });
    return await field.inputValue();
  }
  // ------------------------------------------------------------


  async selectDropdownByOption(page, locator, values, options = null) {
    const dropdown = page.locator(locator);
    await dropdown.waitFor({ state: 'visible', timeout: 10000 });
    if (options) {
      await dropdown.selectOption(values, options);
    } else {
      await dropdown.selectOption(values);
    }
  }
  // ------------------------------------------------------------


  async selectDropdownByIndex(page, locator, index) {
    const dropdown = page.locator(locator);
    await dropdown.waitFor({ state: 'visible', timeout: 10000 });
    await dropdown.selectOption({ index });
  }
  // ------------------------------------------------------------


  async getAllTextFieldValues(page, locator) {
    const field = page.locator(locator);
    await field.waitFor({ state: 'visible', timeout: 10000 });
    return await field.allTextContents();
  }
  // ------------------------------------------------------------


  async selectCheckbox(page, locator, status) {
    const checkbox = page.locator(locator);
    await checkbox.waitFor({ state: 'visible', timeout: 10000 });
    const isChecked = await checkbox.isChecked();
    if (status && !isChecked) {
      await checkbox.click();
    } else if (!status && isChecked) {
      await checkbox.click();
    }
  }
  // ------------------------------------------------------------


  async selectRadioButton(page, locator) {
    const radio = page.locator(locator).first();
    await radio.waitFor({ state: 'visible', timeout: 10000 });
    const isSelected = await radio.isChecked();
    if (!isSelected) {
      await radio.click();
    }
  }
  // ------------------------------------------------------------


  async setDateInputValue(page, locator, dateValue) {
    const dateField = page.locator(locator);
    await dateField.waitFor({ state: 'visible', timeout: 10000 });
    await dateField.fill(dateValue);
  }
  // ------------------------------------------------------------


  async appendTextFieldValues(page, locator, textToAppend) {
    const field = page.locator(locator);
    await field.waitFor({ state: 'visible', timeout: 10000 });
    await field.focus();
    await page.keyboard.press('End');
    await page.keyboard.type(textToAppend);
  }
  // ------------------------------------------------------------

}

module.exports = Input;
