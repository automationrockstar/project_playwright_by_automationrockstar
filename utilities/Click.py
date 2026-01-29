#/***************************************************************
# *                                                             *
# *   author:   automationrockstar@gmail.com (dob: may 17)      * 
# *   linkedin: https://www.linkedin.com/in/automationrockstar  *
# *   location: xxxx magnolia bridge drive, san ramon, ca, usa  *
# *   date:     jan 21, 2026                                    *
# ***************************************************************/
 from playwright.async_api import Page, expect


class Click:
    async def click_element(self, page: Page, locator: str):
        element = page.locator(locator)
        await element.wait_for(state="visible", timeout=10000)

        is_visible = await element.is_visible()

        print("=" * 80)
        print(f"✅ Element Visible: {is_visible}")
        print(f"✅ Element Locator: {locator}")
        print("=" * 80)

        if is_visible:
            await element.click()
        else:
            print(f"❌ Element not visible: {locator}")

    async def click_element_force(self, page: Page, locator: str):
        element = page.locator(locator).first
        await element.wait_for(state="visible", timeout=10000)
        await element.click(force=True)

    async def click_button_by_text(self, page: Page, text: str):
        button = page.locator(f'//button[contains(text(), "{text}")]')
        await button.wait_for(state="visible", timeout=10000)

        is_visible = await button.is_visible()
        print(f"✅ Button Visible: {is_visible}")

        if is_visible:
            await button.click()

    async def click_element_at_index(self, page: Page, locator: str, index: int):
        element = page.locator(locator).nth(index)
        await element.wait_for(state="visible", timeout=10000)
        await element.click()

    async def double_click(self, page: Page, locator: str):
        element = page.locator(locator)
        await element.wait_for(state="visible", timeout=10000)
        await element.dblclick()

    async def right_click(self, page: Page, locator: str):
        element = page.locator(locator)
        await element.wait_for(state="visible", timeout=10000)
        await element.click(button="right")

    async def click_and_wait_for_element(self, page: Page, click_locator: str, target_locator: str, retry_time: int = 10000):
        click_element = page.locator(click_locator)
        await click_element.wait_for(state="visible", timeout=10000)
        await click_element.click()

        is_visible = False

        for i in range(5):
            try:
                target = page.locator(target_locator)
                is_visible = await target.is_visible(timeout=retry_time)
                if is_visible:
                    break
            except:
                pass

        if not is_visible:
            raise Exception(f"Target element not visible after 5 attempts: {target_locator}")

    async def click_element_bounding_box(self, page: Page, locator: str):
        box = await page.locator(locator).bounding_box()
        if not box:
            raise Exception(f"Could not find bounding box for: {locator}")

        await page.mouse.click(
            box["x"] + box["width"] / 2,
            box["y"] + box["height"] / 2
        )
