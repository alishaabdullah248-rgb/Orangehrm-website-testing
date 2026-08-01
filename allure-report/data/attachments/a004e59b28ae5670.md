# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: pim\pim.spec.js >> PIM Module Tests >> TC47 - Delete Employee
- Location: tests\pim\pim.spec.js:120:5

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: locator('.oxd-alert-content--success')
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" with timeout 5000ms
  - waiting for locator('.oxd-alert-content--success')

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
      - listitem: More 
      - button ""
- heading "Employee Information" [level=5]
- button ""
- separator
- text: Employee Name
- textbox "Type for hints..."
- text: Employee Id
- textbox
- text: Employment Status -- Select --  Include Current Employees Only  Supervisor Name
- textbox "Type for hints..."
- text: Job Title -- Select --  Sub Unit -- Select -- 
- separator
- button "Reset"
- button "Search"
- button " Add"
- separator
- text: (106) Records Found
- table:
  - rowgroup:
    - row " Id  First (& Middle) Name  Last Name  Job Title  Employment Status  Sub Unit  Supervisor  Actions":
      - columnheader "":
        - checkbox ""
        - text: 
      - columnheader "Id "
      - columnheader "First (& Middle) Name "
      - columnheader "Last Name "
      - columnheader "Job Title "
      - columnheader "Employment Status "
      - columnheader "Sub Unit "
      - columnheader "Supervisor "
      - columnheader "Actions"
  - rowgroup:
    - row " 0295 99N75 425 5TlV  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "0295"
      - cell "99N75 425"
      - cell "5TlV"
      - cell
      - cell
      - cell
      - cell
      - cell " ":
        - button ""
        - button ""
    - row " 0312 A8DCo 4Ys 010Z  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "0312"
      - cell "A8DCo 4Ys"
      - cell "010Z"
      - cell
      - cell
      - cell
      - cell
      - cell " ":
        - button ""
        - button ""
    - row " 01715 Amelia Brown  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "01715"
      - cell "Amelia"
      - cell "Brown"
      - cell
      - cell
      - cell
      - cell
      - cell " ":
        - button ""
        - button ""
    - row " 700 aniket Ashok patil  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "700"
      - cell "aniket Ashok"
      - cell "patil"
      - cell
      - cell
      - cell
      - cell
      - cell " ":
        - button ""
        - button ""
    - row " 0360 aniket t t  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "0360"
      - cell "aniket t"
      - cell "t"
      - cell
      - cell
      - cell
      - cell
      - cell " ":
        - button ""
        - button ""
    - row " 0367 Ash J Tyson  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "0367"
      - cell "Ash J"
      - cell "Tyson"
      - cell
      - cell
      - cell
      - cell
      - cell " ":
        - button ""
        - button ""
    - row " 935602 August Shiloh Lesch  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "935602"
      - cell "August Shiloh"
      - cell "Lesch"
      - cell
      - cell
      - cell
      - cell
      - cell " ":
        - button ""
        - button ""
    - row " 0303 bala kumar ravi  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "0303"
      - cell "bala kumar"
      - cell "ravi"
      - cell
      - cell
      - cell
      - cell
      - cell " ":
        - button ""
        - button ""
    - row " 0292 bmrtahvwhibmrtahvwhi hbfqkhjfqbhbfqkhjfqb  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "0292"
      - cell "bmrtahvwhibmrtahvwhi"
      - cell "hbfqkhjfqbhbfqkhjfqb"
      - cell
      - cell
      - cell
      - cell
      - cell " ":
        - button ""
        - button ""
    - row " 0320 Charles Carter  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "0320"
      - cell "Charles"
      - cell "Carter"
      - cell
      - cell
      - cell
      - cell
      - cell " ":
        - button ""
        - button ""
    - row " 00392 Charlotte Smith  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "00392"
      - cell "Charlotte"
      - cell "Smith"
      - cell
      - cell
      - cell
      - cell
      - cell " ":
        - button ""
        - button ""
    - row " 0363 Christopher Mcmillan  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "0363"
      - cell "Christopher"
      - cell "Mcmillan"
      - cell
      - cell
      - cell
      - cell
      - cell " ":
        - button ""
        - button ""
    - row " 0290 dhbrukkuzldhbrukkuzl ibuvlwtfsfibuvlwtfsf  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "0290"
      - cell "dhbrukkuzldhbrukkuzl"
      - cell "ibuvlwtfsfibuvlwtfsf"
      - cell
      - cell
      - cell
      - cell
      - cell " ":
        - button ""
        - button ""
    - row " 0294 DHINA KARAN P  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "0294"
      - cell "DHINA KARAN"
      - cell "P"
      - cell
      - cell
      - cell
      - cell
      - cell " ":
        - button ""
        - button ""
    - row " 09557 Emily Jones  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "09557"
      - cell "Emily"
      - cell "Jones"
      - cell
      - cell
      - cell
      - cell
      - cell " ":
        - button ""
        - button ""
    - row " 1235 FName Mname LName  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "1235"
      - cell "FName Mname"
      - cell "LName"
      - cell
      - cell
      - cell
      - cell
      - cell " ":
        - button ""
        - button ""
    - row " ATPValue ftdkux ltsxgy  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "ATPValue"
      - cell "ftdkux"
      - cell "ltsxgy"
      - cell
      - cell
      - cell
      - cell
      - cell " ":
        - button ""
        - button ""
    - row " ATPValue fthnvn ltwrrt  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "ATPValue"
      - cell "fthnvn"
      - cell "ltwrrt"
      - cell
      - cell
      - cell
      - cell
      - cell " ":
        - button ""
        - button ""
    - row " ATPValue fthnvn ltwrrt  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "ATPValue"
      - cell "fthnvn"
      - cell "ltwrrt"
      - cell
      - cell
      - cell
      - cell
      - cell " ":
        - button ""
        - button ""
    - row " ATPValue fthyfv ltrhtm  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "ATPValue"
      - cell "fthyfv"
      - cell "ltrhtm"
      - cell
      - cell
      - cell
      - cell
      - cell " ":
        - button ""
        - button ""
    - row " ATPValue ftioiu ltpugr  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "ATPValue"
      - cell "ftioiu"
      - cell "ltpugr"
      - cell
      - cell
      - cell
      - cell
      - cell " ":
        - button ""
        - button ""
    - row " ATPValue ftioiu ltpugr  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "ATPValue"
      - cell "ftioiu"
      - cell "ltpugr"
      - cell
      - cell
      - cell
      - cell
      - cell " ":
        - button ""
        - button ""
    - row " ATPValue ftioiu ltpugr  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "ATPValue"
      - cell "ftioiu"
      - cell "ltpugr"
      - cell
      - cell
      - cell
      - cell
      - cell " ":
        - button ""
        - button ""
    - row " ATPValue ftioiu ltpugr  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "ATPValue"
      - cell "ftioiu"
      - cell "ltpugr"
      - cell
      - cell
      - cell
      - cell
      - cell " ":
        - button ""
        - button ""
    - row " ATPValue ftndlm ltdyyf  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "ATPValue"
      - cell "ftndlm"
      - cell "ltdyyf"
      - cell
      - cell
      - cell
      - cell
      - cell " ":
        - button ""
        - button ""
    - row " ATPValue ftpjte ltpzkj  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "ATPValue"
      - cell "ftpjte"
      - cell "ltpzkj"
      - cell
      - cell
      - cell
      - cell
      - cell " ":
        - button ""
        - button ""
    - row " ATPValue ftyseo ltzbbp  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "ATPValue"
      - cell "ftyseo"
      - cell "ltzbbp"
      - cell
      - cell
      - cell
      - cell
      - cell " ":
        - button ""
        - button ""
    - row " ATPValue ftyseo ltzbbp  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "ATPValue"
      - cell "ftyseo"
      - cell "ltzbbp"
      - cell
      - cell
      - cell
      - cell
      - cell " ":
        - button ""
        - button ""
    - row " ATPValue ftyseo ltzbbp  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "ATPValue"
      - cell "ftyseo"
      - cell "ltzbbp"
      - cell
      - cell
      - cell
      - cell
      - cell " ":
        - button ""
        - button ""
    - row " ATPValue ftyseo ltzbbp  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "ATPValue"
      - cell "ftyseo"
      - cell "ltzbbp"
      - cell
      - cell
      - cell
      - cell
      - cell " ":
        - button ""
        - button ""
    - row " ATPValue ftyseo ltzbbp  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "ATPValue"
      - cell "ftyseo"
      - cell "ltzbbp"
      - cell
      - cell
      - cell
      - cell
      - cell " ":
        - button ""
        - button ""
    - row " ATPValue ftyseo ltzbbp  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "ATPValue"
      - cell "ftyseo"
      - cell "ltzbbp"
      - cell
      - cell
      - cell
      - cell
      - cell " ":
        - button ""
        - button ""
    - row " 0374123 Hassan Mohamed  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "0374123"
      - cell "Hassan"
      - cell "Mohamed"
      - cell
      - cell
      - cell
      - cell
      - cell " ":
        - button ""
        - button ""
    - row " 0380123 Hassan Mohamed  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "0380123"
      - cell "Hassan"
      - cell "Mohamed"
      - cell
      - cell
      - cell
      - cell
      - cell " ":
        - button ""
        - button ""
    - row " 0315hh hh hh  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "0315hh"
      - cell "hh"
      - cell "hh"
      - cell
      - cell
      - cell
      - cell
      - cell " ":
        - button ""
        - button ""
    - row " 305749 Humberto Sasha Leuschke  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "305749"
      - cell "Humberto Sasha"
      - cell "Leuschke"
      - cell
      - cell
      - cell
      - cell
      - cell " ":
        - button ""
        - button ""
    - row " 0365 James Butler  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "0365"
      - cell "James"
      - cell "Butler"
      - cell
      - cell
      - cell
      - cell
      - cell " ":
        - button ""
        - button ""
    - row " 0367010 Jobin Mathew Sam  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "0367010"
      - cell "Jobin Mathew"
      - cell "Sam"
      - cell
      - cell
      - cell
      - cell
      - cell " ":
        - button ""
        - button ""
    - row " 0376 John David Smith  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "0376"
      - cell "John David"
      - cell "Smith"
      - cell
      - cell
      - cell
      - cell
      - cell " ":
        - button ""
        - button ""
    - row " 0375 John David Smith  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "0375"
      - cell "John David"
      - cell "Smith"
      - cell
      - cell
      - cell
      - cell
      - cell " ":
        - button ""
        - button ""
    - row " 0381 John David Smith  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "0381"
      - cell "John David"
      - cell "Smith"
      - cell
      - cell
      - cell
      - cell
      - cell " ":
        - button ""
        - button ""
    - row " 0379 John David Smith  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "0379"
      - cell "John David"
      - cell "Smith"
      - cell
      - cell
      - cell
      - cell
      - cell " ":
        - button ""
        - button ""
    - row " 0377 John David Smith  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "0377"
      - cell "John David"
      - cell "Smith"
      - cell
      - cell
      - cell
      - cell
      - cell " ":
        - button ""
        - button ""
    - row " 0303 joker john selvam  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "0303"
      - cell "joker john"
      - cell "selvam"
      - cell
      - cell
      - cell
      - cell
      - cell " ":
        - button ""
        - button ""
    - row " 0361 Joseph Evans  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "0361"
      - cell "Joseph"
      - cell "Evans"
      - cell
      - cell
      - cell
      - cell
      - cell " ":
        - button ""
        - button ""
    - row " 0364 Joy Smith  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "0364"
      - cell "Joy"
      - cell "Smith"
      - cell
      - cell
      - cell
      - cell
      - cell " ":
        - button ""
        - button ""
    - row " 0342 Joy Smith  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "0342"
      - cell "Joy"
      - cell "Smith"
      - cell
      - cell
      - cell
      - cell
      - cell " ":
        - button ""
        - button ""
    - row " 0323 Joy Smith  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "0323"
      - cell "Joy"
      - cell "Smith"
      - cell
      - cell
      - cell
      - cell
      - cell " ":
        - button ""
        - button ""
    - row " 0317 Joy Smith  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "0317"
      - cell "Joy"
      - cell "Smith"
      - cell
      - cell
      - cell
      - cell
      - cell " ":
        - button ""
        - button ""
    - row " 0322 Joy Smith  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "0322"
      - cell "Joy"
      - cell "Smith"
      - cell
      - cell
      - cell
      - cell
      - cell " ":
        - button ""
        - button ""
- navigation "Pagination Navigation":
  - list:
    - listitem:
      - button "1"
    - listitem:
      - button "2"
    - listitem:
      - button "3"
    - listitem:
      - button ""
- paragraph: OrangeHRM OS 5.8
- paragraph:
  - text: © 2005 - 2026
  - link "OrangeHRM, Inc":
    - /url: http://www.orangehrm.com
  - text: . All rights reserved.
```

# Test source

```ts
  37  |     test('TC42 - Add Employee', async ({ page }, testInfo) => {
  38  |         const employeeData = Config.employeeData;
  39  |         await pimPage.openPIM();
  40  |         await ScreenshotUtil.attachScreenshot(page, testInfo, 'Before-Add-Employee');
  41  |         
  42  |         await pimPage.addEmployee(
  43  |             employeeData.firstName,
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
> 137 |         await expect(page.locator('.oxd-alert-content--success')).toBeVisible();
      |                                                                   ^ Error: expect(locator).toBeVisible() failed
  138 |     });
  139 | 
  140 |     // ✅ TC48 - Verify Employee ID Field (FIXED)
  141 |     test('TC48 - Verify Employee ID Field', async ({ page }, testInfo) => {
  142 |         await pimPage.openPIM();
  143 |         await pimPage.clickAdd();  // ✅ Now this method exists
  144 |         await expect(page.locator('input[class*="employeeId"]')).toBeVisible();
  145 |         await ScreenshotUtil.attachElementScreenshot(
  146 |             page,
  147 |             'input[class*="employeeId"]',
  148 |             testInfo,
  149 |             'Employee-ID-Field'
  150 |         );
  151 |     });
  152 | });
```