import { test, chromium, firefox, webkit } from '@playwright/test';

test('Launching different browsers', async () => {

    for (const browserType of [chromium, firefox, webkit]) {

        const browser = await browserType.launch({
            headless: false
        });

        const page = await browser.newPage();

        await page.goto('https://www.google.com/');

        await page.waitForTimeout(3000);

        await browser.close();
    }

});
// Playwright.config.js setting will not override the current test file setting

//only using single browser
test('Launching single browser', async () => {

    const browser = await firefox.launch({
        headless: false
    });

    const page = await browser.newPage();

    await page.goto('https://www.google.com/');

    await page.waitForTimeout(3000);

    await browser.close();

});
