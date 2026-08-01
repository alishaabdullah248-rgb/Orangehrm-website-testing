# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: dashboard\dashboard.spec.js >> Dashboard Module Tests >> TC13 - Dashboard Loads Successfully
- Location: tests\dashboard\dashboard.spec.js:27:5

# Error details

```
Error: page.goto: Target page, context or browser has been closed
Call log:
  - navigating to "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login", waiting until "domcontentloaded"

```

```
Error: page.screenshot: Target page, context or browser has been closed
```

# Test source

```ts
  1  | class ScreenshotUtil {
  2  |     static async attachScreenshot(page, testInfo, name = 'screenshot') {
> 3  |         const screenshot = await page.screenshot({
     |                                       ^ Error: page.screenshot: Target page, context or browser has been closed
  4  |             fullPage: true
  5  |         });
  6  |         await testInfo.attach(name, {
  7  |             body: screenshot,
  8  |             contentType: 'image/png'
  9  |         });
  10 |     }
  11 | 
  12 |     static async saveScreenshot(page, fileName) {
  13 |         await page.screenshot({
  14 |             path: `test-results/screenshots/${fileName}.png`,
  15 |             fullPage: true
  16 |         });
  17 |     }
  18 | 
  19 |     static async attachElementScreenshot(page, selector, testInfo, name = 'element') {
  20 |         try {
  21 |             const element = page.locator(selector).first();
  22 |             await element.waitFor({ state: 'visible', timeout: 5000 });
  23 |             const screenshot = await element.screenshot();
  24 |             await testInfo.attach(name, {
  25 |                 body: screenshot,
  26 |                 contentType: 'image/png'
  27 |             });
  28 |         } catch (error) {
  29 |             console.error(`Failed to take element screenshot: ${error.message}`);
  30 |         }
  31 |     }
  32 | }
  33 | 
  34 | module.exports = ScreenshotUtil;
```