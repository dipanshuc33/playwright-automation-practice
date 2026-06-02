import test, { expect } from "@playwright/test";

/* page is a fixture which is give by is is automatically by playwright 
aynnc and await wil also cpme together  */



test.beforeEach(async ({ page }) => {
    await page.goto('https://playground.bondaracademy.com/')

    await page.getByText('Forms').click()

})
test('test case 1', async ({ page }) => {
    await page.getByText('Form Layouts').click()
    await page.locator('nb-card nb-radio :text-is("Option 1")').click()

})

test('test case 2', async ({ page }) => {
    await page.getByText('Datepicker').click()
})

test('test case 3', async ({ page }) => {
    await page.getByText('Form Layouts').click()
    //method chaining
    //await page.locator('nb-card nb-radio').getByText("Option 2").click()
    //await page.locator('nb-card').locator('nb-radio').getByText("Option 2").click()
    await page.locator('nb-card').locator('nb-radio').locator(':text-is("Option 1")').click()

})

test('test case 4', async ({ page }) => {
    await page.getByText('Forms').click()
    await page.getByText('Form Layouts').click()
    await page.locator('nb-card').filter({ hasText: "Basic Form" })
        .getByRole('textbox', { name: "Email address" }).fill('dipanshu@123')
    await page.locator('nb-card').filter({ hasText: "Basic Form" })
        .getByRole('textbox', { name: "password" }).fill('dipanshu@123')
    await page.locator('nb-card').filter({ hasText: "Basic Form" })
        .getByRole('button', { name: "SUBMIT" }).click()
})

test('test case 5', async ({ page }) => {
    await page.getByText('Forms').click()

    const value = page.locator('nb-card').filter({ hasText: "Basic Form" })
    await page.getByText('Form Layouts').click() 
    const emailfield = value.getByRole('textbox', { name: "Email address" })
    await emailfield.fill('dipanshu@123')
    await value.getByRole('textbox', { name: "password" }).fill('dipanshu@123')
    await value.getByRole('button', { name: "SUBMIT" }).click()

    await expect(emailfield).toHaveValue('dipanshu@123')
    //Value extraction
    console.log(await value.getByRole('button').innerText()) //styled text visible on screen
    console.log(await value.getByRole('button').textContent()) // Raw text 
    const emailvalue= await emailfield.inputValue()
    console.log('emailvalue')

})


