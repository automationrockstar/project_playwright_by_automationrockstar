/***************************************************************
 *                                                             *
 *   author:   automationrockstar@gmail.com (dob: may 17)      * 
 *   linkedin: https://www.linkedin.com/in/automationrockstar  *
 *   location: xxxx magnolia bridge drive, san ramon, ca, usa  *
 *   date:     jan 21, 2026                                    *
 ***************************************************************/

 // ReportsPage.js

const { expect } = require('@playwright/test');
const Input = require('../utilities/Input');
const Click = require('../utilities/Click');

// ------------------------------------------------------------
// ⭐ LOCATORS 
// ------------------------------------------------------------
const reportLink = "//a[@href='/reports/overview']";
const salesReportlink = "//a[@href='/reports/sales-reports']//span[@class='Caption-module_caption__LHuON Caption-module_weight400__FLVyz inline-block left-nav-module_paddingLeft18__HqK-K text-14 block text-black'][normalize-space()='Sales']";
// ------------------------------------------------------------

class ReportsPage { 

    // ------------------------------------------------------------
    // ⭐ CONSTRUCTOR 
    // ------------------------------------------------------------
    constructor(page) { 
        this.page = page;
        this.input = new Input();
        this.click = new Click();

        this.locators = { 
            reportLink,
            salesReportlink };
    }
    // ------------------------------------------------------------

    // ------------------------------------------------------------
    // ⭐ FUNCTIONS 
    // ------------------------------------------------------------
    
    async clickReportsLink() {
    
        await this.click.clickElement (this.page, reportLink);
    }
    // ------------------------------------------------------------
  
    async clickSalesReportLink() {
    
        await this.click.clickElement (this.page, salesReportlink);
    }
    // ------------------------------------------------------------
  
    async checkSalesReportPage (){

        const text = await this.page.textContent('body');

        if (text.includes('Sales reports')) {
            console.log('====================================================================================');
            console.log('✅ Found searched keyword on page');
            console.log('====================================================================================');
        } else {
            console.log('❌ Not found searched keyword on page');}
    }
    // ------------------------------------------------------------

}
module.exports = { ReportsPage };