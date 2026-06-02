import { test, expect } from '@playwright/test'

test('double click', async ({ page }) => {
  await page.goto('http://127.0.0.1:5500/practice-websites-20260528T120219Z-3-001/practice-websites/automationpy.html')
   await expect(page.locator('#field2')).toBeEmpty()
  await page.getByRole('button',{name:'Copy Text'}).dblclick()
  await expect(page.locator('#field2')).toHaveValue('Hello World!')

  await page.pause()
  
})

test
('drag and drop', async ({ page }) => {
  await page.goto('http://127.0.0.1:5500/practice-websites-20260528T120219Z-3-001/practice-websites/automationpy.html')
  //source
  const drag = page.locator('#draggable')
  ///Target
  const drop = page.locator('#droppable')
  //syntax source.dragTO(drop)

  await drag.dragTo(drop)

  await page.pause()
  
})

test('hover', async ({ page }) => {
  await page.goto('http://127.0.0.1:5500/practice-websites-20260528T120219Z-3-001/practice-websites/automationpy.html')
   await page.getByRole('button', { name: 'Point Me' }).hover();


  await page.pause()
  
})

test.only('right click', async ({ page }) => {
  await page.goto('http://127.0.0.1:5500/practice-websites-20260528T120219Z-3-001/practice-websites/automationpy.html')
   await page.getByRole('button', { name: 'START' }).click({button:'right'});


  await page.pause()
  
})




