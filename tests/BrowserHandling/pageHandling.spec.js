import { test, chromium, expect} from '@playwright/test';

test('Page Handling', async () => {

     const browser = await chromium.launch({
        headless: false
    });

    const context = await browser.newContext();

    // First tab
    const page1 = await context.newPage();

    await page1.goto('https://www.google.com');

    // Second tab
    const page2 = await context.newPage();

    await page2.goto('https://www.amazon.com');

    console.log("Page 1 URL:", page1.url());

    console.log("Page 2 URL:", page2.url());

    console.log("Page 1 Title:", await page1.title());

    await page2.waitForTimeout(3000);

    await page2.close();

    await browser.close();

});
//Page Navigation

test('Amazon Page Navigation', async () => {

    const browser = await chromium.launch({
        headless: false
    });

    const page = await browser.newPage();

    // Step 1: Open Amazon
    await page.goto('https://www.amazon.com');

    // Step 2: Search for a laptop
    await page.locator('#twotabsearchtextbox')
        .fill('HP Laptop');

    // Step 3: Click Search
    await page.locator('#nav-search-submit-button').click();

    await page.waitForTimeout(3000);

    await browser.close();

});


//new tab
test('Handle a new tab', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/windows');

  const popupPromise = page.waitForEvent('popup');

  await page.getByText('Click Here').click();

  const popup = await popupPromise;

  await expect(popup).toHaveURL(/\/windows\/new/);

  await expect(popup.locator('h3')).toHaveText('New Window');
});