const { test, expect } = require('./fixture.js');

test('Verify products page', async ({ loggedInPage }) => {

    await expect(loggedInPage).toHaveURL(/inventory/);

});
