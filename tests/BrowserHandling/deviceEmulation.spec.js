import { test, expect ,devices} from '@playwright/test';
 
test('Pixel 5 Mobile Emulation', async ({ page }) => {

    await page.goto('https://www.google.com');

    console.log('Page Title:', await page.title());

    console.log('Viewport:', page.viewportSize());

    // await page.waitForTimeout(5000);

    await expect(page).toHaveTitle(/Google/);

});
