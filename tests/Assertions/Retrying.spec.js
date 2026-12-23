import {test, expect } from '@playwright/test';

test('Auto Retrying Assertion Example', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');

    await page.locator('#user-name').fill('standard_user');
    await page.locator('#password').fill('secret_sauce');
    await page.locator('#login-button').click();

    // Auto-retrying assertion
    await expect(page.locator('.inventory_list')).toBeVisible();

    // Automatically retries until element becomes visible
    await expect(page.locator('.inventory_item')).toHaveCount(6);

    await expect(page).toHaveURL(/inventory.html/);
    console.log('Auto-retrying assertions passed');
});

test('Non Retrying Assertion Example', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');
    const title = await page.title();

    // Non-retrying assertion
    expect(title).toBe('Swag Labs');

    // Get current URL
    const url = page.url();

    // Non-retrying assertion
    expect(url).toContain('saucedemo.com');
    await page.locator('#user-name').fill('standard_user');
    await page.locator('#password').fill('secret_sauce');
    await page.locator('#login-button').click();
    const productCount = await page.locator('.inventory_item').count();
});

test('toBeTruthy ', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');
    const title = await page.title();
    expect(title).toBeTruthy();

});

test('toEqual', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');
    const username = await page.locator('#user-name').getAttribute('placeholder');
    expect(username).toEqual('Username');

});
