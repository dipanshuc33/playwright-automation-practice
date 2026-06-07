
import { test, expect, chromium, Locator } from '@playwright/test'
// test time tells us how long the test case will take to un
// global time out we can set time out globally for all test cases default is 30 sec
// we can timeout for assertion globaly and test case level but test case level one
//  will override the gloval setting for that test cases.

test('timeout',async ({ page }) => {
 // test case level time out we can specify for the particular timeout est case level one
//  will override the gloval setting
 test.setTimeout(60_000) 
    await page.goto('https://playground.bondaracademy.com/')
   
    //await page.getByText('Forms').click()

    // assertion time out defaut time out 5 sec
    //await expect(page).toHaveURL('https://playground.bondaracademy.com',{timeout:7000})
    await expect(page).toHaveURL('https://playground.bondaracademy.com/pages/iot-dashboard',{timeout:7000});

  test.slow() // this increases the  triple of the globle time ideally should be wtitten at the first line 
})