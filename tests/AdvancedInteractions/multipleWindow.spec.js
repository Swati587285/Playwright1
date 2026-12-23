import {test, chromium  } from '@playwright/test';

test('Mulitple Window', async () => {
    const browser = await chromium.launch({
        headless: false
    });
    const context = await browser.newContext();
    const page1 = await context.newPage();
    await page1.goto('https://demoqa.com/browser-windows');
    console.log("Parent page opened");

    //Handle New Tab
    const [page2] = await Promise.all([
        context.waitForEvent('page'),
        page1.locator('#tabButton').click()
    ]);
    console.log("New tab opened");
    console.log('Page2 URL:', page2.url());
    
    //Switch back to parent page
    await page1.bringToFront();
    console.log("Switched to Parent Page");

    const [page3] = await Promise.all([
        context.waitForEvent('page'),
        page1.locator('#windowButton').click()
    ]);

    console.log("New popup opened");
    console.log('Page3 URL:', page3.url());
});