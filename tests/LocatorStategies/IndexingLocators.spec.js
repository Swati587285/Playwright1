import { test, chromium, expect } from '@playwright/test';

test('Indexing locators demonstration', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');

    await page.locator('#user-name').fill('standard_user');
    await page.locator('#password').fill('secret_sauce');
    await page.locator('#login-button').click();

    // Store common locator
    const products = page.locator('.inventory_item');

    // Count products
    const total = await products.count();
    console.log('Total Products:', total);

    // First product
    console.log('First Product:',
        await products.first().innerText());

    // Last product
    console.log('Last Product:',
        await products.last().innerText());

    // Second product
    console.log('Second Product:',
        await products.nth(1).innerText());

    // Third product
    console.log('Third Product:',
        await products.nth(2).innerText());

});