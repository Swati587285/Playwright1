const { test, expect } = require('@playwright/test');

test('My first Playwright test', async ({ page }) => {

    await page.goto('https://www.google.com');

    //await expect(page).toHaveTitle(/Google/);

});


//using gui extension in vs code - didnt get

