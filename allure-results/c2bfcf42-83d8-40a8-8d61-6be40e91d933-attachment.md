# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: pim\pim.spec.js >> PIM Module Tests >> TC46 - Edit Employee
- Location: tests\pim\pim.spec.js:94:5

# Error details

```
Test timeout of 120000ms exceeded.
```

```
Error: page.screenshot: Target page, context or browser has been closed
```

# Page snapshot

```yaml
- generic [ref=e3]:
  - generic:
    - complementary [ref=e4]:
      - navigation "Sidepanel" [ref=e5]:
        - generic [ref=e6]:
          - link "client brand banner" [ref=e7] [cursor=pointer]:
            - /url: https://www.orangehrm.com/
            - img "client brand banner" [ref=e9]
          - text: 
        - generic [ref=e10]:
          - generic [ref=e11]:
            - generic [ref=e12]:
              - textbox "Search" [ref=e15]
              - button "" [ref=e16] [cursor=pointer]:
                - generic [ref=e17]: 
            - separator [ref=e18]
          - list [ref=e19]:
            - listitem [ref=e20]:
              - link "Admin" [ref=e21] [cursor=pointer]:
                - /url: /web/index.php/admin/viewAdminModule
                - generic [ref=e24]: Admin
            - listitem [ref=e25]:
              - link "PIM" [ref=e26] [cursor=pointer]:
                - /url: /web/index.php/pim/viewPimModule
                - generic [ref=e40]: PIM
            - listitem [ref=e41]:
              - link "Leave" [ref=e42] [cursor=pointer]:
                - /url: /web/index.php/leave/viewLeaveModule
                - generic [ref=e45]: Leave
            - listitem [ref=e46]:
              - link "Time" [ref=e47] [cursor=pointer]:
                - /url: /web/index.php/time/viewTimeModule
                - generic [ref=e53]: Time
            - listitem [ref=e54]:
              - link "Recruitment" [ref=e55] [cursor=pointer]:
                - /url: /web/index.php/recruitment/viewRecruitmentModule
                - generic [ref=e61]: Recruitment
            - listitem [ref=e62]:
              - link "My Info" [ref=e63] [cursor=pointer]:
                - /url: /web/index.php/pim/viewMyDetails
                - generic [ref=e69]: My Info
            - listitem [ref=e70]:
              - link "Performance" [ref=e71] [cursor=pointer]:
                - /url: /web/index.php/performance/viewPerformanceModule
                - generic [ref=e79]: Performance
            - listitem [ref=e80]:
              - link "Dashboard" [ref=e81] [cursor=pointer]:
                - /url: /web/index.php/dashboard/index
                - generic [ref=e84]: Dashboard
            - listitem [ref=e85]:
              - link "Directory" [ref=e86] [cursor=pointer]:
                - /url: /web/index.php/directory/viewDirectory
                - generic [ref=e89]: Directory
            - listitem [ref=e90]:
              - link "Maintenance" [ref=e91] [cursor=pointer]:
                - /url: /web/index.php/maintenance/viewMaintenanceModule
                - generic [ref=e95]: Maintenance
            - listitem [ref=e96]:
              - link "Claim" [ref=e97] [cursor=pointer]:
                - /url: /web/index.php/claim/viewClaimModule
                - img [ref=e100]
                - generic [ref=e104]: Claim
            - listitem [ref=e105]:
              - link "Buzz" [ref=e106] [cursor=pointer]:
                - /url: /web/index.php/buzz/viewBuzz
                - generic [ref=e109]: Buzz
    - banner [ref=e110]:
      - generic [ref=e111]:
        - generic [ref=e112]:
          - text: 
          - heading "PIM" [level=6] [ref=e114]
        - link "Upgrade" [ref=e116]:
          - /url: https://orangehrm.com/open-source/upgrade-to-advanced
          - button "Upgrade" [ref=e117] [cursor=pointer]: Upgrade
        - list [ref=e123]:
          - listitem [ref=e124]:
            - generic [ref=e125] [cursor=pointer]:
              - img "profile picture" [ref=e126]
              - paragraph [ref=e127]: manda user
              - generic [ref=e128]: 
      - navigation "Topbar Menu" [ref=e130]:
        - list [ref=e131]:
          - listitem [ref=e132] [cursor=pointer]:
            - generic [ref=e133]:
              - text: Configuration
              - generic [ref=e134]: 
          - listitem [ref=e135] [cursor=pointer]:
            - link "Employee List" [ref=e136]:
              - /url: "#"
          - listitem [ref=e137] [cursor=pointer]:
            - link "Add Employee" [ref=e138]:
              - /url: "#"
          - listitem [ref=e139] [cursor=pointer]:
            - link "Reports" [ref=e140]:
              - /url: "#"
          - button "" [ref=e142] [cursor=pointer]:
            - generic [ref=e143]: 
  - generic [ref=e144]:
    - generic [ref=e147]:
      - heading "Add Employee" [level=6] [ref=e148]
      - separator [ref=e149]
      - generic [ref=e150]:
        - generic [ref=e151]:
          - generic [ref=e152]:
            - generic [ref=e154]:
              - button "Choose File"
              - generic [ref=e155]:
                - img "profile picture" [ref=e157]
                - button "" [ref=e158] [cursor=pointer]:
                  - generic [ref=e159]: 
            - paragraph [ref=e160]: "Accepts jpg, .png, .gif up to 1MB. Recommended dimensions: 200px X 200px"
          - generic [ref=e161]:
            - generic [ref=e162]:
              - generic [ref=e165]:
                - generic [ref=e167]: Employee Full Name*
                - generic [ref=e168]:
                  - generic [ref=e169]:
                    - textbox "First Name" [ref=e171]
                    - generic [ref=e172]: Required
                  - textbox "Middle Name" [ref=e175]
                  - generic [ref=e176]:
                    - textbox "Last Name" [ref=e178]
                    - generic [ref=e179]: Required
              - generic [ref=e182]:
                - generic [ref=e184]: Employee Id
                - textbox [ref=e186]: "0378"
            - separator [ref=e187]
            - generic [ref=e188]:
              - paragraph [ref=e189]: Create Login Details
              - checkbox [ref=e192]
        - separator [ref=e194]
        - generic [ref=e195]:
          - paragraph [ref=e196]: "* Required"
          - button "Cancel" [ref=e197] [cursor=pointer]
          - button "Save" [active] [ref=e198] [cursor=pointer]
    - generic [ref=e199]:
      - paragraph [ref=e200]: OrangeHRM OS 5.8
      - paragraph [ref=e201]:
        - text: © 2005 - 2026
        - link "OrangeHRM, Inc" [ref=e202] [cursor=pointer]:
          - /url: http://www.orangehrm.com
        - text: . All rights reserved.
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