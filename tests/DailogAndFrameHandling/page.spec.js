const { test, expect } = require('@playwright/test');
const { chromium } = require('playwright');

//page.waitForEvent()
// test('Page Event', async () => {

//     const browser = await chromium.launch({ headless: false });
//     const page = await browser.newPage();
//     await page.goto('https://testautomationpractice.blogspot.com/');

//     // Wait for dialog event
//     const dialogPromise = page.waitForEvent('dialog');
//     await page.locator('#alertBtn').click({ timeout: 30000 });
//     const dialog = await dialogPromise;
//     console.log('Dialog Type:', dialog.type());
//     console.log('Dialog Message:', dialog.message());
//     await dialog.accept();

// });

//Page error event
test('Page Error Event', async () => {

    const browser = await chromium.launch({ headless: false });
    const page = await browser.newPage();

    page.on('pageerror', error => {
        console.log('Error:', error.message);
    });
    await page.goto('https://example.com');

    // Generate JavaScript error
    await page.evaluate(() => {
        throw new Error('Testing Page Error Event');
    });
    await browser.close();

});

//page event
test('Page Event', async ({ context, page }) => {

    context.on('page', async newPage => {
        console.log('New Page URL:', newPage.url());
        await newPage.waitForLoadState();
        console.log('Title:', await newPage.title());
    });
    await page.goto('https://demoqa.com/browser-windows');
    await page.locator('#tabButton').click();
});


//Popup Event
test('Popup Event' , async () => {
    const browser = await chromium.launch({ headless: false });
    const page = await browser.newPage();
    await page.goto('https://demoqa.com/browser-windows');

    const popupPromise = page.waitForEvent('popup');
    await page.locator('#tabButton').click();
    const popup = await popupPromise;
    console.log('Popup URL:', popup.url());
    console.log('Popup Title:', await popup.title());

    // Interact with popup
    console.log(await popup.locator('#sampleHeading').textContent());
});

//Response Event
test('Response Event', async () => {
    const browser = await chromium.launch({ headless: false });
    const page = await browser.newPage();

    // Listen for network responses
    page.on('response', async response => {
        console.log('Response URL:', response.url());
        console.log('Status Code:', response.status());
        console.log('Status Text:', response.statusText());
    });

    await page.goto('https://www.wikipedia.org');
    await browser.close();
});