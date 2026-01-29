/***************************************************************
 *                                                             *
 *   author:   automationrockstar@gmail.com (dob: may 17)      * 
 *   linkedin: https://www.linkedin.com/in/automationrockstar  *
 *   location: xxxx magnolia bridge drive, san ramon, ca, usa  *
 *   date:     jan 21, 2026                                    *
 ***************************************************************/

 // pricingPage.js

const { expect } = require('@playwright/test');
const Input = require('../utilities/Input');
const Click = require('../utilities/Click');
/*
const capTab = '[id="@seller-center/price-cap"]';
const capHeading = '[class="flex items-center"] h1';
const participationPillEnabled = 'input[class*=Switch-module_input]:not([disabled])';
const confirmPopup = 'div[class*=ModalPortal-module_modal]';
const confirmPopupHeaderText = 'div[class*=ModalPortal-module_header]';
const confirmPopupBodyText = 'div[class*=ModalPortal-module_modal] h1';
const remainInProgramBtn = '[role="dialog"] button[class*=Button-module_secondary]';
const participationPillDisabled = 'input[class*=Switch-module_input][disabled]';
const totalItemsPerPageCount = '//div[text()="Items per page"]//following-sibling::div[2]';
const generateReportBtn = '[class*=between] button[class*=Button-module_primary]';
const spinner = '[class*=Spinner-module_white]';
const warningText = 'span[class*="text-red"]';
const readyDownloadBtn = '//td[text()="Ready"]/ancestor::tr//*[@data-testid="capTable-download"]';
const toastMsg = '[class*=Snack-module_message]';
const firstRowStatus = "//table//tr[1]//td[3]";
const priceSpinner = "[data-automation-id='price-spinner']";
const Checkbox1 = "(//div[@data-automation-id='price-table-checkbox']//input)[1]";
const Checkbox2 = "(//div[@data-automation-id='price-table-checkbox']//input)[2]";
const repriceButton = util.format("//div[@data-automation-id='main-app']//button[text()='%s']", messageStrings["Reprice"][1]);
const messageLocator = "//*[contains(@class,'Alert-module_content')]";
const feedIdLocator = '.Alert-module_content__ZerPt a.Link-module_link__5a8R-';
const repricerTab = "//button[@data-automation-id='items-and-inventory/price/repricer']//span[text()='Repricer']";
const incentives = "//button[@data-automation-id='repricer-table-action-incentive-assigned']";
const itemsRowLoc = "[data-automation-id='itemListTableContainerNode']";
const mcpLoc = "//div[@data-automation-id='repricer-container']//span[text()='Match Competitive Price']";
const columnsButton = "//button[@data-testid='sg-table-column-config-button']";
const columnTrayHeader = "//h2[contains(@id,'ld_panelTitle')]";
const selectAllColumns = "//label[@data-testid='columnConfigCheckbox-columns']";
const allColumnsSelected = "//label[@class='Checkbox-module_label__tLN4u Checkbox-module_checked__C-oOu w-full py-4 px-4  ']";
const columnsCloseButton = '[aria-label="Close panel"]';
const clickStrategyLink = "//div[@data-testid='strategy-list-select']";
const selectStrategy = "//td[@class='Options-module_cell__nel-r flex-grow' and text()='%s']";
const strategyminValue = '//input[@data-testid="repricer-cell-min-price"]';
const strategyMaxValue = '//input[@data-testid="repricer-cell-max-price"]';
const addOrupdateRepriceButton = '//button[@data-testid="repricer-btn"]';
const succeesMessage = "//div[text()='Request has been processed successfully.']";
const applyBtnEnabled = "//button[@class='Button-module_button__PM45p Button-module_primary__rJteP Button-module_medium__sTQ-W flex-grow ml-8']";
const getAllColumnsList = 'div[class="w-full h-20 flex justify-between"]';
const getColumsCount = "//div[contains(@class,'sg-table-pricing-insights')]//h1[contains(@class,'Subheading-module_subheading__gBEUl')]";
const columnsText = messageStrings_PricingInsights["Columns"][1];
const deleteStrategyLink = '//td[text()="No Strategy/Delete from Repricer"]';
const repricerStatus = '//div[@data-testid="repricer-status-cell"]//button[@data-testid="item-status-tag"]'; //repricer status cell
const popOver = '//div[contains(@class,"PopoverPortal-module_popover")]'; //popover for repricer strategy

//search item
const searchItemDropdownArrow = '[data-testid="search-select-filter"]';
const searchItemDropdownList = '//*[@data-testid="dropdown-popover"]//td[text()="%d"]';
const searchBox = '[data-testid="sg-table-search"]';
const searchResult = '//div[contains(@class,"row-select")]//tr[@data-index="0"]';
*/
//<button class="Button-module_button__PM45p Button-module_secondary__iLaPu Button-module_medium__sTQ-W" type="button" data-automation-id="bm-deny-terms" data-testid="bm-deny-terms-action">Cancel</button>
//.Button-module_button__PM45p Button-module_secondary__iLaPu Button-module_medium__sTQ-W

// ------------------------------
// Locators for Pricing Page
// ------------------------------
const pricingLink = '//span[normalize-space()="Pricing"]'; // XPath locator
const AutoPricingLink = '//span[normalize-space()="Automate pricing"]';
const createStrategyButton = '//button[normalize-space()="Create strategy"]';
const dialogPopupCheckbox ='//*[@id="terms-modal"]';
const dialogPopupCancelButton ='//button[@data-automation-id="bm-deny-terms"]';
const dialogPopupAcceptButton ='//button[@data-automation-id="bm-accept-terms"]';
const priceAdjDropDown = '//*[@data-testid="search-select-filter" and normalize-space()="Match"]';
const priceAdjDropDownItemAbove = '//td[normalize-space()="Above"]';
const adjustmentAmount = '//input[@id="ld_select_7"]';
const configureStrategyCheckbox = '//input[@class="Checkbox-module_input__fHLWQ"]';
const strategyNameTextField = '//input[@data-testid="strategy-name-input"]';
const createBuildStrategyButton = '//button[normalize-space()="Create strategy"]';



//<input class="Checkbox-module_input__fHLWQ" id="ld_checkbox_12" type="checkbox" xpath="1" style="">
//<input class="Checkbox-module_input__fHLWQ" id="ld_checkbox_33" type="checkbox">



class PricingPage {
  constructor(page) {
    this.page = page;
    this.input = new Input();
    this.click = new Click();

    this.selectors = {
      pricingLink,
      AutoPricingLink,
      createStrategyButton,
      dialogPopupCheckbox,
      dialogPopupCancelButton,
      priceAdjDropDown,
      priceAdjDropDownItemAbove,
      adjustmentAmount,
      configureStrategyCheckbox,
      strategyNameTextField,
      createBuildStrategyButton
      
    };
  }

  // ✅ New method to click on Pricing link using utility
  async clickPricingLink() {
    console.log('✅ 1');
    await this.click.clickElement(this.page, pricingLink);
    await this.page.waitForLoadState('domcontentloaded'); // fallback wait
    console.log('✅ 2');
  }

  async clickAutoPricingLink() {
    console.log('✅ 3');
    await this.click.clickElement(this.page, AutoPricingLink);
    await this.page.waitForLoadState('domcontentloaded'); // fallback wait
    console.log('✅ 4');
  }

  async clickCreateStrategyButton () {
    console.log('✅ 5');
    await this.click.clickElement(this.page, createStrategyButton);
    await this.page.waitForLoadState('domcontentloaded'); // fallback wait
    console.log('✅ 6');
  }


  async selectCheckboxTermsConditions() {
    console.log('✅ 7');
     await this.click.clickElement(this.page, dialogPopupCheckbox);
     //await this.click.clickElement(this.page, dialogPopupAcceptButton);
     //await this.click.clickElement(this.page, dialogPopupCancelButton);
     await this.page.waitForLoadState('domcontentloaded'); // fallback wait
     console.log('✅ 8');
  }

  async acceptTermsConditions() {
     console.log('✅ 9');
     await this.click.clickElement(this.page, dialogPopupAcceptButton);
     await this.page.waitForLoadState('domcontentloaded'); // fallback wait
     console.log('✅ 10');
  }

  async cancelTermsConditions() {
     console.log('✅ 9');
     await this.click.clickElement(this.page, dialogPopupCancelButton);
     await this.page.waitForLoadState('domcontentloaded'); // fallback wait
     console.log('✅ 10');
  }

  async selectPriceAdjDropDown() {
     console.log('✅ 11');
     await this.click.clickElement(this.page, priceAdjDropDown);
     await this.page.waitForLoadState('domcontentloaded'); // fallback wait
     console.log('✅ 12');
  }

  async selectPriceAdjDropDownItemAbove() {
     console.log('✅ 13');
     await this.click.clickElement(this.page, priceAdjDropDownItemAbove);
     await this.page.waitForLoadState('domcontentloaded'); // fallback wait
     console.log('✅ 14');
  }

   async enterAdjustmentAmount(iAmout) {
     console.log('✅ 15');
     await this.input.setTextFieldValue (this.page, adjustmentAmount, iAmout);
     await this.page.waitForLoadState('domcontentloaded'); // fallback wait
     console.log('✅ 16');
  }

  async checkConfigureStrategyCheckboxItems() {
     console.log('✅ 17');
     await this.click.clickElementAtIndex (this.page, configureStrategyCheckbox, 0);
     await this.page.waitForLoadState('domcontentloaded'); // fallback wait
     console.log('✅ 18');
  }

  async checkConfigureStrategyCheckboxPrice() {
     console.log('✅ 19');
     await this.click.clickElementAtIndex (this.page, configureStrategyCheckbox, 1);
     await this.page.waitForLoadState('domcontentloaded'); // fallback wait
     console.log('✅ 20');
  }

  async checkConfigureStrategyCheckbox3P() {
     console.log('✅ 21');
     await this.click.clickElementAtIndex (this.page, configureStrategyCheckbox, 2);
     await this.page.waitForLoadState('domcontentloaded'); // fallback wait
     console.log('✅ 22');
  }

  async enterStrategyNameTextField(sName) {
     console.log('✅ 23');
     await this.input.setTextFieldValue (this.page, strategyNameTextField, sName);
     await this.page.waitForLoadState('domcontentloaded'); // fallback wait
     console.log('✅ 24');
  }

  async clickCreateStrategyButton() {
    console.log('✅ 25');
    await this.click.clickElement(this.page, createBuildStrategyButton);
    await this.page.waitForLoadState('domcontentloaded'); // fallback wait
    console.log('✅ 26');
  }




}

module.exports = { PricingPage };
