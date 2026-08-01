const { test, expect } = require('@playwright/test');
const LoginPage = require('../../pages/LoginPage');
const Config = require('../../utils/ConfigReader');
const ScreenshotUtil = require('../../utils/ScreenshotUtil');

test.describe('Navigation & Security Module Tests', () => {
    let loginPage;

    test.beforeEach(async ({ page }, testInfo) => {
        console.log(`\n [Navigation Module] Starting: ${testInfo.title}`);
        loginPage = new LoginPage(page);
        await page.goto(Config.baseUrl);
        await loginPage.login(Config.username, Config.password);
        await ScreenshotUtil.attachScreenshot(page, testInfo, 'Login-Success');
    });

    test.afterEach(async ({ page }, testInfo) => {
        if (testInfo.status !== testInfo.expectedStatus) {
            await ScreenshotUtil.attachScreenshot(page, testInfo, 'Test-Failure');
            console.log(` [Navigation] Test Failed: ${testInfo.title}`);
        } else {
            console.log(` [Navigation] Test Passed: ${testInfo.title}`);
        }
    });

    test('TC33 - Navigation To Admin', async ({ page }, testInfo) => {
        await page.click('text=Admin');
        await expect(page.locator('.oxd-topbar-header-breadcrumb-module')).toHaveText('Admin');
        await ScreenshotUtil.attachScreenshot(page, testInfo, 'Admin-Page');
    });

    test('TC34 - Navigation To PIM', async ({ page }, testInfo) => {
        await page.click('text=PIM');
        await expect(page.locator('.oxd-topbar-header-breadcrumb-module')).toHaveText('PIM');
        await ScreenshotUtil.attachScreenshot(page, testInfo, 'PIM-Page');
    });

    test('TC35 - Navigation To Leave', async ({ page }, testInfo) => {
        await page.click('text=Leave');
        await expect(page.locator('.oxd-topbar-header-breadcrumb-module')).toHaveText('Leave');
        await ScreenshotUtil.attachScreenshot(page, testInfo, 'Leave-Page');
    });

    test('TC36 - Navigation To Dashboard', async ({ page }, testInfo) => {
        await page.click('text=Dashboard');
        await expect(page.locator('.oxd-topbar-header-breadcrumb-module')).toHaveText('Dashboard');
        await ScreenshotUtil.attachScreenshot(page, testInfo, 'Dashboard-Page');
    });

    test('TC37 - Navigation To Time', async ({ page }, testInfo) => {
        await page.click('text=Time');
        await expect(page.locator('.oxd-topbar-header-breadcrumb-module')).toHaveText('Time');
        await ScreenshotUtil.attachScreenshot(page, testInfo, 'Time-Page');
    });

    test('TC38 - Navigation To Recruitment', async ({ page }, testInfo) => {
        await page.click('text=Recruitment');
        await expect(page.locator('.oxd-topbar-header-breadcrumb-module')).toHaveText('Recruitment');
        await ScreenshotUtil.attachScreenshot(page, testInfo, 'Recruitment-Page');
    });

    test('TC39 - Navigation To My Info', async ({ page }, testInfo) => {
        await page.click('text=My Info');
        await expect(page.locator('.oxd-topbar-header-breadcrumb-module')).toHaveText('PIM');
        await ScreenshotUtil.attachScreenshot(page, testInfo, 'My-Info-Page');
    });

});