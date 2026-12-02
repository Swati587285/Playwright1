import { test, expect } from '@playwright/test';

test('Radio Button Handling', async ({ page }) => {

    await page.goto('https://www.playwrightautomation.com/practice.html');

    // Locate Male radio button
    const male = page.getByTestId('radio-male');

    // Select Male
    await male.check();
    await page.waitForTimeout(2000);

    // Verify Male selected
    await expect(male).toBeChecked();
    console.log('Male selected');

    // Locate Female radio button
    const female = page.getByTestId('radio-female');

    // Select Female
    await female.check();
    await page.waitForTimeout(2000);

    // Verify Female selected
    await expect(female).toBeChecked();

    // Verify Male automatically deselected
    await expect(male).not.toBeChecked();

    console.log('Female selected');
    console.log('Radio button test completed');

});

test('Checkbox Handling', async ({ page }) => {

    await page.goto('https://www.playwrightautomation.com/practice.html');

    // Locate checkbox
    const sunday = page.getByTestId('checkbox-sunday');
    const monday = page.getByTestId('checkbox-monday');

    // Select checkbox
    await sunday.check();
    await monday.check();
    await page.waitForTimeout(2000);

    // Verify checkbox is selected
    await expect(sunday).toBeChecked();
    console.log('Sunday checkbox selected');

    // Uncheck checkbox
    await sunday.uncheck();
    await page.waitForTimeout(2000);

    // Verify checkbox is unchecked
    await expect(sunday).not.toBeChecked();
    console.log('Sunday checkbox unchecked');

});

//diff between radio and checkbox