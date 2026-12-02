import { test, chromium } from '@playwright/test';

test('XPath',async () => {

    const browser = await chromium.launch({
        headless: false
    });

    const page = await browser.newPage();

    await page.goto('https://www.saucedemo.com/');

    // LOGIN USING XPATH BY ID
    await page.locator("//input[@id='user-name']").fill('standard_user');
    await page.locator("//input[@id='password']").fill('secret_sauce');
    await page.locator("//input[@type='submit']").click();
    await page.waitForURL('**/inventory.html');
    console.log('Login successful');

    //XPATH USING CLASS
    const product = await page.locator("//div[@class='inventory_item_name ']").first().textContent();
    console.log('Product Name:', product);

    // XPATH USING TEXT()
    await page.locator("//div[text()='Sauce Labs Backpack']").click();
    console.log('Product clicked using text XPath');
    await page.goBack();

    // XPATH USING CONTAINS()
    const productCount = await page.locator("//div[contains(@class,'inventory_item')]").count();
    console.log('Total Products:', productCount);

    // XPATH USING STARTS-WITH()
    const inventory = await page.locator("//div[starts-with(@class,'inventory')]").count();
    console.log('Inventory elements:', inventory);

    // XPATH USING AND OPERATOR
    const usernameField = page.locator("//input[@id='user-name' and @type='text']");
    console.log('Username field visible:',await usernameField.isVisible());

    // XPATH USING OR OPERATOR
    const passwordField = page.locator("//input[@id='password' or @name='password']");
    console.log('Password field visible:',await passwordField.isVisible());

    // XPATH USING INDEX
    await page.locator("(//button[contains(@class,'btn_inventory')])[1]").click();
    console.log('First product added to cart');

    // XPATH USING PARENT
    const parentElement = page.locator("//div[@class='inventory_item_name']/parent::a");
    console.log('Parent element count:',await parentElement.count());

    // XPATH USING CHILD
    const childElement = page.locator("//div[@class='inventory_item']//child::div");
    console.log('Child element count:',await childElement.count());

    // XPATH USING ANCESTOR
    const ancestorElement = page.locator("//div[@class='inventory_item_name']/ancestor::div[@class='inventory_item']");
    console.log('Ancestor count:',await ancestorElement.count());

    // XPATH USING DESCENDANT
    const descendantElement = page.locator("//div[@class='inventory_item']//descendant::button");
    console.log('Descendant button count:',await descendantElement.count());

    // XPATH USING FOLLOWING-SIBLING
    const followingSibling = page.locator("//div[@class='inventory_item_name']/following-sibling::div");
    console.log('Following sibling count:',await followingSibling.count());

    // XPATH USING PRECEDING-SIBLING
    const precedingSibling = page.locator("//div[@class='inventory_item_price']/preceding-sibling::div");
    console.log('Preceding sibling count:',await precedingSibling.count());

    // XPATH USING LAST()
    const lastProduct = await page.locator("(//div[@class='inventory_item_name '])[last()]").textContent();
    console.log('Last Product:', lastProduct);

    // XPATH USING NORMALIZE-SPACE()
    const normalizedProduct = await page.locator("//div[normalize-space()='Sauce Labs Backpack']").textContent();
    console.log('Normalized Product:', normalizedProduct);

    // OPEN SHOPPING CART
    await page.locator("//a[@class='shopping_cart_link']").click();
    console.log('Shopping cart opened');

    // VERIFY CART PRODUCT
    const cartProduct = await page.locator("//div[@class='inventory_item_name']").textContent();
    console.log('Cart Product:', cartProduct);

    // VERIFY CHECKOUT BUTTON
    const checkoutButton = page.locator("//button[@id='checkout']");
    console.log('Checkout button visible:',await checkoutButton.isVisible());

    await browser.close();
});