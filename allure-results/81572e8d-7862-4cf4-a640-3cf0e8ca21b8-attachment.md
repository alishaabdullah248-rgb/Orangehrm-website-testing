# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: pim\pim.spec.js >> PIM Module Tests >> TC48 - Verify Employee ID Field
- Location: tests\pim\pim.spec.js:141:5

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: locator('input[class*="employeeId"]')
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" with timeout 5000ms
  - waiting for locator('input[class*="employeeId"]')

```

```yaml
- complementary:
  - navigation "Sidepanel":
    - link "client brand banner":
      - /url: https://www.orangehrm.com/
      - img "client brand banner"
    - textbox "Search"
    - button ""
    - separator
    - list:
      - listitem:
        - link "Admin":
          - /url: /web/index.php/admin/viewAdminModule
      - listitem:
        - link "PIM":
          - /url: /web/index.php/pim/viewPimModule
      - listitem:
        - link "Leave":
          - /url: /web/index.php/leave/viewLeaveModule
      - listitem:
        - link "Time":
          - /url: /web/index.php/time/viewTimeModule
      - listitem:
        - link "Recruitment":
          - /url: /web/index.php/recruitment/viewRecruitmentModule
      - listitem:
        - link "My Info":
          - /url: /web/index.php/pim/viewMyDetails
      - listitem:
        - link "Performance":
          - /url: /web/index.php/performance/viewPerformanceModule
      - listitem:
        - link "Dashboard":
          - /url: /web/index.php/dashboard/index
      - listitem:
        - link "Directory":
          - /url: /web/index.php/directory/viewDirectory
      - listitem:
        - link "Maintenance":
          - /url: /web/index.php/maintenance/viewMaintenanceModule
      - listitem:
        - link "Claim":
          - /url: /web/index.php/claim/viewClaimModule
          - img
          - text: Claim
      - listitem:
        - link "Buzz":
          - /url: /web/index.php/buzz/viewBuzz
- banner:
  - heading "PIM" [level=6]
  - link "Upgrade":
    - /url: https://orangehrm.com/open-source/upgrade-to-advanced
    - button "Upgrade"
  - list:
    - listitem:
      - img "profile picture"
      - paragraph: manda user
      - text: 
  - navigation "Topbar Menu":
    - list:
      - listitem: Configuration 
      - listitem:
        - link "Employee List":
          - /url: "#"
      - listitem:
        - link "Add Employee":
          - /url: "#"
      - listitem:
        - link "Reports":
          - /url: "#"
      - button ""
- heading "Add Employee" [level=6]
- separator
- button "Choose File"
- img "profile picture"
- button ""
- paragraph: "Accepts jpg, .png, .gif up to 1MB. Recommended dimensions: 200px X 200px"
- text: Employee Full Name*
- textbox "First Name"
- textbox "Middle Name"
- textbox "Last Name"
- text: Employee Id
- textbox: "0383"
- separator
- paragraph: Create Login Details
- checkbox
- separator
- paragraph: "* Required"
- button "Cancel"
- button "Save"
- paragraph: OrangeHRM OS 5.8
- paragraph:
  - text: © 2005 - 2026
  - link "OrangeHRM, Inc":
    - /url: http://www.orangehrm.com
  - text: . All rights reserved.
```

# Test source

```ts
  44  |             employeeData.middleName,
  45  |             employeeData.lastName
  46  |         );
  47  |         
  48  |         // ✅ FIXED: Use more specific selector
  49  |         await expect(page.locator('.orangehrm-edit-employee-content')).toBeVisible();
  50  |         await ScreenshotUtil.attachScreenshot(page, testInfo, 'After-Add-Employee');
  51  |     });
  52  | 
  53  |     // ✅ TC43 - Verify Add Employee Button
  54  |     test('TC43 - Verify Add Employee Button', async ({ page }, testInfo) => {
  55  |         await pimPage.openPIM();
  56  |         await expect(page.getByRole('button', { name: 'Add' })).toBeVisible();
  57  |         await ScreenshotUtil.attachElementScreenshot(
  58  |             page,
  59  |             'button:has-text("Add")',
  60  |             testInfo,
  61  |             'Add-Employee-Button'
  62  |         );
  63  |     });
  64  | 
  65  |     // ✅ TC44 - Verify Employee List Visible
  66  |     test('TC44 - Verify Employee List Visible', async ({ page }, testInfo) => {
  67  |         await pimPage.openPIM();
  68  |         await expect(page.locator('.oxd-table')).toBeVisible();
  69  |         await ScreenshotUtil.attachElementScreenshot(
  70  |             page,
  71  |             '.oxd-table',
  72  |             testInfo,
  73  |             'Employee-List'
  74  |         );
  75  |     });
  76  | 
  77  |     // ✅ TC45 - Search Employee by Name (FIXED)
  78  |     test('TC45 - Search Employee by Name', async ({ page }, testInfo) => {
  79  |         const employeeData = Config.employeeData;
  80  |         await pimPage.openPIM();
  81  |         
  82  |         await pimPage.addEmployee(
  83  |             employeeData.firstName,
  84  |             employeeData.middleName,
  85  |             employeeData.lastName
  86  |         );
  87  |         
  88  |         // ✅ FIXED: Use correct URL
  89  |         await pimPage.goToEmployeeList();
  90  |         
  91  |         await pimPage.searchEmployee(`${employeeData.firstName} ${employeeData.lastName}`);
  92  |         await ScreenshotUtil.attachScreenshot(page, testInfo, 'Search-Employee-Result');
  93  |         
  94  |         await expect(page.locator('.oxd-table-body')).toContainText(employeeData.firstName);
  95  |     });
  96  | 
  97  |     // ✅ TC46 - Edit Employee (FIXED)
  98  |     test('TC46 - Edit Employee', async ({ page }, testInfo) => {
  99  |         const employeeData = Config.employeeData;
  100 |         await pimPage.openPIM();
  101 |         
  102 |         await pimPage.addEmployee(
  103 |             employeeData.firstName,
  104 |             employeeData.middleName,
  105 |             employeeData.lastName
  106 |         );
  107 |         
  108 |         // ✅ FIXED: Use correct URL
  109 |         await pimPage.goToEmployeeList();
  110 |         
  111 |         await pimPage.editFirstEmployee({
  112 |             firstName: 'UpdatedFirstName'
  113 |         });
  114 |         
  115 |         await ScreenshotUtil.attachScreenshot(page, testInfo, 'Employee-Updated');
  116 |         await expect(page.locator('.orangehrm-edit-employee-content')).toBeVisible();
  117 |     });
  118 | 
  119 |     // ✅ TC47 - Delete Employee (FIXED)
  120 |     test('TC47 - Delete Employee', async ({ page }, testInfo) => {
  121 |         const employeeData = Config.employeeData;
  122 |         await pimPage.openPIM();
  123 |         
  124 |         await pimPage.addEmployee(
  125 |             employeeData.firstName,
  126 |             employeeData.middleName,
  127 |             employeeData.lastName
  128 |         );
  129 |         
  130 |         // ✅ FIXED: Use correct URL
  131 |         await pimPage.goToEmployeeList();
  132 |         
  133 |         await pimPage.deleteFirstEmployee();
  134 |         await ScreenshotUtil.attachScreenshot(page, testInfo, 'Employee-Deleted');
  135 |         
  136 |         // Verify deletion success message
  137 |         await expect(page.locator('.oxd-alert-content--success')).toBeVisible();
  138 |     });
  139 | 
  140 |     // ✅ TC48 - Verify Employee ID Field (FIXED)
  141 |     test('TC48 - Verify Employee ID Field', async ({ page }, testInfo) => {
  142 |         await pimPage.openPIM();
  143 |         await pimPage.clickAdd();  // ✅ Now this method exists
> 144 |         await expect(page.locator('input[class*="employeeId"]')).toBeVisible();
      |                                                                  ^ Error: expect(locator).toBeVisible() failed
  145 |         await ScreenshotUtil.attachElementScreenshot(
  146 |             page,
  147 |             'input[class*="employeeId"]',
  148 |             testInfo,
  149 |             'Employee-ID-Field'
  150 |         );
  151 |     });
  152 | });
```