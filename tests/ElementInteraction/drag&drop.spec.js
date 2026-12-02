import { test, expect } from '@playwright/test';

test('Drag and Drop', async ({ page }) => {
    await page.goto('https://jqueryui.com/droppable/');

    const frame = page.frameLocator('.demo-frame');

    // Locate source element
    const source = frame.locator('#draggable'); 

    // Locate target element
    const target = frame.locator('#droppable');

    // Perform drag and drop
    await source.dragTo(target);
    await page.waitForTimeout(2000);

    // Verify successful drop
    await expect(target.locator('p')).toHaveText('Dropped!');
    console.log('Drag and Drop successful')
    await page.waitForTimeout(3000);

});
