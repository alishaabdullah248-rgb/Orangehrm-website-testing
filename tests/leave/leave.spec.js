const { test, expect } = require('@playwright/test');
const LoginPage = require('../../pages/LoginPage');
const LeavePage = require('../../pages/LeavePage');
const Config = require('../../utils/ConfigReader');
const ScreenshotUtil = require('../../utils/ScreenshotUtil');

test.describe('Leave Module Tests', () => {
    let loginPage;
    let leavePage;

    test.beforeEach(async ({ page }, testInfo) => {
        console.log(`\n [Leave Module] Starting: ${testInfo.title}`);
        loginPage = new LoginPage(page);
        leavePage = new LeavePage(page);
        await page.goto(Config.baseUrl);
        await loginPage.login(Config.username, Config.password);
        await ScreenshotUtil.attachScreenshot(page, testInfo, 'Login-Success');
    });

    test.afterEach(async ({ page }, testInfo) => {
        if (testInfo.status !== testInfo.expectedStatus) {
            await ScreenshotUtil.attachScreenshot(page, testInfo, 'Test-Failure');
            console.log(` [Leave] Test Failed: ${testInfo.title}`);
        } else {
            console.log(`[Leave] Test Passed: ${testInfo.title}`);
        }
    });

    test('TC18 - Open Leave Page', async ({ page }, testInfo) => {
        await leavePage.openLeave();
        await expect(page.locator('.oxd-topbar-header-breadcrumb-module')).toHaveText('Leave');
        await ScreenshotUtil.attachScreenshot(page, testInfo, 'Leave-Page-Opened');
    });

    test('TC19 - Apply Leave Tab Visible', async ({ page }, testInfo) => {
        await leavePage.openLeave();
        await expect(page.getByRole('link', { name: 'Apply' })).toBeVisible();
        await ScreenshotUtil.attachElementScreenshot(
            page,
            'a[href*="applyLeave"]',
            testInfo,
            'Apply-Leave-Tab'
        );
    });

    test('TC20 - Leave List Tab Visible', async ({ page }, testInfo) => {
        await leavePage.openLeave();
        await expect(page.getByRole('link', { name: 'Leave List' })).toBeVisible();
        await ScreenshotUtil.attachElementScreenshot(
            page,
            'a[href*="leaveList"]',
            testInfo,
            'Leave-List-Tab'
        );
    });

    test('TC21 - Assign Leave Visible', async ({ page }, testInfo) => {
        await leavePage.openLeave();
        await expect(page.getByRole('link', { name: 'Assign Leave' })).toBeVisible();
        await ScreenshotUtil.attachElementScreenshot(
            page,
            'a[href*="assignLeave"]',
            testInfo,
            'Assign-Leave-Tab'
        );
    });

    test('TC22 - Search Leave Records', async ({ page }, testInfo) => {
        await leavePage.openLeave();
        await page.click('button[type="submit"]');
        await expect(page.locator('.oxd-table')).toBeVisible();
        await ScreenshotUtil.attachScreenshot(page, testInfo, 'Leave-Records');
    });

    test('TC23 - Verify Leave Status Filter', async ({ page }, testInfo) => {
        await leavePage.openLeave();
        await expect(page.locator('.oxd-select-wrapper').first()).toBeVisible();
        await ScreenshotUtil.attachElementScreenshot(
            page,
            '.oxd-select-wrapper:first-child',
            testInfo,
            'Status-Filter'
        );
    });

    test('TC24 - Verify Entitlements Tab Visible', async ({ page }, testInfo) => {
        await leavePage.openLeave();
        await expect(page.getByText('Entitlements').first()).toBeVisible();
        await ScreenshotUtil.attachElementScreenshot(
            page,
            'text=Entitlements',
            testInfo,
            'Entitlements-Tab'
        );
    });

    test('TC25 - Verify Reports Tab Visible', async ({ page }, testInfo) => {
        await leavePage.openLeave();
        await expect(page.getByText('Reports').first()).toBeVisible();
        await ScreenshotUtil.attachElementScreenshot(
            page,
            'text=Reports',
            testInfo,
            'Reports-Tab'
        );
    });

    test('TC26 - Verify Configure Tab Visible', async ({ page }, testInfo) => {
        await leavePage.openLeave();
        await expect(page.getByText('Configure').first()).toBeVisible();
        await ScreenshotUtil.attachElementScreenshot(
            page,
            'text=Configure',
            testInfo,
            'Configure-Tab'
        );
    });

    test('TC27 - Verify Leave Navigation Bar', async ({ page }, testInfo) => {
        await leavePage.openLeave();
        await expect(page.locator('.oxd-topbar-body-nav')).toBeVisible();
        await ScreenshotUtil.attachElementScreenshot(
            page,
            '.oxd-topbar-body-nav',
            testInfo,
            'Nav-Bar'
        );
    });
});