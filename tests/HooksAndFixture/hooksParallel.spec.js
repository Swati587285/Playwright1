const { test } = require('@playwright/test');

// Global hooks
test.beforeAll(async () => {
    console.log('Executing before all tests');
});

test.beforeEach(async () => {
    console.log('before each block');
});

test.afterEach(async () => {
    console.log('After Each block');
});

test.afterAll(async () => {
    console.log('Executing after all tests');
});

// Normal test cases
test('test1', async () => {
    console.log('test 1');
});

test('test2', async () => {
    console.log('test 2');
});

test('test3', async () => {
    console.log('test 3');
});

// Login Module
test.describe('Login Module', () => {

    test.beforeEach(async ({ page }) => {
        await page.goto('https://www.saucedemo.com/');
    });

    test('Valid login', async () => {
        console.log('Login test');
    });

    test('Invalid login', async () => {
        console.log('Invalid login test');
    });

});

// Registration Module
test.describe('Registration Module', () => {

    test.beforeEach(async ({ page }) => {
        await page.goto('https://google.com/');
    });

    test('Registration test', async () => {
        console.log('Registration test');
    });

});

// Outer beforeEach
test.beforeEach(async () => {
    console.log('Outer beforeEach');
});

// Nested Login Module
test.describe('Login', () => {

    test.beforeEach(async () => {
        console.log('Inner beforeEach');
    });

    test('Login test', async () => {
        console.log('Test execution');
    });

});



