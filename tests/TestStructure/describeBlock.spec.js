import { test , expect } from '@playwright/test';

test.describe('Login Suit', ()=>{

    test('Valid Login', async({page})=>{
        await page.goto('https://www.saucedemo.com/');
        await page.locator('#user-name').fill('standard_user');
        await page.locator('#password').fill('secret_sauce');
        await page.locator('#login-button').click();
        console.log('Login Valid');
    });

    test('InValid Login', async({page})=>{
        await page.goto('https://www.saucedemo.com/');
        await page.locator('#user-name').fill('standard_users');
        await page.locator('#password').fill('secret_sauce');
        await page.locator('#login-button').click();
        console.log('Login InValid');
    });
});


// beforeEach() executes before every test inside the describe block
// afterEach() executes after every test inside the describe block 


test.describe('Nested Describe Blocks', () => {
    test.describe('Login Suit', ()=>{

        test.beforeEach('Valid Login', async({page})=>{
            await page.goto('https://www.saucedemo.com/');
            await page.locator('#user-name').fill('standard_user');
            await page.locator('#password').fill('secret_sauce');
            await page.locator('#login-button').click();
            console.log('Login Valid');
        });

        test.afterEach('InValid Login', async({page})=>{
            await page.goto('https://www.saucedemo.com/');
            await page.locator('#user-name').fill('standard_users');
            await page.locator('#password').fill('secret_sauce');
            await page.locator('#login-button').click();
            console.log('Login InValid');
        });

        test('Verify Login1', async({page})=>{
            // await page.goto('https://www.saucedemo.com/');
            // await page.locator('#user-name').fill('standard_user');
            // await page.locator('#password').fill('secret_sauce');
            // await page.locator('#login-button').click();
            // await expect(page.locator('.header_label')).toBeVisible();
            console.log('Login Verified1');
        });
    });

    test.describe('Verify Login', ()=>{

        test('Verify Login', async({page})=>{
            await page.goto('https://www.saucedemo.com/');
            await page.locator('#user-name').fill('standard_user');
            await page.locator('#password').fill('secret_sauce');
            await page.locator('#login-button').click();
            await expect(page.locator('.header_label')).toBeVisible();
            console.log('Login Verified');
        });
    });
});