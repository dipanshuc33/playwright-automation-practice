import { expect, test } from "@playwright/test";

test("test case 1", async ({ page }) => {
    await page.goto('http://127.0.0.1:5500/practice-websites-20260528T120219Z-3-001/practice-websites/automationpy.html')
    await page.locator('#name').fill('piyush')
    //await page.locator('[Enter Name]').fill('Dipanshu')

    await expect(page.locator('#name')).toBeVisible()
    await expect(page.locator('#name')).toBeEnabled();
    await page.pause()

})

test("test case 2 radiobutton", async ({ page }) => {
    await page.goto('http://127.0.0.1:5500/practice-websites-20260528T120219Z-3-001/practice-websites/automationpy.html')
    await expect(page.getByLabel('female')).not.toBeChecked()
    await page.getByLabel('female').check()
    await expect(page.getByLabel('female')).toBeChecked()

    await page.pause(

    )

}) 
test.only("test case 2 checkbox", async ({ page }) => {
    await page.goto('http://127.0.0.1:5500/practice-websites-20260528T120219Z-3-001/practice-websites/automationpy.html')
    /*await expect(page.getByLabel('sunday')).not.toBeChecked()
    await page.getByLabel('sunday').check()
    await expect(page.getByLabel('sunday')).toBeChecked()

    await page.pause()*/

    const sundaycheckbox= page.getByRole('checkbox', { name:'Sunday', exact: true}) 
    await expect(sundaycheckbox).not.toBeChecked()
    await (sundaycheckbox).check()
    await expect(sundaycheckbox).toBeChecked()
    
const days = ['Monday','Tuesday','Wednesday','Thursday']

for (const day of days){
    const shorten =page.getByRole('checkbox', { name: day, exact: true})
   await expect(shorten).not.toBeChecked()
   await shorten.check()
   await expect(shorten).toBeChecked()
}

await page.pause()
}) 


