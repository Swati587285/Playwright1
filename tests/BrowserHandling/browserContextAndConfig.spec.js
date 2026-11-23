import {test, chromium } from '@playwright/test';

test('Browser Contexts and Config', async () => {

    const browser = await chromium.launch({
        headless: false
    });

    // User 1 context
    const context1 = await browser.newContext();

    const page1 = await context1.newPage();

    await page1.goto('https://www.google.com');

    // User 2 context
    const context2 = await browser.newContext();

    const page2 = await context2.newPage();

    await page2.goto('https://www.amazon.com');

    await browser.close();
});