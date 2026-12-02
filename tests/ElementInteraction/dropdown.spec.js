import { test, expect } from '@playwright/test';
//A multi-select dropdown allows users to select multiple options from a list
test('Multi Select Dropdown', async ({ page }) => {

    await page.goto('https://demoqa.com/select-menu');
    const dropdown = page.locator('#cars');

    // Select multiple options
    await dropdown.selectOption([
        'volvo',
        'saab',
        'opel'
    ]);
    const selectedOptions = await dropdown.locator('option:checked').allTextContents();
    console.log(selectedOptions);
    await page.waitForTimeout(2000);
});

//An auto-complete dropdown displays suggestions automatically when the user starts typing
test('Auto Complete Dropdown', async ({ page }) => {

    await page.goto('https://jqueryui.com/autocomplete/');
    const frame = page.frameLocator('.demo-frame');
    const input = frame.locator('#tags');
    await input.fill('Ja');

    const suggestions = frame.locator('.ui-menu-item-wrapper');
    await expect(suggestions.first()).toBeVisible();
    await suggestions.first().click();
    await expect(input).not.toHaveValue('Ja');
    await page.waitForTimeout(2000);
});

// A Bootstrap dropdown is a toggleable menu that allows users to select an option from a list of items
test('Bootstrap dropdown', async ({ page }) => {
    await page.goto('https://www.playwrightautomation.com/practice.html');
    const dropdown = page.locator('#bd-job-title');

    await expect(dropdown).toBeVisible();
    await expect(dropdown).toBeEnabled();
    await dropdown.click();
    const dropdownOptions = page.locator('#bd-job-title-menu > li');

    await expect(dropdownOptions.first()).toBeVisible();
    await dropdownOptions.filter({ hasText: 'Automation Tester' }).click();
    await page.waitForTimeout(2000);

    // Verify selected value
    await expect(page.locator('span.bd-select-text')).toHaveText('Automation Tester');
});