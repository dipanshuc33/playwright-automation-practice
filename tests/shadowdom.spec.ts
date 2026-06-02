import { test, expect, chromium, Locator } from '@playwright/test'

test('shadow dom 1', async ({ page }) => {
// shadow dom inside shadow dom or shadow dom Inside page
    await page.goto('https://selectorshub.com/iframe-in-shadow-dom/')
    await page.locator('#pizza').fill('andndd')
    // in playwright for shadow dom can be used as normallocator and it is called autopiercing and 
    // no extra code will be written like selenium. in selenium we need cross the boundary of the shadow dom
      await page.pause()

    })

    test.only('shadow dom 2', async ({ page }) => {

    await page.goto('https://selectorshub.com/shadow-dom-in-iframe/')

    await page.frameLocator('#pact').first().locator('#tea').fill('masaltea')
   
// shadow inside the Iframe of something inside IFrame 
     await page.pause()

    })
