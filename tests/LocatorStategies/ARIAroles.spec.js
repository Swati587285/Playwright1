import { test, expect, chromium } from '@playwright/test';

test('ARIA Roles - getByRole', async () => {

    const browser = await chromium.launch({
        headless: false
    });

    const page = await browser.newPage();
    await page.goto('https://the-internet.herokuapp.com/');

    //HEADING
    const heading = page.getByRole('heading', {name: 'Welcome to the-internet'});
    await expect(heading).toBeVisible();
    console.log('Heading is visible');
    //await page.waitForTimeout(2000);

    //LINK - Checkboxes
    await page.getByRole('link', {name: 'Checkboxes'}).click();
    console.log('Checkbox page opened');
    //await page.waitForTimeout(2000);

    // CHECKBOX - First checkbox
    const checkbox1 = page.getByRole('checkbox').first();
    await checkbox1.check();
    console.log('First checkbox checked');
    //await page.waitForTimeout(2000);

    // CHECKBOX - Second checkbox
    const checkbox2 = page.getByRole('checkbox').last();
    await checkbox2.uncheck();
    console.log('Second checkbox unchecked');
    //await page.waitForTimeout(2000);

    // VERIFY CHECKBOX
    await expect(checkbox1).toBeChecked();
    await expect(checkbox2).not.toBeChecked();
    console.log('Checkbox verification successful');
    //await page.waitForTimeout(2000);

    // NAVIGATE BACK
    await page.goBack();
    //await page.waitForTimeout(2000);

    // LINK - Add/Remove Elements
    await page.getByRole('link', {name: 'Add/Remove Elements'}).click();
    console.log('Add/Remove Elements page opened');
    //await page.waitForTimeout(2000);

    // BUTTON - Add Element
    await page.getByRole('button', {name: 'Add Element'}).click();
    console.log('Add Element button clicked');
    //await page.waitForTimeout(2000);

    // BUTTON - Delete
    const deleteButton = page.getByRole('button', {name: 'Delete'});
    await expect(deleteButton).toBeVisible();
    console.log('Delete button visible');
    await browser.close();

});