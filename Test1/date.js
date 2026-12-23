async function selectDynamicDate(page) {
    await page.goto('https://demoqa.com/date-picker');

    await page.locator('#dateAndTimePickerInput').click();

    await page.locator('[class*=year-dropdown]').click();
    await page.locator('[class*=datepicker__year-option]')
        .filter({ hasText: /^2031$/ }).click();

    await page.locator('[class*=month-dropdown]').click();
    await page.locator('[class*=datepicker__month-option]')
        .filter({ hasText: /^January$/ }).click();

    await page.locator('[aria-label="Choose Friday, January 17th, 2031"]').click();

    console.log('Jan 17 is clicked from calendar 2031');
}

module.exports = { selectDynamicDate };



async function selectDate(page, year, month, time) {

    await page.goto('https://demoqa.com/date-picker');
    await page.locator('#dateAndTimePickerInput').click();

    // Select Year
    await page.locator('[class*=year-dropdown]').click();
    await page.locator('[class*=datepicker__year-option]').filter({ hasText: new RegExp(`^${year}$`) }).click();

    // Select Month
    await page.locator('[class*=month-dropdown]').click();
    await page.locator('[class*=datepicker__month-option]').filter({ hasText: new RegExp(`^${month}$`) }).click();


    //await page.locator('[aria-label="Choose Friday, January 17th, 2031"]').click();
    // Select Time
    await page.locator('ul[aria-label="time"] li').filter({ hasText: new RegExp(`^${time}$`) }).click();
}

module.exports = { selectDate };