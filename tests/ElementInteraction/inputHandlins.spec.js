import { test, expect } from '@playwright/test';

test('Input Handling', async ({ page }) => {

    await page.goto('https://opensource-demo.orangehrmlive.com/');
    await page.waitForTimeout(2000);

    const username = page.locator('input[name="username"]');
    await username.fill('Admin');
    await expect(username).toHaveValue('Admin');

    const password = page.locator('input[name="password"]');
    await password.fill('admin123');
    await expect(password).toBeVisible();

    // Get input value
    const inputValue = await username.inputValue();
    console.log('Username:', inputValue);

    console.log('Username visible:', await username.isVisible());

    //Check input enabled
    console.log('Username enabled:', await username.isEnabled());

    //Check input editable
    console.log('Username editable:', await username.isEditable());

    //  Login
    await page.locator('button[type="submit"]').click();

    //Verify successful login
    await expect(page).toHaveURL(/dashboard/);
    console.log('Login successful');
    await page.waitForTimeout(2000);

});

//press() is used to press a keyboard key or key combination
test('Press Method', async ({ page }) => {

    await page.goto('https://opensource-demo.orangehrmlive.com/');
    const username = page.locator('input[name="username"]');
    await username.fill('Admin');
    await username.press('Control+A');
    await username.fill('Admin');
    await username.press('Tab');
    await page.waitForTimeout(2000);
});

//pressSequentially() types text character by character, simulating keyboard input
test('Press Sequentially Method', async ({ page }) => {

    await page.goto('https://opensource-demo.orangehrmlive.com/');
    const username = page.locator('input[name="username"]');
    await username.pressSequentially('Admin', { delay: 200 });
    await page.waitForTimeout(2000);
    const password = page.locator('input[name="password"]');
    await password.pressSequentially('admin123', { delay: 200 });
    await page.waitForTimeout(2000);
});

//type() is used to enter text into an input field
test('Type Method', async ({ page }) => {  

    await page.goto('https://opensource-demo.orangehrmlive.com/');
    const username = page.locator('input[name="username"]');
    await username.type('Admin');
    await username.type('test');
    await page.waitForTimeout(2000);
    const password = page.locator('input[name="password"]');
    await password.type('admin123');
    await page.waitForTimeout(2000);
    await page.locator('button[type="submit"]').click();
    await expect(page).toHaveURL(/dashboard/);
    console.log('Login successful');
});