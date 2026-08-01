const { test, expect } = require('@playwright/test');
const LoginPage = require('../../pages/LoginPage');
const PIMPage = require('../../pages/PIMPage');
const Config = require('../../utils/ConfigReader');
const ScreenshotUtil = require('../../utils/ScreenshotUtil');

test.describe('PIM Module Tests', () => {
    let loginPage;
    let pimPage;

    test.beforeEach(async ({ page }, testInfo) => {
        console.log(`\n [PIM Module] Starting: ${testInfo.title}`);
        loginPage = new LoginPage(page);
        pimPage = new PIMPage(page);
        await page.goto(Config.baseUrl);
        await loginPage.login(Config.username, Config.password);
        await ScreenshotUtil.attachScreenshot(page, testInfo, 'Login-Success');
    });

    test.afterEach(async ({ page }, testInfo) => {
        if (testInfo.status !== testInfo.expectedStatus) {
            await ScreenshotUtil.attachScreenshot(page, testInfo, 'Test-Failure');
            console.log(` [PIM] Test Failed: ${testInfo.title}`);
        } else {
            console.log(` [PIM] Test Passed: ${testInfo.title}`);
        }
    });

    test('TC41 - Open PIM Page', async ({ page }, testInfo) => {
        await pimPage.openPIM();
        await expect(page.locator('.oxd-topbar-header-breadcrumb-module')).toHaveText('PIM');
        await ScreenshotUtil.attachScreenshot(page, testInfo, 'PIM-Page-Opened');
    });

    test('TC42 - Add Employee', async ({ page }, testInfo) => {
        const employeeData = Config.employeeData;
        await pimPage.openPIM();
        await ScreenshotUtil.attachScreenshot(page, testInfo, 'Before-Add-Employee');
        
        await pimPage.addEmployee(
            employeeData.firstName,
            employeeData.middleName,
            employeeData.lastName
        );
        
        await expect(page.locator('.orangehrm-edit-employee-content')).toBeVisible();
        await ScreenshotUtil.attachScreenshot(page, testInfo, 'After-Add-Employee');
    });


    test('TC43 - Verify Add Employee Button', async ({ page }, testInfo) => {
        await pimPage.openPIM();
        await expect(page.getByRole('button', { name: 'Add' })).toBeVisible();
        await ScreenshotUtil.attachElementScreenshot(
            page,
            'button:has-text("Add")',
            testInfo,
            'Add-Employee-Button'
        );
    });


    test('TC44 - Verify Employee List Visible', async ({ page }, testInfo) => {
        await pimPage.openPIM();
        await expect(page.locator('.oxd-table')).toBeVisible();
        await ScreenshotUtil.attachElementScreenshot(
            page,
            '.oxd-table',
            testInfo,
            'Employee-List'
        );
    });


    test('TC45 - Search Employee by Name', async ({ page }, testInfo) => {
        const employeeData = Config.employeeData;
        await pimPage.openPIM();
        
        await pimPage.addEmployee(
            employeeData.firstName,
            employeeData.middleName,
            employeeData.lastName
        );
        

        await pimPage.goToEmployeeList();
        
        await pimPage.searchEmployee(`${employeeData.firstName} ${employeeData.lastName}`);
        await ScreenshotUtil.attachScreenshot(page, testInfo, 'Search-Employee-Result');
        
        await expect(page.locator('.oxd-table-body')).toContainText(employeeData.firstName);
    });

    test('TC46 - Edit Employee', async ({ page }, testInfo) => {
        const employeeData = Config.employeeData;
        await pimPage.openPIM();
        
        await pimPage.addEmployee(
            employeeData.firstName,
            employeeData.middleName,
            employeeData.lastName
        );
        
        await pimPage.goToEmployeeList();
        
        await pimPage.editFirstEmployee({
            firstName: 'UpdatedFirstName'
        });
        
        await ScreenshotUtil.attachScreenshot(page, testInfo, 'Employee-Updated');
        await expect(page.locator('.orangehrm-edit-employee-content')).toBeVisible();
    });


    test('TC47 - Delete Employee', async ({ page }, testInfo) => {
        const employeeData = Config.employeeData;
        await pimPage.openPIM();
        
        await pimPage.addEmployee(
            employeeData.firstName,employeeData.middleName,employeeData.lastName
        );
        

        await pimPage.goToEmployeeList();
        
        await pimPage.deleteFirstEmployee();
        await ScreenshotUtil.attachScreenshot(page, testInfo, 'Employee-Deleted');
        
        // Verify deletion success message
        await expect(page.locator('.oxd-alert-content--success')).toBeVisible();
    });

    test('TC48 - Verify Employee ID Field', async ({ page }, testInfo) => {
        await pimPage.openPIM();
        await pimPage.clickAdd();  
        await expect(page.locator('input[class*="employeeId"]')).toBeVisible();
        await ScreenshotUtil.attachElementScreenshot(
            page,
            'input[class*="employeeId"]',
            testInfo,
            'Employee-ID-Field'
        );
    });
});