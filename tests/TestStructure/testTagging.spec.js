import {test, expect} from '@playwright/test';

//Test tagging is a technique used to categorize test cases using labels such as @smoke, @regression, and @sanity
test('Verify login functionality', {tag: '@smoke'}, async ({ page }) => {

    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    console.log('Opened URL');
});

test('Verify search functionality', {tag: '@regression'}, async ({ page }) => {

    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    await page.locator('[name="username"]').fill('Admin');
    await page.locator('[name="password"]').fill('admin123');
    await page.locator('[class*="login-button"]').click();
    console.log('Login Successful');
});

test('Verify checkout functionality', {tag: ['@smoke', '@regression']}, async ({ page }) => {

    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    await page.locator('[name="username"]').fill('Admin');
    await page.locator('[name="password"]').fill('admin123');
    await page.locator('[class*="login-button"]').click();
    await page.locator('[placeholder="Search"]').click();
    await page.locator('[placeholder="Search"]').fill('time')
    
});

//AND
