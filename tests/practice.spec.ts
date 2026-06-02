import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  await page.locator('#user-name').fill("standard_user")
  await page.getByPlaceholder('Password').fill("secret_sauce")
  //await page.locator('#login-button').click() 
  await page.locator('[id="login-button"]').click()



});