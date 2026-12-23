const { test, expect } = require('@playwright/test');
const { selectDate } = require('../../Test1/date.js');
// test('Select Date', async ({ page }) => {

//     await page.goto('https://www.makemytrip.com/flights/');
//     await page.locator('label[for="departure"]').click();

//     const calendar = page.locator('.DayPicker');
//     await expect(calendar).toBeVisible();

//     const month = calendar.locator('.DayPicker-Caption').first();

//     await calendar.locator('[aria-label="Sun Dec 20 2026"]').click();
//     console.log('Dec 20 is clicked from calender');

// });




// test('Select dynamic date', async ({ page }) => {

//     await page.goto('https://demoqa.com/date-picker');
//     await page.locator('#dateAndTimePickerInput').click();

//     await page.locator('[class*=year-dropdown]').click();
//     await page.locator('[class*=datepicker__year-option]').filter({ hasText: /^2031$/ }).click();

//     await page.locator('[class*=month-dropdown]').click();
//     await page.locator('[class*=datepicker__month-option]').filter({ hasText: /^January$/ }).click();

    // await page.locator('[aria-label="Choose Friday, January 17th, 2031"]').click();

//     console.log('Jan 17 is clicked from calender 2031');
// });



const { selectDynamicDate } = require('../../Test1/date.js');

// test('Select dynamic date', async ({ page }) => {
//     await selectDynamicDate(page);
// });



test('Select dynamic date', async ({ page }) => {

    await selectDate(page, 2031, 'January', '02:00');

});