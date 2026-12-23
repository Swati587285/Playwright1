import {test, expect } from '@playwright/test';

test('Hard Assertion Example', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');
    console.log('Test execution started');

    // Assertion 1
    await expect(page).toHaveTitle('Swag Labs');
    console.log('Assertion 1 Passed: Title verified');

    // Assertion 2
    await expect(page.locator('#user-name')).toBeVisible();
    console.log('Assertion 2 Passed: Username visible');

    // Assertion 3 - Intentionally failing
    await expect(page.locator('#password')).toHaveText('Password');
    console.log('Assertion 3 Passed');

    // This statement will NOT execute
    await expect(page.locator('#login-button')).toBeEnabled();
    console.log('Assertion 4 Passed: Login button enabled');
    console.log('Test execution completed');

});

test('Soft Assertion Example', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');
    console.log('Test execution started');

    // Assertion 1
    await expect.soft(page).toHaveTitle('Swag Labs');
    console.log('Assertion 1 Executed: Title verified');

    // Assertion 2
    await expect.soft(page.locator('#user-name')).toBeVisible();
    console.log('Assertion 2 Executed: Username visible');

    // Assertion 3 - Intentionally failing
    await expect.soft(page.locator('#password')).toHaveText('Password');
    console.log('Assertion 3 Executed');

    // This statement WILL execute
    await expect.soft(page.locator('#login-button')).toBeEnabled();
    console.log('Assertion 4 Executed: Login button enabled');
    console.log('Test execution completed');

});