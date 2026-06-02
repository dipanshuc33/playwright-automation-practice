import { test, expect, chromium, Locator } from '@playwright/test'

test('verification of no. column and rows in a table', async ({ page }) => {

    await page.goto('http://127.0.0.1:5500/practice-websites-20260528T120219Z-3-001/practice-websites/automationpy.html')
    const table = page.locator('#productTable')
    //coulumn #productTable thead th
    const column = table.locator('thead th')
    console.log(`no. of column`, await column.count())
    await expect(column).toHaveCount(4) // generis assertions

    expect(await column.count()).toBe(4) // locator assertion always used

    // no. of rows #productTable tbody tr
    const row = table.locator('tbody tr')
    console.log(`no. of rows`, await row.count())
    await expect(row).toHaveCount(5)
    expect(await row.count()).toBe(5)

})

test('selecting particular Item from the table ', async ({ page }) => {

    await page.goto('http://127.0.0.1:5500/practice-websites-20260528T120219Z-3-001/practice-websites/automationpy.html')
    const table = page.locator('#productTable')
    //coulumn #productTable thead th
    const column = table.locator('thead th')
    console.log(`no. of column`, await column.count())
    await expect(column).toHaveCount(4) // generis assertions

    expect(await column.count()).toBe(4) // locator assertion always used

    // no. of rows #productTable tbody tr
    const row = table.locator('tbody tr')


    const rowcount = await table.locator('tbody tr').count()
    console.log(rowcount)

    for (let i = 0; i < rowcount; i++) {
        const ro = row.nth(i)
        const text = await ro.locator('td').nth(1).innerText()
        if (text === 'Smartphone') {
            await ro.locator('input[type="checkbox"]').check()
            console.log("text is box checked")
            break
        }

    }

    await page.pause()

})
    test('selecting particular Item from the table usinf filter method ', async ({ page }) => {

    await page.goto('http://127.0.0.1:5500/practice-websites-20260528T120219Z-3-001/practice-websites/automationpy.html')
    const table = page.locator('#productTable')


    const row = table.locator('tbody tr')

    const matchedrow = row.filter({ hasText: "tablet" })

    await matchedrow.locator('input[type="checkbox"]').check()


    await expect(matchedrow.locator('input[type="checkbox"]')).toBeChecked()

    await page.pause()

})

async function selectProduct(rows: Locator, name: string){
    const  matchedrow = rows.filter({ hasText: name })
    await matchedrow.locator('input[type="checkbox"]').check()
    await expect(matchedrow.locator('input[type="checkbox"]')).toBeChecked()
}

test.only('with functions', async ({ page }) => {

    await page.goto('http://127.0.0.1:5500/practice-websites-20260528T120219Z-3-001/practice-websites/automationpy.html')
     const rows = page.locator('#productTable tbody tr')
     await selectProduct(rows, 'Tablet')
     await selectProduct(rows, 'Smartphone')
     await selectProduct(rows, 'Laptop') 
     await page.pause()

})