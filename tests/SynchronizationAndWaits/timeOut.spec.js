import { test, expect } from '@playwright/test';

test.setTimeout(60000);

//Default: 30 seconds
test('Test Timeout ', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');
    await expect(page.locator('#user-name')).toBeVisible();

});

// Default: No timeout (0) 
test('Action Timeout Example', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');
    await page.locator('#user-name').fill('standard_user', {timeout: 3000});
    await page.locator('#password').fill('secret_sauce', {timeout: 3000});
    await page.locator('#login-button').click({timeout: 2000});

});

//Default: 5 seconds
test('Assertion Timeout Example', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');
    await expect(page.locator('#user-name')).toBeVisible({timeout: 3000});

});

//Default: 30 seconds
test('Navigation Timeout Example', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/', {timeout: 3000});
    await expect(page.locator('#login-button')).toBeVisible();

});

//default timeout and global timeout