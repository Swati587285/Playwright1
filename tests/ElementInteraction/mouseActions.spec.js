import { test } from '@playwright/test';

test('Textbox interaction', async ({ page }) => {

await page.goto('http://advantageonlineshopping.com/#/');

// Generic click
const downArrow= page.locator('img[src$="arrow.svg"]');
//downArrow.click();

//downArrow.dblclick(); 

//downArrow.click({button:'right'});

const button= page.locator('#see_offer_btn');
await button.hover();

await page.waitForTimeout(3000);



});

test('Tooltip on Hover', async ({ page }) => {

    await page.goto('https://jqueryui.com/tooltip/');
    const frame = page.frameLocator('.demo-frame');
    const age = frame.locator('#age');
    await age.hover();
    const tooltip = frame.locator('.ui-tooltip');
    console.log('Tooltip displayed successfully');
    await page.waitForTimeout(2000);

});