# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: admin\admin.spec.js >> Admin Module Tests >> TC01 - Open Admin Page
- Location: tests\admin\admin.spec.js:32:5

# Error details

```
Error: page.goto: net::ERR_INTERNET_DISCONNECTED at https://opensource-demo.orangehrmlive.com/web/index.php/auth/login
Call log:
  - navigating to "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login", waiting until "domcontentloaded"

```

# Page snapshot

```yaml
- generic [ref=e3]:
  - generic [ref=e5]:
    - heading "Press space to play" [level=1] [ref=e6]
    - generic [ref=e7]:
      - paragraph [ref=e8]: "Try:"
      - list [ref=e9]:
        - listitem [ref=e10]: Checking the network cables, modem, and router
        - listitem [ref=e11]: Reconnecting to Wi-Fi
        - listitem [ref=e12]:
          - link "Running Windows Network Diagnostics" [ref=e13] [cursor=pointer]:
            - /url: javascript:diagnoseErrors()
    - generic [ref=e14]: ERR_INTERNET_DISCONNECTED
  - application "Dino game, press space to play" [ref=e16]
```

# Test source

```ts
  1   | const { test, expect } = require('@playwright/test');
  2   | const LoginPage = require('../../pages/LoginPage');
  3   | const AdminPage = require('../../pages/AdminPage');
  4   | const Config = require('../../utils/ConfigReader');
  5   | const ScreenshotUtil = require('../../utils/ScreenshotUtil');
  6   | 
  7   | test.describe('Admin Module Tests', () => {
  8   |     let loginPage;
  9   |     let adminPage;
  10  | 
  11  |     test.beforeEach(async ({ page }, testInfo) => {
  12  |         console.log(`\n [Admin Module] Starting: ${testInfo.title}`);
  13  |         loginPage = new LoginPage(page);
  14  |         adminPage = new AdminPage(page);
  15  | 
> 16  |         await page.goto(Config.baseUrl, { waitUntil: 'domcontentloaded' });
      |                    ^ Error: page.goto: net::ERR_INTERNET_DISCONNECTED at https://opensource-demo.orangehrmlive.com/web/index.php/auth/login
  17  |         await loginPage.login(Config.username, Config.password);
  18  |         
  19  |         await ScreenshotUtil.attachScreenshot(page, testInfo, '01-After-Login');
  20  |     });
  21  | 
  22  |     test.afterEach(async ({ page }, testInfo) => {
  23  |         if (testInfo.status !== testInfo.expectedStatus) {
  24  |             await ScreenshotUtil.attachScreenshot(page, testInfo, 'Test-Failure');
  25  |             console.log(` [Admin] Test Failed: ${testInfo.title}`);
  26  |         } else {
  27  |             console.log(` [Admin] Test Passed: ${testInfo.title}`);
  28  |             await ScreenshotUtil.attachScreenshot(page, testInfo, 'Test-Passed');
  29  |         }
  30  |     });
  31  | 
  32  |     test('TC01 - Open Admin Page', async ({ page }, testInfo) => {
  33  |         await adminPage.openAdmin();
  34  |         await expect(page.locator('.oxd-topbar-header-breadcrumb-module')).toHaveText('Admin');
  35  |         await ScreenshotUtil.attachScreenshot(page, testInfo, 'Admin-Page-Opened');
  36  |     });
  37  | 
  38  |     test('TC02 - Search Existing User', async ({ page }, testInfo) => {
  39  |         await adminPage.openAdmin();
  40  |         await adminPage.searchUser('Admin');
  41  |         await expect(page.locator('.oxd-table-body')).toContainText('Admin');
  42  |         await ScreenshotUtil.attachScreenshot(page, testInfo, 'Search-Existing-User');
  43  |     });
  44  | 
  45  |     test('TC04 - Verify Add Button Visible', async ({ page }, testInfo) => {
  46  |         await adminPage.openAdmin();
  47  |         await expect(page.getByRole('button', { name: 'Add' })).toBeVisible();
  48  |         await ScreenshotUtil.attachElementScreenshot(
  49  |             page, 
  50  |             'button:has-text("Add")', 
  51  |             testInfo, 
  52  |             'Add-Button'
  53  |         );
  54  |     });
  55  | 
  56  |     test('TC05 - Verify Reset Button', async ({ page }, testInfo) => {
  57  |         await adminPage.openAdmin();
  58  |         const usernameField = page.locator('(//input[contains(@class,"oxd-input")])[2]');
  59  |         await usernameField.fill('Admin');
  60  |         await page.getByRole('button', { name: 'Reset' }).click();
  61  |         await expect(usernameField).toHaveValue('');
  62  |         await ScreenshotUtil.attachScreenshot(page, testInfo, 'Reset-Button');
  63  |     });
  64  | 
  65  |     test('TC06 - Verify Search Button', async ({ page }, testInfo) => {
  66  |         await adminPage.openAdmin();
  67  |         await expect(page.getByRole('button', { name: 'Search' })).toBeVisible();
  68  |         await ScreenshotUtil.attachElementScreenshot(
  69  |             page,
  70  |             'button[type="submit"]',
  71  |             testInfo,
  72  |             'Search-Button'
  73  |         );
  74  |     });
  75  | 
  76  |     test('TC07 - Verify User Role Filter Visible', async ({ page }, testInfo) => {
  77  |         await adminPage.openAdmin();
  78  |         await expect(page.locator('.oxd-select-wrapper').first()).toBeVisible();
  79  |         await ScreenshotUtil.attachElementScreenshot(
  80  |             page,
  81  |             '.oxd-select-wrapper:first-child',
  82  |             testInfo,
  83  |             'User-Role-Filter'
  84  |         );
  85  |     });
  86  | 
  87  |     test('TC08 - Verify Status Filter Visible', async ({ page }, testInfo) => {
  88  |         await adminPage.openAdmin();
  89  |         await expect(page.locator('.oxd-select-wrapper').nth(1)).toBeVisible();
  90  |         await ScreenshotUtil.attachElementScreenshot(
  91  |             page,
  92  |             '.oxd-select-wrapper:nth-child(2)',
  93  |             testInfo,
  94  |             'Status-Filter'
  95  |         );
  96  |     });
  97  | 
  98  |     test('TC09 - Verify Admin Table Display', async ({ page }, testInfo) => {
  99  |         await adminPage.openAdmin();
  100 |         await expect(page.locator('.oxd-table')).toBeVisible();
  101 |         await ScreenshotUtil.attachElementScreenshot(
  102 |             page,
  103 |             '.oxd-table',
  104 |             testInfo,
  105 |             'Admin-Table'
  106 |         );
  107 |     });
  108 | 
  109 |     test('TC10 - Verify Records Found Label', async ({ page }, testInfo) => {
  110 |         await adminPage.openAdmin();
  111 |         await expect(page.locator('body')).toContainText('Records Found');
  112 |         await ScreenshotUtil.attachElementScreenshot(
  113 |             page,
  114 |             '.orangehrm-records-found',
  115 |             testInfo,
  116 |             'Records-Found'
```