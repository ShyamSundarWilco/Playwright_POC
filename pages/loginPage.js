class LoginPage {
    constructor(page) {
        this.page = page;
        this.usernameInput = page.locator('input[name="username"]');
        this.passwordInput = page.locator('input[name="password"]');
        this.loginButton = page.locator('button[type="submit"]');
        this.errorMsg = page.locator('.oxd-alert-content-text');
    }

    async goto(url) {
        await this.page.goto(url);
    }

    async login(username, password) {
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
    }

    async getErrorText() {
        await this.errorMsg.waitFor({ state: 'visible' });
        return await this.errorMsg.textContent();
    }
}

module.exports = LoginPage;