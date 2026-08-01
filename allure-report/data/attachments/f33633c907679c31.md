# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: dashboard\dashboard.spec.js >> Dashboard Module Tests >> TC13 - Dashboard Loads Successfully
- Location: tests\dashboard\dashboard.spec.js:27:5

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
  1  | const { test, expect } = require('@playwright/test');
  2  | const LoginPage = require('../../pages/LoginPage');
  3  | const Config = require('../../utils/ConfigReader');
  4  | const ScreenshotUtil = require('../../utils/ScreenshotUtil');
  5  | 
  6  | test.describe('Dashboard Module Tests', () => {
  7  |     let loginPage;
  8  | 
  9  |     test.beforeEach(async ({ page }, testInfo) => {
  10 |         console.log(`\n [Dashboard Module] Starting: ${testInfo.title}`);
  11 |         loginPage = new LoginPage(page);
> 12 |         await page.goto(Config.baseUrl, { waitUntil: 'domcontentloaded' });
     |                    ^ Error: page.goto: net::ERR_INTERNET_DISCONNECTED at https://opensource-demo.orangehrmlive.com/web/index.php/auth/login
  13 |         await loginPage.login(Config.username, Config.password);
  14 |         await page.waitForLoadState('networkidle');
  15 |         await ScreenshotUtil.attachScreenshot(page, testInfo, 'Dashboard-Loaded');
  16 |     });
  17 | 
  18 |     test.afterEach(async ({ page }, testInfo) => {
  19 |         if (testInfo.status !== testInfo.expectedStatus) {
  20 |             await ScreenshotUtil.attachScreenshot(page, testInfo, 'Test-Failure');
  21 |             console.log(` [Dashboard] Test Failed: ${testInfo.title}`);
  22 |         } else {
  23 |             console.log(` [Dashboard] Test Passed: ${testInfo.title}`);
  24 |         }
  25 |     });
  26 | 
  27 |     test('TC13 - Dashboard Loads Successfully', async ({ page }, testInfo) => {
  28 |         await expect(page).toHaveURL(/dashboard/);
  29 |         await expect(page.locator('.oxd-topbar-header-title')).toBeVisible();
  30 |         await ScreenshotUtil.attachScreenshot(page, testInfo, 'Dashboard-Verified');
  31 |     });
  32 | 
  33 |     test('TC14 - Quick Launch Visible', async ({ page }, testInfo) => {
  34 |         await expect(page.locator('.oxd-topbar-header')).toBeVisible();
  35 |         await ScreenshotUtil.attachElementScreenshot(
  36 |             page,
  37 |             '.oxd-topbar-header',
  38 |             testInfo,
  39 |             'Quick-Launch'
  40 |         );
  41 |     });
  42 | 
  43 |     test('TC15 - User Menu Visible', async ({ page }, testInfo) => {
  44 |         await expect(page.locator('.oxd-userdropdown-tab')).toBeVisible();
  45 |         await ScreenshotUtil.attachElementScreenshot(
  46 |             page,
  47 |             '.oxd-userdropdown-tab',
  48 |             testInfo,
  49 |             'User-Menu'
  50 |         );
  51 |     });
  52 | 
  53 |     test('TC16 - Dashboard Widget Visible', async ({ page }, testInfo) => {
  54 |         await expect(page.locator('.orangehrm-dashboard-grid')).toBeVisible();
  55 |         await ScreenshotUtil.attachElementScreenshot(
  56 |             page,
  57 |             '.orangehrm-dashboard-grid',
  58 |             testInfo,
  59 |             'Dashboard-Widgets'
  60 |         );
  61 |     });
  62 | 
  63 |     test('TC17 - Dashboard Refresh', async ({ page }, testInfo) => {
  64 |         await page.reload();
  65 |         await page.waitForLoadState('networkidle');
  66 |         await expect(page).toHaveURL(/dashboard/);
  67 |         await ScreenshotUtil.attachScreenshot(page, testInfo, 'Dashboard-Refreshed');
  68 |     });
  69 | });
```