import { test, expect } from '@playwright/test';

test.describe('Test Hooks', () => {

    // Runs once before all test cases
    test.beforeAll(async ({ browser }) => {
        console.log('1. Before All - Starting test execution');
    });

    // Runs before every test case
    test.beforeEach(async ({ page }) => {
        console.log('2. Before Each - Opening application');
        await page.goto('https://testautomationpractice.blogspot.com/');
    });

    // Test Case 1
    test('Verify page title', async ({ page }) => {
        console.log('3. Test Case 1 - Verify page title');
       await expect(page).toHaveTitle('Automation Testing Practice');
    });

    // Test Case 2
    test('Verify text feild is enabled', async ({ page }) => {
        console.log('4. Test Case 2 - Verify text feild is enabled');
        //await page.locator('#name').isEnabled();
    });

    // Test Case 3
    test('Enter Name', async ({ page }) => {
        console.log('5. Test Case 3 - Enter Name');
        //await page.locator('#name').fill('Swati');
    });

    // Runs after every test case
    test.afterEach(async ({ page }) => {
        console.log('6. After Each - Test completed');
    });

    // Runs once after all test cases
    test.afterAll(async () => {
        console.log('7. After All - All tests completed');
    });
});


test.describe('Login Module', () => {

    test.beforeEach(async ({ page }) => {
        await page.goto('https://www.saucedemo.com/');
    });

    test('Valid login', async () => {
        console.log('Login test');
    });

    test('Invalid login', async () => {
        console.log('Invalid login test');
    });

});


//Example 2
test.describe.parallel('Login Test Suite', () => {

    test('Test 1 - Valid Login', async ({ page }) => {
        await page.goto('https://www.saucedemo.com/');
        await page.locator('#user-name').fill('standard_user');
        await page.locator('#password').fill('secret_sauce');
        await page.locator('#login-button').click();
    });

    test('Test 2 - Invalid Login', async ({ page }) => {
        await page.goto('https://www.saucedemo.com/');
        await page.locator('#user-name').fill('standard_user');
        await page.locator('#password').fill('secret_sauce1');
        await page.locator('#login-button').click();
        //await expect(page.locator('.error-message')).toBeVisible();
    });

    test('Test 3 - Empty Login', async ({ page }) => {
        await page.goto('https://www.saucedemo.com/');
        await page.locator('#login-button').click();
    });

});

