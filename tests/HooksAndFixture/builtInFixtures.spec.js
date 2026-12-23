const { test } = require('@playwright/test');

/*A fixture is a reusable setup and teardown 
mechanism that provides everything a test needs to execute*/

//Browser fixture - Used to access the browser instance
test('Browser fixture', async ({ browser }) => {
    console.log('Browser launched');
    console.log(browser.browserType().name());

});

//Page fixture - Used to interact with web elements
test('Page fixture', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
    await page.locator('#user-name').fill('standard_user');
    await page.locator('#password').fill('secret_sauce');
    await page.locator('#login-button').click();
    await expect(page).toHaveURL(/inventory/);
});

//Context fixture- Used to access the browser context
test('Context fixture', async ({ context }) => {
    const page = await context.newPage();
    await page.goto('https://www.saucedemo.com/');
    console.log('Context created');
});

//BrowserName - Used to identify which browser is executing the test
test('Browser name fixture', async ({ browserName }) => {
    console.log('Browser:', browserName);
});

//BaseURL
test('Login test', async ({ page }) => {
    await page.goto('/');
});
