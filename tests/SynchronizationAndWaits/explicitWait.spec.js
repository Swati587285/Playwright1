// locator.waitFor() Wait for an element state
// page.waitForSelector() Wait for an element selector
// page.waitForURL() Wait for URL change
// page.waitForLoadState() Wait for page loading state
// page.waitForResponse() Wait for API response ..imp
// page.waitForRequest() Wait for a network request
// page.waitForFunction() Wait until a JavaScript condition becomes true
// page.waitForEvent() Wait for a browser event

import { test, expect } from '@playwright/test';

test('Explicit wait for visibility', async ({ page }) => {

    await page.goto('https://demoqa.com/text-box');
    const username = page.locator('#userName');

    // Explicit wait
    await username.waitFor({
        state: 'visible',
        timeout: 2000
    });

    await username.fill('swati');
    console.log('Element is visible and text entered');
});

test('Wait for selector', async ({ page }) => {

    await page.goto('https://demoqa.com/text-box');

    // Wait until element appears
    await page.waitForSelector('#userName', {
        state: 'visible',
        timeout: 2000
    });

    await page.locator('#userName').fill('Testing');
    await expect(page.locator('#userName')).toHaveValue('Testing');
});

test('Wait for URL', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');
    await page.locator('#user-name').fill('standard_user');
    await page.locator('#password').fill('secret_sauce');
    await page.locator('#login-button').click();
    // Start waiting for navigation before clicking
    const navigationPromise = page.waitForURL('**/inventory.html');
    await navigationPromise;
    console.log('Successfully navigated to inventory page');

});

test('Wait for page load state', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');
    await page.waitForLoadState('domcontentloaded');
    console.log('DOM content loaded');
    await page.waitForLoadState('load');
    console.log('Page fully loaded');

});
//netwrokidel

test('Wait for popup event', async ({ page }) => {

    await page.setContent(`
        <button onclick="window.open('https://example.com')">
            Open Popup
        </button>
    `);

    const popupPromise = page.waitForEvent('popup');
    await page.locator('button').click();
    const popup = await popupPromise;
    await popup.waitForLoadState();
    console.log('Popup URL:', popup.url());
    await expect(popup).toHaveURL('https://example.com/');

});