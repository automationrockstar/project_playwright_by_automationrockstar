/***************************************************************
 *                                                             *
 *   author:   automationrockstar@gmail.com (dob: may 17)      * 
 *   linkedin: https://www.linkedin.com/in/automationrockstar  *
 *   location: xxxx magnolia bridge drive, san ramon, ca, usa  *
 *   date:     jan 21, 2026                                    *
 ***************************************************************/

 // playwright.config.js
const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',
  timeout: 30 * 1000,
  retries: 0,
     

  reporter: [['html', { open: 'never' }]],
  use: {
    baseURL: 'https://seller.qa.walmart.com',
    //baseURL: 'http://seller.walmart.com',
    headless: false,
    launchOptions: {slowMo: 3000},
    slowMo: 5000, //// 3000ms = 3s between actions
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'retain-on-failure',
    ignoreHTTPSErrors: true,
    //viewport: { width: 1280, height: 800 }
    viewport: null,
    fullyParallel: false,
    workers: 1, 
  }
});

