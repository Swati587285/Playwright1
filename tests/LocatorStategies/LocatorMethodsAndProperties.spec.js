import { test, chromium } from '@playwright/test';

test('Playwright Locator Properties', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');

    const username = page.locator('#user-name');
    const password = page.locator('#password');
    const loginButton = page.locator('#login-button');

    await username.fill('standard_user');
    await password.fill('secret_sauce');

    // getAttribute()
    console.log('Placeholder:',
    await username.getAttribute('placeholder'));

    // inputValue()
    console.log('Username:',
    await username.inputValue());

    // isVisible()
    console.log('Visible:',
    await loginButton.isVisible());

    // isEnabled()
    console.log('Enabled:',
    await loginButton.isEnabled());

    // isDisabled()
    console.log('Disabled:',
    await loginButton.isDisabled());

    // count()
    console.log('Button count:',
    await loginButton.count());

});

//getByRole()
test('getByRole example', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
    await page.getByRole('textbox', { name: 'Username' })
        .fill('standard_user');
    await page.getByRole('textbox', { name: 'Password' })
        .fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();

});

//getByText()
test('getByText example', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
    await page.locator('#user-name').fill('standard_user');
    await page.locator('#password').fill('secret_sauce');
    await page.locator('#login-button').click();
    await page.getByText('Products', { exact: true }).click();

});

//getByPlaceholder
test('getByPlaceholder example', async ({ page }) => {
    await page.goto('https://demoqa.com/text-box');
    await page.getByPlaceholder('Full Name').fill('John');
    await page.getByPlaceholder('name@example.com')
        .fill('john@gmail.com');
});

//getByLabel()
test('getByLabel example', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
    await page.getByLabel('Username').fill('standard_user');
    await page.getByLabel('Password').fill('secret_sauce');

});

//Advance locator methods
test('Advanced Locator Methods', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');

    await page.locator('#user-name').fill('standard_user');
    await page.locator('#password').fill('secret_sauce');
    await page.locator('#login-button').click();

    // filter() using text
    const product = page.locator('.inventory_item')
        .filter({ hasText: 'Sauce Labs Backpack' });

    console.log(await product.innerText());

    // nth()
    const thirdProduct = page.locator('.inventory_item').nth(2);
    console.log(await thirdProduct.innerText());
    //nth(0)

    // allTextContents()
    const products = await page.locator('.inventory_item_name')
        .allTextContents();

    console.log('All Products:', products);

    // allInnerTexts()
    const productNames = await page.locator('.inventory_item_name')
        .allInnerTexts();

    console.log('Product Names:', productNames);

    // and()
    const button = page.getByRole('button')
        .and(page.locator('#add-to-cart-sauce-labs-backpack'));

    console.log('Button count:', await button.count());

});


