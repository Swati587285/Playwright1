import { test, expect } from '@playwright/test';

test('Textbox Interactions', async ({ page }) => {

    await page.goto('https://opensource-demo.orangehrmlive.com/');
    await page.waitForTimeout(2000);

    await page.locator('input[name="username"]').fill('Admin');
    await page.locator('input[name="password"]').fill('admin123');
    await page.waitForTimeout(2000);

    //Verify username
    await expect(page.locator('input[name="username"]')).toHaveValue('Admin');

    //Verify password field is visible
    await expect(page.locator('input[name="password"]')).toBeVisible();

    // Clear username textbox
    await page.locator('input[name="username"]').clear();
    await page.waitForTimeout(2000);

    // Enter username again using type
    await page.locator('input[name="username"]').fill('Admin');
    await page.waitForTimeout(2000);

    //Get username textbox value
    const username = await page.locator('input[name="username"]').inputValue();
    console.log('Username:', username);

    // Click login button
    await page.locator('button[type="submit"]').click();

    // Verify successful login
    await expect(page).toHaveURL(/dashboard/);
    console.log('Login successful');
    await page.waitForTimeout(3000);

});