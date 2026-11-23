const { test, expect } = require('@playwright/test');

test('My first Playwright test', async ({ page }) => {

    await page.goto('https://www.google.com');

    //await expect(page).toHaveTitle(/Google/);

});
  /*

Error displayed: 

PS C:\Users\swatik\Desktop\Playwright> npx playwright test tests/first.js             
Error: No tests found.
Make sure that arguments are regular expressions matching test files.
You may need to escape symbols like "$" or "*" and quote the arguments.
*/