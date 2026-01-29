/***************************************************************
 *                                                             *
 *   author:   automationrockstar@gmail.com (dob: may 17)      * 
 *   linkedin: https://www.linkedin.com/in/automationrockstar  *
 *   location: xxxx magnolia bridge drive, san ramon, ca, usa  *
 *   date:     jan 21, 2026                                    *
 ***************************************************************/

 // pricingpage.js
const { expect } = require('@playwright/test');

class PricingPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;

    // Locators
    this.createStrategyBtn = page.getByTestId('create-strategy-btn');
    this.matchOption = page.locator('div').filter({ hasText: /^Match$/ });
    this.aboveRowCell = page.getByRole('row', { name: 'Above' }).getByRole('cell').nth(1);
    this.adjustmentAmountInput = page.getByTestId('adjustmentAmount-input');
    this.includePromoCheckbox = page.getByRole('checkbox', { name: 'Include items in promotion.' });
    this.restoreSellerPriceBtn = page.getByTestId('restoreSellerPriceWithoutTarget');
    this.compare3PCheckbox = page.getByRole('checkbox', { name: 'Compare only with 3P items—' });
    this.strategyNameInput = page.getByTestId('strategy-name-input');
    this.fullPageLayoutBtn = page.getByTestId('full-page-layout-btn');
    this.closeDialogBtn = page.getByRole('button', { name: 'Close dialog' });
    this.searchSelectFilter = page.getByTestId('search-select-filter');
    this.dropdownPopover = page.getByTestId('dropdown-popover');
    this.sgTableSearch = page.getByTestId('sg-table-search');
    this.searchByItemNameCell = this.dropdownPopover.getByRole('cell', { name: 'Item name' });
    this.searchByItemIDCell = page.getByRole('cell', { name: 'Item ID' });
    this.bulkIntoRepricerBtn = page.getByTestId('bulk-into-repricer');
    this.fullPageLayoutSecondaryBtn = page.getByTestId('full-page-layout_secondary-btn');
    this.skipModalPrimaryButton = page.getByTestId('skip-modal-primary-button');
  }

  async createNewMatchStrategy(adjustmentAmount, strategyName) {
    await this.createStrategyBtn.click();
    await this.matchOption.click();
    await this.aboveRowCell.click();
    await this.adjustmentAmountInput.click();
    await this.adjustmentAmountInput.fill(adjustmentAmount);
    await this.includePromoCheckbox.check();
    await this.restoreSellerPriceBtn.click();
    await this.compare3PCheckbox.check();

    // Fill strategy name with multiple updates (simulate your CapsLock toggling)
    await this.strategyNameInput.click();
    await this.strategyNameInput.fill(strategyName);
  }

  async closeFullPageLayoutDialog() {
    await this.fullPageLayoutBtn.click();
    await this.closeDialogBtn.click();
  }

  async searchByItemName(name) {
    await this.searchSelectFilter.locator('svg').click();
    await this.searchByItemNameCell.click();
    await this.sgTableSearch.click();
    await this.sgTableSearch.fill(name);
    await this.sgTableSearch.press('Enter');
  }

  async searchByItemID(id) {
    await this.searchSelectFilter.locator('svg').click();
    await this.searchByItemIDCell.click();
    await this.sgTableSearch.click();
    await this.sgTableSearch.fill(id);
    await this.sgTableSearch.press('Enter');
  }

  async selectItemCheckbox(itemTestId) {
    await this.page.getByTestId(itemTestId).getByLabel('').check();
  }

  async bulkRepriceSelectedItem() {
    await this.bulkIntoRepricerBtn.click();
    await this.closeDialogBtn.click();
  }

  async skipModals() {
    await this.fullPageLayoutSecondaryBtn.click();
    await this.skipModalPrimaryButton.click();
    await this.skipModalPrimaryButton.click();
  }
}

module.exports = { PricingPage };
