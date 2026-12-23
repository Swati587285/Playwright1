import { test, expect } from '@playwright/test';

test('Frame Handling', async ({ page }) => {

    await page.goto('https://the-internet.herokuapp.com/iframe');
    const frames = page.frames();
    console.log('Total Frames:', frames.length);
    for (const frame of frames) {
        console.log('Frame URL:', frame.url());
        console.log('Frame Name:', frame.name());
    }
});

test('iFrame handling', async ({ page }) => {
    await page.goto('https://practice-automation.com/iframes/');
    const frame = page.frameLocator('#iframe-1');
    await frame.locator('.navbar__items a:nth-of-type(3)').click();
    const text = frame.getByRole('heading', { name: "Playwright MCP" });
    await expect(text).toBeVisible();
})

test('Interact with iframe textbox', async ({ page }) => {
        await page.goto('https://www.w3schools.com/html/html_iframe.asp');
        const iframe = page.frameLocator("iframe[title='W3Schools HTML Tutorial']");
        await iframe.locator('#tnb-google-search-container').click();
        await iframe.locator('#tnb-google-search-input').fill('js');
        await iframe.locator('#tnb-google-search-submit-btn').click();
        const text = iframe.locator('div.gsc-above-wrapper-area')
        await expect(text).toContainText('results');
    })

test('Multiple frames', async ({ page }) => {
        await page.goto('https://demoqa.com/frames', { waitUntil: 'domcontentloaded' });
        await expect(page.frameLocator('#frame1').locator('#sampleHeading')).toBeVisible();
        await expect(page.frameLocator('#frame2').locator('#sampleHeading')).toBeVisible();

        const allFrames = page.frames(); //include browser
        const total = page.locator('iframe'); //only iframe elements
        console.log('Total frames:', allFrames.length);
        console.log('Total frames:', await total.count());

        for (let i = 0; i < allFrames.length; i++) {
            const frame = allFrames[i];
            console.log('Frame name:', frame.name());
            console.log('Frame URL:', frame.url());
        }
        const frame1Heading = await page.frameLocator('#frame1').locator('#sampleHeading').textContent();
        console.log(frame1Heading);
    })

test('Handle nested frames', async ({ page }) => {
    await page.goto('https://app.thetestingacademy.com/playwright/frames/nested-iframes');
    const parentFrame = page.frameLocator('#pact1');
    const childFrame = parentFrame.frameLocator('#pact2');
    const grandChildFrame = childFrame.frameLocator('#pact3');
    await grandChildFrame.locator('#glaf').fill('Swati');
    await expect(grandChildFrame.locator('#glaf')).toHaveValue('Swati');
});

test('Navigate and interact with multiple frames', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/nested_frames', { waitUntil: 'domcontentloaded' });

    //expect.poll() – repeatedly check a condition until it becomes true or the timeout is reached
    await expect.poll(() => page.frames().length, { timeout: 15000 }).toBe(6);
    const allFrames = page.frames();
    console.log(allFrames.length);

    for (let frames of allFrames) {
        console.log(frames.name());
        console.log(frames.url());
    }

    const topFrame = page.frameLocator('frame[src*="frame_top"]');
    const leftFrame = topFrame.frameLocator('frame[src*="frame_left"]');
    const innerText = leftFrame.locator('body');
    await expect(innerText).toContainText('LEFT');

    const middleFrame = topFrame.frameLocator('frame[src*="frame_middle"]');
    const innerText2 = middleFrame.locator('#content');
    await expect(innerText2).toHaveText('MIDDLE');

    const rightFrame = topFrame.frameLocator('frame[src*="frame_right"]');
    const innerText3 = rightFrame.locator('body');
    await expect(innerText3).toHaveText('RIGHT');

    const bottomFrame = page.frameLocator('frame[src*="frame_bottom"]');
    const innerText4 = bottomFrame.locator('body');
    await expect(innerText4).toHaveText('BOTTOM');

})

//iframe , frames and page.framelocator