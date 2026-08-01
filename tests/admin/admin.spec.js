const { test, expect } = require('@playwright/test');
const LoginPage = require('../../pages/LoginPage');
const AdminPage = require('../../pages/AdminPage');
const Config = require('../../utils/ConfigReader');
const ScreenshotUtil = require('../../utils/ScreenshotUtil');

test.describe('Admin Module Tests', () => {
    let loginPage;
    let adminPage;

    test.beforeEach(async ({ page }, testInfo) => {
        console.log(`\n [Admin Module] Starting: ${testInfo.title}`);
        loginPage = new LoginPage(page);
        adminPage = new AdminPage(page);

        await page.goto(Config.baseUrl, { waitUntil: 'domcontentloaded' });
        await loginPage.login(Config.username, Config.password);
        
        await ScreenshotUtil.attachScreenshot(page, testInfo, '01-After-Login');
    });

    test.afterEach(async ({ page }, testInfo) => {
        if (testInfo.status !== testInfo.expectedStatus) {
            await ScreenshotUtil.attachScreenshot(page, testInfo, 'Test-Failure');
            console.log(` [Admin] Test Failed: ${testInfo.title}`);
        } else {
            console.log(` [Admin] Test Passed: ${testInfo.title}`);
            await ScreenshotUtil.attachScreenshot(page, testInfo, 'Test-Passed');
        }
    });

    test('TC01 - Open Admin Page', async ({ page }, testInfo) => {
        await adminPage.openAdmin();
        await expect(page.locator('.oxd-topbar-header-breadcrumb-module')).toHaveText('Admin');
        await ScreenshotUtil.attachScreenshot(page, testInfo, 'Admin-Page-Opened');
    });

    test('TC02 - Search Existing User', async ({ page }, testInfo) => {
        await adminPage.openAdmin();
        await adminPage.searchUser('Admin');
        await expect(page.locator('.oxd-table-body')).toContainText('Admin');
        await ScreenshotUtil.attachScreenshot(page, testInfo, 'Search-Existing-User');
    });

    test('TC04 - Verify Add Button Visible', async ({ page }, testInfo) => {
        await adminPage.openAdmin();
        await expect(page.getByRole('button', { name: 'Add' })).toBeVisible();
        await ScreenshotUtil.attachElementScreenshot(
            page, 
            'button:has-text("Add")', 
            testInfo, 
            'Add-Button'
        );
    });

    test('TC05 - Verify Reset Button', async ({ page }, testInfo) => {
        await adminPage.openAdmin();
        const usernameField = page.locator('(//input[contains(@class,"oxd-input")])[2]');
        await usernameField.fill('Admin');
        await page.getByRole('button', { name: 'Reset' }).click();
        await expect(usernameField).toHaveValue('');
        await ScreenshotUtil.attachScreenshot(page, testInfo, 'Reset-Button');
    });

    test('TC06 - Verify Search Button', async ({ page }, testInfo) => {
        await adminPage.openAdmin();
        await expect(page.getByRole('button', { name: 'Search' })).toBeVisible();
        await ScreenshotUtil.attachElementScreenshot(
            page,
            'button[type="submit"]',
            testInfo,
            'Search-Button'
        );
    });

    test('TC07 - Verify User Role Filter Visible', async ({ page }, testInfo) => {
        await adminPage.openAdmin();
        await expect(page.locator('.oxd-select-wrapper').first()).toBeVisible();
        await ScreenshotUtil.attachElementScreenshot(
            page,
            '.oxd-select-wrapper:first-child',
            testInfo,
            'User-Role-Filter'
        );
    });

    test('TC08 - Verify Status Filter Visible', async ({ page }, testInfo) => {
        await adminPage.openAdmin();
        await expect(page.locator('.oxd-select-wrapper').nth(1)).toBeVisible();
        await ScreenshotUtil.attachElementScreenshot(
            page,
            '.oxd-select-wrapper:nth-child(2)',
            testInfo,
            'Status-Filter'
        );
    });

    test('TC09 - Verify Admin Table Display', async ({ page }, testInfo) => {
        await adminPage.openAdmin();
        await expect(page.locator('.oxd-table')).toBeVisible();
        await ScreenshotUtil.attachElementScreenshot(
            page,
            '.oxd-table',
            testInfo,
            'Admin-Table'
        );
    });

    test('TC10 - Verify Records Found Label', async ({ page }, testInfo) => {
        await adminPage.openAdmin();
        await expect(page.locator('body')).toContainText('Records Found');
        await ScreenshotUtil.attachElementScreenshot(
            page,
            '.orangehrm-records-found',
            testInfo,
            'Records-Found'
        );
    });

    test('TC11 - Verify Username Field Exists', async ({ page }, testInfo) => {
        await adminPage.openAdmin();
        await expect(page.locator('(//input[contains(@class,"oxd-input")])[2]')).toBeVisible();
        await ScreenshotUtil.attachElementScreenshot(
            page,
            '(//input[contains(@class,"oxd-input")])[2]',
            testInfo,
            'Username-Field'
        );
    });

    test('TC12 - Verify Search Form Visible', async ({ page }, testInfo) => {
        await adminPage.openAdmin();
        await expect(page.locator('.orangehrm-paper-container')).toBeVisible();
        await ScreenshotUtil.attachElementScreenshot(
            page,
            '.orangehrm-paper-container',
            testInfo,
            'Search-Form'
        );
    });
});