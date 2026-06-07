/* there are three ways two capture the screenshot 
capture visible area
Capture screenshot for fll page
capture screenshot for specific area*/

import { test, expect, chromium, Locator } from '@playwright/test'

test('screenshot', async ({ page }) => {

   await  page.goto('https://demowebshop.tricentis.com/login')

   //will capture visible area is we rerun it 
   // willcapture the screenshot sot agin and update at thesame path
    //await page.screenshot({path: 'screenshots1/homepage.png'})

    const timestamp = Date.now()

    /// will preserve the screenshot because added the time every millisecont and makes the file name unique

    //await page.screenshot({path: `screenshots1/homepage${timestamp}.png`})
// full page
   await page.screenshot({
  path: `screenshots1/homepagefuu-${timestamp}.png`,
  fullPage: true
});

    })

    test('Screenshots for specific', async ({page}) => {
    await page.goto('https://demowebshop.tricentis.com/');

    const timestamp = Date.now();

   //specific area
    // const logo = page.locator('[alt="Tricentis Demo Web Shop"]')
    const logo = page.getByAltText('Tricentis Demo Web Shop')
    await logo.screenshot({
        path: `screenshots/homepage${timestamp}.png`
    })
});
