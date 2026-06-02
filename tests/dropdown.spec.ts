import { expect, test } from "@playwright/test";

test("dropdown", async ({ page }) => {
    await page.goto('http://127.0.0.1:5500/practice-websites-20260528T120219Z-3-001/practice-websites/automationpy.html')
    const countrydropdown = page.getByLabel('Country:')
    await countrydropdown.scrollIntoViewIfNeeded()
    await countrydropdown.selectOption('Canada')
    await countrydropdown.selectOption({value:'china'})
    await countrydropdown.selectOption({label:'Australia'})
    const optionscount = countrydropdown.locator('option')

    await expect(optionscount).toHaveCount(10)

    console.log(await optionscount.allInnerTexts())
    //wrongconsole.log(optionscount)

    console.log(await optionscount.allTextContents())

    await page.pause()

})