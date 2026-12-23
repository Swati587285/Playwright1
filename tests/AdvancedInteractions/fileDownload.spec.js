import { test, chromium } from '@playwright/test';
import fs from 'fs';

test('File Download', async () => {

    const browser = await chromium.launch({
        headless: false
    });

    const page = await browser.newPage();
    await page.goto('https://demoqa.com/upload-download');

    // Wait for download event
    const downloadPromise = page.waitForEvent('download');
    await page.locator('#downloadButton').click();

    // Get download object
    const download = await downloadPromise;
    console.log('File Name:', download.suggestedFilename());

    // Save downloaded file
    await download.saveAs('downloads/' + download.suggestedFilename());
    //await download.saveAs(`downloads/${download}`);
    console.log('File downloaded successfully');

    //verify the downloaded file exists
    const filePath = 'downloads/sampleFile.jpeg';
    if (fs.existsSync(filePath)) {
        console.log('File exists');
    } else {
        console.log('File does not exist');
    }

    //Get file path
    const Path = await download.path();
    console.log(Path);
});

/*Playwright automatically stores downloaded files in a 
temporary download directory managed by the browser context*/


test('Download in our own system', async () => {

    const browser = await chromium.launch({
        headless: false
    });

    const page = await browser.newPage();
    await page.goto('https://demoqa.com/upload-download');
    const downloadPromise = page.waitForEvent('download');
    await page.locator('#downloadButton').click();

    const download = await downloadPromise;
    const fileName = download.suggestedFilename();
    console.log('File Name:', fileName);

    // Save to Desktop
    await download.saveAs('C:/Users/swatik/Desktop/' + fileName);

});

//delete downloaded file