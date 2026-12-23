import { test, expect } from '@playwright/test';

test('Auto Waiting ', async ({ page }) => {
    await page.goto('https://demoqa.com/text-box');

    // Auto-waiting before filling input
    await page.locator('#userName').fill('Swati');

    // Auto-waiting before filling email
    await page.locator('#userEmail').fill('swati@gmail.com');

    // Auto-waiting before filling current address
    await page.locator('#currentAddress').fill('Delhi, India');

    // Auto-waiting before filling permanent address
    await page.locator('#permanentAddress').fill('Mumbai, India');

    // Auto-waiting before clicking submit button
    await page.locator('#submit').click();
    await expect(page.locator('#output')).toBeVisible();

    // Verify submitted username
    await expect(page.locator('#name')).toHaveText('Name:Swati');
    console.log('Auto-waiting test passed successfully!');
});

test('Auto wait for button', async ({ page }) => {
    await page.goto('https://demoqa.com/buttons');

    // Playwright automatically waits until the button is ready to receive a click.
    await page.getByRole('button', {name: 'Click Me'}).click();
    await expect(page.locator('#dynamicClickMessage')).toBeVisible();
});

test('Auto waiting assertions', async ({ page }) => {

    await page.goto('https://demoqa.com/text-box');

    // Wait until element is visible
    await expect(page.locator('#userName')).toBeVisible();

    // Wait until element is enabled
    await expect(page.locator('#submit')).toBeEnabled();

    // Fill automatically waits for actionability
    await page.locator('#userName').fill('Testing');

    // Verify entered value
    await expect(page.locator('#userName')).toHaveValue('Testing');
});