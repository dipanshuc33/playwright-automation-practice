import { test, expect, chromium } from '@playwright/test'

test('how pagefixture internall works', async () => {
    const browser = await chromium.launch()
    const context = await browser.newContext()

    const page1 = await context.newPage()
    const page2 = await context.newPage()

    await page1.pause()
  
})

// multitab scenarios
// multi User scenarios -- not possible in selenium


test('Multi User scenario', async () => {
    const browser = await chromium.launch()
    const context1 = await browser.newContext()

    const page1 = await context1.newPage()
    await page1.goto('https://conduit.bondaracademy.com/login')
    await page1.getByPlaceholder('Email').fill('dipanshu@c33')
    await page1.getByPlaceholder('Password').fill('12345678')
    await page1.getByRole('button',{name :'Sign in'}).click()

     const context2 = await browser.newContext()     /// Isolate profile
     const page2 = await context2.newPage()
     await page2.goto('https://conduit.bondaracademy.com/login')

    await page1.pause()
  
})


test('multitab profile', async () => {
    const browser = await chromium.launch()
    const context = await browser.newContext() // same profile will be used for two tabs

    const page1 = await context.newPage()
    const page2 = await context.newPage()

    await page1.goto('https://conduit.bondaracademy.com/login')
    await page1.getByPlaceholder('Email').fill('dipanshu@c33')
    await page1.getByPlaceholder('Password').fill('12345678')
    await page1.getByRole('button',{name :'Sign in'}).click()

    await page2.goto('https://conduit.bondaracademy.com/login')

    await page1.pause()
  
})

test.only('multitab profile orangeHRM', async ({browser}) => {
    //const browser = await chromium.launch()
    const context = await browser.newContext() // same profile will be used for two tabs

    const page1 = await context.newPage()
    
    await page1.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    await expect(page1).toHaveTitle('OrangeHRM')

    const pagePromise = context.waitForEvent('page')
    await page1.getByRole('link',{name:'OrangeHRM, Inc'}).click()

    const newpage =  await pagePromise
    await page1.bringToFront() // to bring the focus on this page
    
    await page1.pause()
  
})



