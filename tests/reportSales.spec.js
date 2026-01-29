/***************************************************************
 *                                                             *
 *   author:   automationrockstar@gmail.com (dob: may 17)      * 
 *   linkedin: https://www.linkedin.com/in/automationrockstar  *
 *   location: xxxx magnolia bridge drive, san ramon, ca, usa  *
 *   date:     jan 21, 2026                                    *
 ***************************************************************/

 // tests/login.spec.js
const { test } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { ReportsPage } = require('../pages/ReportsPage');
const loginData = require('../data/loginData');
const { username, password } = loginData.validCredentials;

let loginPage;
let reportsPage;

// ------------------------------------------------------------
// ⭐ BEFORE  
// ------------------------------------------------------------

test.beforeEach(async ({ page }) => {
  loginPage = new LoginPage(page);
  reportsPage = new ReportsPage(page);

});


// ------------------------------------------------------------
// ⭐ TEST 
// ------------------------------------------------------------

test('Successful login with valid credentials', async () => {
  
    await loginPage.loginAndVerifyLandingPage('/',username, password);
    //await loginPage.loginAndVerifyLandingPage(,,);
    //await loginPage.goto();
    //await loginPage.enterUsername(username);
    //await loginPage.enterPassword(password);
    //await loginPage.clickLoginButton();
    //await loginPage.verifyLandingPage();
    //await loginPage.assertLoginSuccessful();
    await reportsPage.clickReportsLink();
    await reportsPage.clickSalesReportLink();
    await reportsPage.checkSalesReportPage();
   
    
});


// ------------------------------------------------------------
// ⭐ AFTER 
// ------------------------------------------------------------

/*test.afterAll(async () => {
    console.log('✅ 4 done');

  await browser.close(); // ✅ closes the extra blank browser
  console.log('✅ 5 done');

});*/

 

//});