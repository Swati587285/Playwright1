// Use Auto-Waiting
// await page.locator('#userName').fill('Swati');

// Use Web-First Assertions
// await expect(page.locator('#userName')).toBeVisible();

// Use Reliable Locators
// page.locator('#userName');
// page.getByPlaceholder('Full Name');
// page.getByRole('button', { name: 'Submit' });
// page.getByTestId('submit-button');

// Avoid Hardcoded Waits
// await expect(page.locator('#submit')).toBeVisible();

// Keep Test Cases Independent

// Use Proper Timeout Configuration