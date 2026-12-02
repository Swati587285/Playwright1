// getByRole()- Locate by ARIA role

// getByText()- Locate by visible text

// getByLabel()- Locate by label

// getByPlaceholder()- Locate by placeholder

// getByAltText()- Locate by image alt text

// getByTitle()- Locate by title attribute

// getByTestId()- Locate by test ID

// locator()- Locate using CSS, XPath

import { test, expect } from '@playwright/test'
test(
    'playwright_Builtin locators', async ({ page }) => {
        await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

        //getByAltText
        const logo = page.getByAltText('company-branding');
        await expect(logo).toBeVisible();

        //getByPlaceholder
        const uName =  page.getByPlaceholder('Username');
        const pwd =  page.getByPlaceholder('Password');
        await uName.fill('Admin');
        await pwd.fill('admin123');

        //getByRole
        const login =  page.getByRole('button', { type: "submit" });
        await login.click();

        //getByText
        const alternate = await page.locator('//div/ul/li/span/p').textContent();
        await expect( page.getByText(alternate)).toBeVisible();

        //getByTitle
    
        await expect(page).toHaveTitle('OrangeHRM')
    });