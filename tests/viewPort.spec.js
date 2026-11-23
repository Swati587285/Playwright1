import { test, chromium } from '@playwright/test';

test('View Port', async () => {

    const browser = await chromium.launch({
        headless: false
    });

    const context = await browser.newContext({
        viewport: {
            width: 900,
            height: 1024
        }
    });

    const page = await context.newPage();

    await page.goto('https://www.google.com');

    await page.waitForTimeout(3000);

    await browser.close();
});

