const { test, expect } = require('../fixtures/loginFixture');
const LoginPage = require('../pages/loginPage');
const config = require('../config/config');
const loginData = require('../utils/loginData');


// Positive test (uses fixture)
test('should login successfully', async ({ loginPage, page }) => {
    await expect(page).toHaveURL(/dashboard/);
});


// Negative tests group
test.describe('Negative Login Tests', () => {
    test.beforeEach(async ({ page }) => {
        const login = new LoginPage(page);
        await login.goto(config.BaseURL);
    });

    const negativeTests = [
        { name: 'invalid user', data: loginData.invalidUser() },
        { name: 'invalid username only', data: loginData.invalidUsernameOnly() },
        { name: 'invalid password only', data: loginData.invalidPasswordOnly() },
    ];

    for (const testCase of negativeTests) {
        test(`should not login with ${testCase.name}`, async ({ page }) => {
            const login = new LoginPage(page);
            await login.login(testCase.data.username, testCase.data.password);
            const errorText = await login.getErrorText();
            await expect(errorText).toContain('Invalid credentials');
        });
    }

});