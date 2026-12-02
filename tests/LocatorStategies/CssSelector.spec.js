import { test, chromium } from '@playwright/test';

test('Locators',async () => {
    const browser = await chromium.launch({
        headless: false
    });

    const page = await browser.newPage();

    await page.goto('https://www.saucedemo.com/');
    //await page.waitForTimeout(3000);

    await page.locator('#user-name').fill('standard_user'); // Locate username using ID CSS locator
    //await page.waitForTimeout(3000);

    await page.locator('#password').fill('secret_sauce');
    //await page.waitForTimeout(3000);

    //await page.locator('[type="submit"]').click();
    await page.locator('#login-button').click();
    //await page.waitForTimeout(3000);
    await page.locator('.inventory_item_name').first().click();
    //await page.waitForTimeout(3000);

    // Return to products page
    await page.goBack();
    //await page.waitForTimeout(3000);

    await page.locator('button').first().click(); //locator using tag name
    //await page.waitForTimeout(3000);

    await page.locator('div.inventory_item > div.inventory_item_description') //Parent child relationship
        .first()
        .locator('button')
        .click();
    await page.waitForTimeout(3000);
    console.log('Add to cart clicked using parent-child locator');

    await browser.close();

});