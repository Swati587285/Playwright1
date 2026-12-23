import {test, expect } from '@playwright/test';

    test('Verify website using built-in assertions', async ({ page }) => {
        await page.goto('https://www.saucedemo.com/');

        //toHaveTitle() - Verify page title
        await expect(page).toHaveTitle('Swag Labs');

        //toHaveURL() - Verify URL
        await expect(page).toHaveURL('https://www.saucedemo.com/');

        //toBeVisible() - Verify element is visible
        await expect(page.locator('#user-name')).toBeVisible();

        // toBeEnabled() - Verify element is enabled
        await expect(page.locator('#user-name')).toBeEnabled();

        // toBeEditable() - Verify input is editable
        await expect(page.locator('#user-name')).toBeEditable();

        // toHaveAttribute() - Verify attribute
        await expect(page.locator('#user-name')).toHaveAttribute('placeholder', 'Username');

        // toHaveValue() - Verify input value
        await page.locator('#user-name').fill('standard_user');
        await expect(page.locator('#user-name')).toHaveValue('standard_user');
        await page.locator('#password').fill('secret_sauce');

        // Verify password field value
        await expect(page.locator('#password')).toHaveValue('secret_sauce');
        await page.locator('#login-button').click();

        //toBeVisible() - Verify inventory page
        await expect(page.locator('.inventory_list')).toBeVisible();

        // toContainText() - Verify product text
        await expect(page.locator('.inventory_item_name').first()).toContainText('Sauce Labs Backpack');

        //  toHaveCount() - Verify product count
        await expect(page.locator('.inventory_item')).toHaveCount(6);

        //  toBeEnabled() - Verify Add to cart button
        await expect(page.locator('.btn_inventory').first()).toBeEnabled();

        // toHaveText() - Verify product name
        await expect(page.locator('.inventory_item_name').first()).toHaveText('Sauce Labs Backpack');

        // toHaveURL() - Verify inventory URL
        await expect(page).toHaveURL(/inventory.html/);

        // toBeHidden() - Verify login button is hidden
        await expect(page.locator('#login-button')).toBeHidden();

        // Add product to cart
        await page.locator('.btn_inventory').first().click();

        //  toHaveText() - Verify cart count
        await expect(page.locator('.shopping_cart_badge')).toHaveText('1');

    });