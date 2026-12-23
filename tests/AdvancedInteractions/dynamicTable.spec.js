const { test, chromium } = require('@playwright/test');

test('Dynamic Table', async () => {
    const browser = await chromium.launch({
        headless: false
    });
    
    const page = await browser.newPage();
    await page.goto('https://testautomationpractice.blogspot.com/');

    // Locate dynamic table
    const table = page.locator('#taskTable');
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

    const rows1 = page.locator('#taskTable tbody tr');
    const rowCount = await rows1.count();
    let tableData = [];

    for (let i = 0; i < rowCount; i++) {
        const data = await rows1.nth(i).locator('td').allInnerTexts();
        tableData.push(data);
    }

    const chromeRow = tableData.find(column => column[0].trim() === 'Chrome');
    console.log('Chrome Dynamic CPU Value is:', chromeRow[2]);

});

