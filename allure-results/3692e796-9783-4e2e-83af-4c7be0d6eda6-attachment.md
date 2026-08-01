# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: pim\pim.spec.js >> PIM Module Tests >> TC48 - Verify Employee ID Field
- Location: tests\pim\pim.spec.js:133:5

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
- textbox: "0380"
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
  36  |         const employeeData = Config.employeeData;
  37  |         await pimPage.openPIM();
  38  |         await ScreenshotUtil.attachScreenshot(page, testInfo, 'Before-Add-Employee');
  39  |         
  40  |         await pimPage.addEmployee(
  41  |             employeeData.firstName,
  42  |             employeeData.middleName,
  43  |             employeeData.lastName
  44  |         );
  45  |         
  46  |         await expect(page.locator('.orangehrm-edit-employee-content')).toBeVisible();
  47  |         await ScreenshotUtil.attachScreenshot(page, testInfo, 'After-Add-Employee');
  48  |     });
  49  | 
  50  | 
  51  |     test('TC43 - Verify Add Employee Button', async ({ page }, testInfo) => {
  52  |         await pimPage.openPIM();
  53  |         await expect(page.getByRole('button', { name: 'Add' })).toBeVisible();
  54  |         await ScreenshotUtil.attachElementScreenshot(
  55  |             page,
  56  |             'button:has-text("Add")',
  57  |             testInfo,
  58  |             'Add-Employee-Button'
  59  |         );
  60  |     });
  61  | 
  62  | 
  63  |     test('TC44 - Verify Employee List Visible', async ({ page }, testInfo) => {
  64  |         await pimPage.openPIM();
  65  |         await expect(page.locator('.oxd-table')).toBeVisible();
  66  |         await ScreenshotUtil.attachElementScreenshot(
  67  |             page,
  68  |             '.oxd-table',
  69  |             testInfo,
  70  |             'Employee-List'
  71  |         );
  72  |     });
  73  | 
  74  | 
  75  |     test('TC45 - Search Employee by Name', async ({ page }, testInfo) => {
  76  |         const employeeData = Config.employeeData;
  77  |         await pimPage.openPIM();
  78  |         
  79  |         await pimPage.addEmployee(
  80  |             employeeData.firstName,
  81  |             employeeData.middleName,
  82  |             employeeData.lastName
  83  |         );
  84  |         
  85  | 
  86  |         await pimPage.goToEmployeeList();
  87  |         
  88  |         await pimPage.searchEmployee(`${employeeData.firstName} ${employeeData.lastName}`);
  89  |         await ScreenshotUtil.attachScreenshot(page, testInfo, 'Search-Employee-Result');
  90  |         
  91  |         await expect(page.locator('.oxd-table-body')).toContainText(employeeData.firstName);
  92  |     });
  93  | 
  94  |     test('TC46 - Edit Employee', async ({ page }, testInfo) => {
  95  |         const employeeData = Config.employeeData;
  96  |         await pimPage.openPIM();
  97  |         
  98  |         await pimPage.addEmployee(
  99  |             employeeData.firstName,
  100 |             employeeData.middleName,
  101 |             employeeData.lastName
  102 |         );
  103 |         
  104 |         await pimPage.goToEmployeeList();
  105 |         
  106 |         await pimPage.editFirstEmployee({
  107 |             firstName: 'UpdatedFirstName'
  108 |         });
  109 |         
  110 |         await ScreenshotUtil.attachScreenshot(page, testInfo, 'Employee-Updated');
  111 |         await expect(page.locator('.orangehrm-edit-employee-content')).toBeVisible();
  112 |     });
  113 | 
  114 | 
  115 |     test('TC47 - Delete Employee', async ({ page }, testInfo) => {
  116 |         const employeeData = Config.employeeData;
  117 |         await pimPage.openPIM();
  118 |         
  119 |         await pimPage.addEmployee(
  120 |             employeeData.firstName,employeeData.middleName,employeeData.lastName
  121 |         );
  122 |         
  123 | 
  124 |         await pimPage.goToEmployeeList();
  125 |         
  126 |         await pimPage.deleteFirstEmployee();
  127 |         await ScreenshotUtil.attachScreenshot(page, testInfo, 'Employee-Deleted');
  128 |         
  129 |         // Verify deletion success message
  130 |         await expect(page.locator('.oxd-alert-content--success')).toBeVisible();
  131 |     });
  132 | 
  133 |     test('TC48 - Verify Employee ID Field', async ({ page }, testInfo) => {
  134 |         await pimPage.openPIM();
  135 |         await pimPage.clickAdd();  
> 136 |         await expect(page.locator('input[class*="employeeId"]')).toBeVisible();
      |                                                                  ^ Error: expect(locator).toBeVisible() failed
  137 |         await ScreenshotUtil.attachElementScreenshot(
  138 |             page,
  139 |             'input[class*="employeeId"]',
  140 |             testInfo,
  141 |             'Employee-ID-Field'
  142 |         );
  143 |     });
  144 | });
```