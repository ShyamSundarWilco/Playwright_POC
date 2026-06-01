const base = require('@playwright/test');
const LoginPage = require('../pages/loginPage');
const config = require('../config/config');

exports.test = base.test.extend({
    loginPage: async ({ page }, use) => {
        const login = new LoginPage(page);

        await login.goto(config.BaseURL);
        await login.login(config.Username, config.Password);

        await page.waitForURL(/dashboard/);

        await use(login);
    }
});

exports.expect = base.expect;