/***************************************************************
 *                                                             *
 *   author:   automationrockstar@gmail.com (dob: may 17)      * 
 *   linkedin: https://www.linkedin.com/in/automationrockstar  *
 *   location: xxxx magnolia bridge drive, san ramon, ca, usa  *
 *   date:     jan 21, 2026                                    *
 ***************************************************************/

class Click {
  
    // ------------------------------------------------------------
    // ⭐ FUNCTIONS 
    // ------------------------------------------------------------
    
    async clickElement(page, locator) {
        const element = page.locator(locator);
        await element.waitFor({ state: 'visible', timeout: 10000 });

        const isVisible = await element.isVisible();
        console.log('====================================================================================');
        console.log('✅ Element Visible: ', isVisible);
        console.log('✅ Element Name: ', element);
        console.log('====================================================================================');
        
        if (isVisible){
            await element.click();
        } else{
            console.log('❌ Element Visible: ', isVisible);}
    }
    // ------------------------------------------------------------

    async clickElementForce(page, locator) {
        const element = page.locator(locator).first();
        await element.waitFor({ state: 'visible', timeout: 10000 });
        await element.click({ force: true });
    }
    // ------------------------------------------------------------

    async clickButtonByText(page, text) {
        const button = page.locator(`//button[contains(text(), "${text}")]`);
        await button.waitFor({ state: 'visible', timeout: 10000 });

        const isVisible = await element.isVisible();
        console.log('✅ Visible:', isVisible);

        if (isVisible){
            await button.click();}
    }
    // ------------------------------------------------------------

    async clickElementAtIndex(page, locator, index) {
        const elementAtIndex = page.locator(locator).nth(index);
        await elementAtIndex.waitFor({ state: 'visible', timeout: 10000 });
        await elementAtIndex.click();
    }
    // ------------------------------------------------------------
    
    async doubleClick(page, locator) {
        const element = page.locator(locator);
        await element.waitFor({ state: 'visible', timeout: 10000 });
        await element.dblclick();
    }
    // ------------------------------------------------------------

    async rightClick(page, locator) {
        const element = page.locator(locator);
        await element.waitFor({ state: 'visible', timeout: 10000 });
        await element.click({ button: 'right' });
    }
    // ------------------------------------------------------------

    async clickAndWaitForElement(page, clickLocator, targetLocator, retryTime = 10000) {
        const clickElement = page.locator(clickLocator);
        await clickElement.waitFor({ state: 'visible', timeout: 10000 });
        await clickElement.click();

        let isVisible = false;
        for (let i = 0; i < 5; i++) {
            try {
                const target = page.locator(targetLocator);
                isVisible = await target.isVisible({ timeout: retryTime });
                if (isVisible) break;
                    } catch {
                    // retry silently
                    }
                }

                if (!isVisible) {
                    throw new Error(`Target element not visible after 5 attempts: ${targetLocator}`);
                    }
    }
    // ------------------------------------------------------------

    async clickElementBoundingBox(page, locator) {
        const box = await page.locator(locator).boundingBox();
        if (!box) throw new Error(`Could not find bounding box for: ${locator}`);
            await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
    }
}


module.exports = Click;