import {test, chromium  } from '@playwright/test';

test('Web Table', async () => {
    const browser = await chromium.launch({
        headless: false
    });

    const page = await browser.newPage();
    await page.goto('https://testautomationpractice.blogspot.com/');

    // Locate web table
    const table = page.locator('#productTable');
    const headers = await table.locator('thead tr th').allTextContents();
    console.log('Table Headers:', headers);

    // Get all table rows
    const rows = await table.locator('tbody tr').all();
    console.log('Total Rows:', rows.length);

    // Extract row data
    for (const row of rows) {
        const columns = await row.locator('td').allTextContents();
        console.log(columns);
    }
    await browser.close();
});

//Using array method
test('Fetch table data using array', async ({ page }) => {

    await page.goto('https://testautomationpractice.blogspot.com/');

    // Locate table rows
    const rows = page.locator('#HTML1 table tbody tr');
    const rowCount = await rows.count();
    let tableData = [];

    // // Fetch each row
    // for (let i = 0; i < rowCount; i++) {
    //     const columns = await rows.nth(i).locator('td').allInnerTexts();
    //     tableData.push(columns);
    // }
    // console.log(tableData);

    // // Fetch 3rd row
    // const rowData = await rows.nth(2).locator('td').allInnerTexts();
    // console.log(rowData);

    for (let i = 0; i < rowCount; i++) {
        const columns = await rows.nth(i).locator('td').allInnerTexts();
        tableData.push(columns);
    }

    // Fetch 3rd row and 2nd column
    const cellValue = tableData[2][1];
    console.log('Cell Value:', cellValue);

});

//Find a specific value in a web table
test('For specific value', async () => {
    const browser = await chromium.launch({
        headless: false
    });
    const page = await browser.newPage();
    await page.goto('https://testautomationpractice.blogspot.com/');
    const table = page.locator('#productTable');
    const rows = await table.locator('tbody tr').all();
    for (const row of rows) {
        const name = await row.locator('td').nth(1).innerText();
        if (name === 'Laptop') {
            const price = await row.locator('td').nth(2).innerText();
            console.log('Product:', name);
            console.log('Price:', price);
            break;
        }
    }
    await browser.close();
});

//Get a particular cell using row and column index
test('Using cell and row', async () => {
    const browser = await chromium.launch({
        headless: false
    });
    const page = await browser.newPage();
    await page.goto('https://testautomationpractice.blogspot.com/');

    // Get value from 2nd row and 3rd column
    const value = await page
        .locator('#productTable tbody tr')
        .nth(1)
        .locator('td')
        .nth(2)
        .innerText();
    console.log('Value from 2nd row and 3rd column:', value);
});


test('Edit table data', async ({ page }) => {

    await page.goto('https://jstestingacademy.co.in/qa-demo/elements/web-tables.html');

    // Find Karthik's row
    const row = page.locator('#records-body tr').filter({ hasText: 'Karthik' });

    // Click Edit
    await row.getByRole('button', { name: 'Edit' }).click();

    // Change Department
    await page.getByLabel('Department').fill('Automation');

    // Save changes
    await page.getByRole('button', { name: 'Save' }).click();

    // Verify updated data
    await expect(row).toContainText('Automation');
    console.log('Record updated successfully');

});

test('Delete particular row', async ({ page }) => {
    await page.goto('https://jstestingacademy.co.in/qa-demo/elements/web-tables.html');

    // Find Divya's row
    const row = page.locator('#records-body tr').filter({ hasText: 'Divya' });

    // Verify row exists
    await expect(row).toHaveCount(1);

    // Click Delete
    await row.getByRole('button', { name: 'Delete' }).click();
    await page.waitForTimeout(3000);
    // Verify row deleted
    await expect(row).toHaveCount(0);
    console.log('Record deleted successfully');

});

test('Delete dynamic record', async ({ page }) => {

    await page.goto('https://jstestingacademy.co.in/qa-demo/elements/web-tables.html');
    const name = 'Arun';
    const row = page.locator('#records-body tr').filter({ hasText: name });
    await expect(row).toHaveCount(1);
    await row.getByRole('button', { name: 'Delete' }).click();
    await page.waitForTimeout(3000);
    await expect(row).toHaveCount(0);

});