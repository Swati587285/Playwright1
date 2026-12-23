import { test, expect } from '@playwright/test';

test('Different States in Playwright', async ({ page }) => {

    await page.goto('https://demoqa.com/automation-practice-form');

    // Visible State
    const firstName = page.locator('#firstName');
    await expect(firstName).toBeVisible();
    console.log('Element is visible');

    // Hidden State
    const hiddenElement = page.locator('#example-hidden-element');
    await expect(hiddenElement).toBeHidden();
    console.log('Element is hidden');

    // Enabled State
    const submitButton = page.locator('#submit');
    await expect(submitButton).toBeEnabled();
    console.log('Element is enabled');

    // Editable State
    await expect(firstName).toBeEditable();
    console.log('Element is editable');

    // Checked State
    const genderMale = page.locator('input[value="Male"]');
    await genderMale.check();
    await expect(genderMale).toBeChecked();
    console.log('Checkbox/radio is checked');

    // Unchecked State
    const sports = page.locator('#hobbies-checkbox-1');
    await expect(sports).not.toBeChecked();
    console.log('Checkbox is unchecked');

    // Focused State
    await firstName.focus();
    await expect(firstName).toBeFocused();
    console.log('Element is focused');

    // Attached State
    await expect(firstName).toBeAttached();
    console.log('Element is attached to DOM');

});