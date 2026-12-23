import { test, expect } from '@playwright/test';

test('Attached State', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');
    const username = page.locator('#user-name');
    await username.waitFor({
        state: 'attached',
        timeout: 5000
    });
    console.log('Username element is attached to DOM');
});

test('Wait for Detached State', async ({ page }) => {

    await page.goto('https://demoqa.com/text-box');
    const username = page.locator('#userName');
    await username.waitFor({
        state: 'attached'
    });

    // Remove element from DOM
    await page.evaluate(() => {
        document.querySelector('#userName').remove();
    });
    await username.waitFor({
        state: 'detached',
        timeout: 5000
    });
    console.log('Element is detached from DOM');
});

test('Visible State', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');
    const username = page.locator('#user-name');
    await username.waitFor({
        state: 'visible',
        timeout: 5000
    });
    console.log('Username field is visible');

});

test('Wait for Hidden State', async ({ page }) => {

    await page.goto('https://demoqa.com/text-box');
    const username = page.locator('#userName');

    // Initially visible
    await username.waitFor({
        state: 'visible'
    });

    // Hide the element
    await page.evaluate(() => {
        document.querySelector('#userName').style.display = 'none';
    });

    // Wait until hidden
    await username.waitFor({
        state: 'hidden',
        timeout: 5000
    });
    console.log('Element is hidden');

});