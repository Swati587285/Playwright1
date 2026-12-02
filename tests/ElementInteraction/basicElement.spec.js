import { test, expect } from '@playwright/test';

test('Basic Element Interaction', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');
    await page.waitForTimeout(2000);

    // Textbox interaction
    await page.locator('#user-name').fill('standard_user');
    await page.locator('#password').fill('secret_sauce');
    await page.waitForTimeout(2000);

    // Verify textbox value
    await expect(page.locator('#user-name')).toHaveValue('standard_user');

    // Clear and re-enter text
    await page.locator('#user-name').clear();
    await page.locator('#user-name').fill('standard_user');//type and fill
    await page.waitForTimeout(3000);

    //  Button interaction - Left click
    await page.locator('#login-button').click();
    await page.waitForTimeout(2000);

    // Verify successful login
    await expect(page).toHaveURL(/inventory/);

    // Mouse actions
    // Hover
    await page.locator('.shopping_cart_link').hover();

    // Left click
    await page.locator('#add-to-cart-sauce-labs-backpack').click();
    await page.waitForTimeout(2000);

    // Verify cart count
    await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
    await page.waitForTimeout(2000);

    // Double click example
    await page.locator('.shopping_cart_link').dblclick();
    await expect(page).toHaveURL(/cart/);

    // Keyboard actions
    await page.keyboard.press('Tab');
    await page.keyboard.press('Enter');
    await page.waitForTimeout(2000);

    // Verify page title
    await expect(page).toHaveTitle('Swag Labs');
    console.log('Page title verified');
    await page.waitForTimeout(2000);

});