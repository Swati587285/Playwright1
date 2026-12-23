import { test, expect } from '@playwright/test';

async function verifyLogin(page) {

    const url = page.url();
    if (!url.includes('inventory.html')) {throw new Error('Login failed');}
    console.log('Login successful');
}

test('Custom Assertion Example', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');
    await page.locator('#user-name').fill('standard_user');
    await page.locator('#password').fill('secret_sauce');
    await page.locator('#login-button').click();
    await verifyLogin(page);
});

//Example2
async function verifyElementVisible(locator) {

    const visible = await locator.isVisible();
    if (!visible) {throw new Error('Element is not visible');}
    console.log('Element is visible');

}

test('Custom Visibility Assertion', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
    const username = page.locator('#user-name');
    await verifyElementVisible(username);
});