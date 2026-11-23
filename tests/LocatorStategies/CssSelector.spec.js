// Basic syntax
await page.locator('CSS_SELECTOR').click();


//Locate by ID
await page.locator('#username').fill('admin');

//Locate by class
await page.locator('.login-button').click();

//Locate by tag name
await page.locator('input').first().fill('Hello');

//Locate by attribute
await page.locator('[name="email"]').fill('test@gmail.com');

//Locate by type
await page.locator('input[type="password"]').fill('123456');

//Parent-child relationship
await page.locator('div > button').click();

//Multiple classes
await page.locator('.btn.primary').click();