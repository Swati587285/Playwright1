import {test, chromium, expect  } from '@playwright/test';

test('Pagination', async () => {

    const browser = await chromium.launch({
        headless: false
    });

    const page = await browser.newPage();
    await page.goto('https://testautomationpractice.blogspot.com/');
    const table = page.locator('#productTable');

        // Current Page Data
        const rows = await table.locator('tbody tr').all();
        console.log('----- Current Page Data -----');

        for (const row of rows) {
            const columns = await row.locator('td').allTextContents();
            console.log(columns);
        }

        // Locate Next button
        await page.locator('#pagination li a').nth(1).click();
        await expect(page.locator('#pagination li a.active')).toBeVisible();
        console.log('Next Button Clicked');

        //Next Page Data
        console.log('----- Next Page Data -----');
        page.locator('#productTable');
        const rows1 = await table.locator('tbody tr').all();

        for (const row of rows1) {
            const columns = await row.locator('td').allTextContents();
            console.log(columns);
        }
});


test('Pagination using Next button', async ({ page }) => {

    await page.goto('https://qa.randomly.online/practice/tables');

    // Verify first page
    await expect(page.locator('#pagination-info')).toHaveText('Showing page 1 of 10');

    // Click Next button
    await page.locator('#pagination-next').click();

    // Verify second page
    await expect(page.locator('#pagination-info')).toHaveText('Showing page 2 of 10');
    console.log('Moved to next page successfully');

});

