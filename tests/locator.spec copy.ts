import { test, expect } from '@playwright/test'

test('locator 1', async ({ page }) => {
  await page.goto('https://demoblaze.com/')

  await page.getByRole('link', { name: 'Log in' }).click()
  await page.locator('#loginusername').fill('dipanshuc333@gmail.com')
  await page.locator('#loginpassword').fill('Jabalpur@123')
  await expect(page.getByRole('link', { name: 'Log out' })).toBeHidden()
  await page.getByRole('button', { name: 'Log in' }).click()
  await expect(page.getByRole('link', { name: 'Log out' })).toBeVisible()
  await page.pause()
})

test('for loop', async ({ page }) => {
  await page.goto('https://demoblaze.com/')

  await page.locator('#tbodyid').waitFor()
  const count = await page.locator('h4.card-title a').count()
  for(let i=0; i < count; i++){
    const text =  await page.locator('h4.card-title a').nth(i).innerText()

    if(text === 'Sony vaio i5'){
        await page.locator('h4.card-title a').nth(i).click()
        break
    }

  }

})

test('without loop', async ({ page }) => {

  await page.goto('https://demoblaze.com/')
  await page.locator('h4.card-title a').filter({hasText: 'Sony vaio i5'}).click()

})
