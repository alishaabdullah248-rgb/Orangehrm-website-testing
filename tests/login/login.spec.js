const { test, expect } = require('@playwright/test');
const LoginPage = require('../../pages/LoginPage');
const Config = require('../../utils/ConfigReader');
const ScreenshotUtil = require('../../utils/ScreenshotUtil');

test.describe('Login Module Tests', () => {
    let loginPage;

    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
        await page.goto(Config.baseUrl, { waitUntil: 'domcontentloaded' });
        await page.waitForSelector('input[name="username"]', { state: 'visible' });
    });

    test.afterEach(async ({ page }, testInfo) => {
        if (testInfo.status !== testInfo.expectedStatus) {
            await ScreenshotUtil.attachScreenshot(page, testInfo, 'Test-Failure');
            console.log(` [Login] Test Failed: ${testInfo.title}`);
        } else {
            console.log(` [Login] Test Passed: ${testInfo.title}`);
        }
    });


    test('TC28 - Valid Login', async ({ page }, testInfo) => {
        await ScreenshotUtil.attachScreenshot(page, testInfo, 'Login-Page');
        
        await loginPage.login(Config.username, Config.password);
        
        await expect(page).toHaveURL(/dashboard/);
        await expect(page.locator('.oxd-topbar-header-title')).toBeVisible();
        await ScreenshotUtil.attachScreenshot(page, testInfo, 'Login-Success');
    });

    test('TC29 - Invalid Login - Wrong Password', async ({ page }, testInfo) => {
        await ScreenshotUtil.attachScreenshot(page, testInfo, 'Login-Page');
        
        await loginPage.login(Config.username, 'wrongpassword', false);
        
        const errorMessage = page.locator('.oxd-alert-content--error');
        await expect(errorMessage).toBeVisible();
        await expect(errorMessage).toContainText('Invalid credentials');
        
        await ScreenshotUtil.attachElementScreenshot(
            page,
            '.oxd-alert-content--error',
            testInfo,
            'Login-Error-Wrong-Password'
        );
    });

    test('TC30 - Invalid Login - Wrong Username', async ({ page }, testInfo) => {
        await ScreenshotUtil.attachScreenshot(page, testInfo, 'Login-Page');
        
        await loginPage.login('wronguser', Config.password, false);
        
        const errorMessage = page.locator('.oxd-alert-content--error');
        await expect(errorMessage).toBeVisible();
        await expect(errorMessage).toContainText('Invalid credentials');
        
        await ScreenshotUtil.attachElementScreenshot(
            page,
            '.oxd-alert-content--error',
            testInfo,
            'Login-Error-Wrong-Username'
        );
    });

    test('TC31 - Login Page UI Elements', async ({ page }, testInfo) => {
        await expect(page.locator('.orangehrm-login-logo')).toBeVisible();
        await expect(page.locator('input[name="username"]')).toBeVisible();
        await expect(page.locator('input[name="password"]')).toBeVisible();
        await expect(page.locator('button[type="submit"]')).toBeVisible();
        await expect(page.locator('text=Forgot your password?')).toBeVisible();
        
        await ScreenshotUtil.attachScreenshot(page, testInfo, 'Login-UI-Elements');
    });

    test('TC32 - Logout Functionality', async ({ page }, testInfo) => {
        // First login successfully
        await loginPage.login(Config.username, Config.password);
        await expect(page).toHaveURL(/dashboard/);
        
        await ScreenshotUtil.attachScreenshot(page, testInfo, 'Before-Logout');
        await loginPage.forceLogout();
        await expect(page).toHaveURL(/login/);
        await expect(page.locator('input[name="username"]')).toBeVisible();
        
        await ScreenshotUtil.attachScreenshot(page, testInfo, 'After-Logout');
    });
});