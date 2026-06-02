import { expect, test } from "@playwright/test";

test("assertion learning", async ({ page }) => {
    await page.goto('https://playground.bondaracademy.com/')
    const Value = 5
    expect(Value).toBe(5)    // General assertion 
    expect.soft(Value).toBe(5) //soft assertion
    //await expect(Value).toHaveText(5)  //locator assertion can only be us with the locatotr object 
    await page.getByText('Forms').click()
    const value = page.locator('nb-card').filter({ hasText: "Basic Form" })
    await page.getByText('Form Layouts').click()
    const emailfield = value.getByRole('textbox', { name: "Email address" })
    await expect(emailfield).toHaveText('Email') //locator assertion

})