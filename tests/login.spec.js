import {test, expect} from '@playwright/test';
import { loginPage } from '../pages/loginPage';
const config = require('../config/config');

    test('should login with valid credentials', async ({ page }) => {
       await page.goto(config.BaseURL);
        const login = new loginPage(page)
        await login.login(config.Username, config.Password);
    });
