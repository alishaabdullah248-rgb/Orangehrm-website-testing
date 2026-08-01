const { test, expect } = require('@playwright/test');
const LoginPage = require('../../pages/LoginPage');
const Config = require('../../utils/ConfigReader');
const ScreenshotUtil = require('../../utils/ScreenshotUtil');

test.describe('Dashboard Module Tests', () => {
    let loginPage;

    test.beforeEach(async ({ page }, testInfo) => {
        console.log(`\n [Dashboard Module] Starting: ${testInfo.title}`);
        loginPage = new LoginPage(page);
        await page.goto(Config.baseUrl, { waitUntil: 'domcontentloaded' });
        await loginPage.login(Config.username, Config.password);
        await page.waitForLoadState('networkidle');
        await ScreenshotUtil.attachScreenshot(page, testInfo, 'Dashboard-Loaded');
    });

    test.afterEach(async ({ page }, testInfo) => {
        if (testInfo.status !== testInfo.expectedStatus) {
            await ScreenshotUtil.attachScreenshot(page, testInfo, 'Test-Failure');
            console.log(` [Dashboard] Test Failed: ${testInfo.title}`);
        } else {
            console.log(` [Dashboard] Test Passed: ${testInfo.title}`);
        }
    });

    test('TC13 - Dashboard Loads Successfully', async ({ page }, testInfo) => {
        await expect(page).toHaveURL(/dashboard/);
        await expect(page.locator('.oxd-topbar-header-title')).toBeVisible();
        await ScreenshotUtil.attachScreenshot(page, testInfo, 'Dashboard-Verified');
    });

    test('TC14 - Quick Launch Visible', async ({ page }, testInfo) => {
        await expect(page.locator('.oxd-topbar-header')).toBeVisible();
        await ScreenshotUtil.attachElementScreenshot(
            page,
            '.oxd-topbar-header',
            testInfo,
            'Quick-Launch'
        );
    });

    test('TC15 - User Menu Visible', async ({ page }, testInfo) => {
        await expect(page.locator('.oxd-userdropdown-tab')).toBeVisible();
        await ScreenshotUtil.attachElementScreenshot(
            page,
            '.oxd-userdropdown-tab',
            testInfo,
            'User-Menu'
        );
    });

    test('TC16 - Dashboard Widget Visible', async ({ page }, testInfo) => {
        await expect(page.locator('.orangehrm-dashboard-grid')).toBeVisible();
        await ScreenshotUtil.attachElementScreenshot(
            page,
            '.orangehrm-dashboard-grid',
            testInfo,
            'Dashboard-Widgets'
        );
    });

    test('TC17 - Dashboard Refresh', async ({ page }, testInfo) => {
        await page.reload();
        await page.waitForLoadState('networkidle');
        await expect(page).toHaveURL(/dashboard/);
        await ScreenshotUtil.attachScreenshot(page, testInfo, 'Dashboard-Refreshed');
    });
});