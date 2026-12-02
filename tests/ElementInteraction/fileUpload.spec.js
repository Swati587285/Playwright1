import { test, expect } from '@playwright/test';
//Absolute path: means providing the complete location of the file on your computer
test('File Upload using Absolute Path', async ({ page }) => {

    await page.goto('https://the-internet.herokuapp.com/upload');
    const uploadFile = page.locator('#file-upload');

    // Upload single file
    // await uploadFile.setInputFiles('C:/Users/swatik/Desktop/WoodWing/test/subfolder/images.jpg');
    // Upload multiple files
    //     await uploadFile.setInputFiles([
    //     'C:/Users/swatik/Desktop/WoodWing/test/subfolder/images.jpg',
    //     'C:/Users/swatik/Desktop/WoodWing/test/subfolder/images12.jpg'
    // ]);

    //File Upload Using Buffer (Without Creating a Physical File)
        await uploadFile.setInputFiles({
        name: 'sample.txt',
        mimeType: 'text/plain',
        buffer: Buffer.from('Hello Playwright')
    });

    await page.locator('#file-submit').click();
    await expect(page.locator('h3')).toHaveText('File Uploaded!');
    console.log('File uploaded successfully');
    await page.waitForTimeout(2000);

});


test('Remove Uploaded File', async ({ page }) => {

    await page.goto('https://the-internet.herokuapp.com/upload');
    const uploadFile = page.locator('#file-upload');
    await uploadFile.setInputFiles(
        'C:/Users/swatik/Desktop/WoodWing/test/subfolder/images.jpg'
    );
    // Remove selected file
    await uploadFile.setInputFiles([]);
    console.log('Selected file removed');

});

//Relative path: means providing the file location relative to the current working directory
test('File Upload using Relative Path', async ({ page }) => {

    await page.goto('https://the-internet.herokuapp.com/upload');
    const filePath = 'test/subfolder/images.jpg';
    await page.locator('#file-upload').setInputFiles(filePath);
    await page.locator('#file-submit').click();
    await expect(page.locator('h3')).toHaveText('File Uploaded!');
    console.log('File uploaded successfully using relative path');

});

