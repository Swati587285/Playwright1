import { test, expect } from '@playwright/test';

test('Keyboard Actions', async ({ page }) => {
    await page.goto('https://demoqa.com/text-box');

    const username = page.locator('#userName');
    await username.fill('John Peter');
    await page.locator('#userEmail').fill('john@gmail.com');
    const address = page.locator('#currentAddress');
    await address.fill('Delhi India');
    await page.waitForTimeout(3000);

    // Select all text using Ctrl+A
    await address.click();
    await page.keyboard.press('Control+A');
    await page.waitForTimeout(2000);

    // Copy text using Ctrl+C
    await page.keyboard.press('Control+C');
    await page.waitForTimeout(2000);

    // Paste text using Ctrl+V
    await page.keyboard.press('Control+V');
    await page.waitForTimeout(2000);

    // Press Tab
    await page.keyboard.press('Tab');
    await page.waitForTimeout(2000);

    // Enter permanent address
    await page.locator('#permanentAddress').fill('Mumbai India');
    await page.waitForTimeout(2000);

    // Press Backspace
    await page.locator('#permanentAddress').press('End');
    await page.keyboard.press('Backspace');
    await page.waitForTimeout(2000);

    // Verify username
    await expect(username).toHaveValue('John Peter');

    //  Click Submit button
    await page.locator('#submit').click();

    // Verify submitted result
    await expect(page.locator('#output')).toBeVisible();
    console.log('Keyboard actions completed successfully');
    await page.waitForTimeout(3000);

});