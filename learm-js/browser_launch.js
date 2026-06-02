const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();   // Launch browser
  const page = await browser.newPage();      // Open new tab
  await page.goto('https://www.google.com/');    // Navigate to website

  await browser.close();                     // Close browser
})();

for(str1 of "piyush"){
  console.log(str1.reverse())
}