# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: pim\pim.spec.js >> PIM Module Tests >> TC47 - Delete Employee
- Location: tests\pim\pim.spec.js:115:5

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
      - paragraph: G Champlin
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
- text: (176) Records Found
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
    - row " 43567781 Ahmed Zyair DuBuque-Reinger  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "43567781"
      - cell "Ahmed Zyair"
      - cell "DuBuque-Reinger"
      - cell
      - cell
      - cell
      - cell
      - cell " ":
        - button ""
        - button ""
    - row " 01257510 Alvah Walter Effertz  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "01257510"
      - cell "Alvah Walter"
      - cell "Effertz"
      - cell
      - cell
      - cell
      - cell
      - cell " ":
        - button ""
        - button ""
    - row " 09742321 Alyce Blaise Wehner  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "09742321"
      - cell "Alyce Blaise"
      - cell "Wehner"
      - cell
      - cell
      - cell
      - cell
      - cell " ":
        - button ""
        - button ""
    - row " 238 aniket Ashok patil  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "238"
      - cell "aniket Ashok"
      - cell "patil"
      - cell
      - cell
      - cell
      - cell
      - cell " ":
        - button ""
        - button ""
    - row " 0001 Annette Runolfsdottir  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "0001"
      - cell "Annette"
      - cell "Runolfsdottir"
      - cell
      - cell
      - cell
      - cell
      - cell " ":
        - button ""
        - button ""
    - row " 06077628 Ariane Jack Cole  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "06077628"
      - cell "Ariane Jack"
      - cell "Cole"
      - cell
      - cell
      - cell
      - cell
      - cell " ":
        - button ""
        - button ""
    - row " EW7M6W Auto Playwright EmpW7M6W  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "EW7M6W"
      - cell "Auto Playwright"
      - cell "EmpW7M6W"
      - cell
      - cell
      - cell
      - cell
      - cell " ":
        - button ""
        - button ""
    - row " E26EUA Auto Playwright Emp26EUA  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "E26EUA"
      - cell "Auto Playwright"
      - cell "Emp26EUA"
      - cell
      - cell
      - cell
      - cell
      - cell " ":
        - button ""
        - button ""
    - row " EV0OGC Auto Playwright EmpV0OGC  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "EV0OGC"
      - cell "Auto Playwright"
      - cell "EmpV0OGC"
      - cell
      - cell
      - cell
      - cell
      - cell " ":
        - button ""
        - button ""
    - row " EH1I20 Auto Playwright EmpH1I20  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "EH1I20"
      - cell "Auto Playwright"
      - cell "EmpH1I20"
      - cell
      - cell
      - cell
      - cell
      - cell " ":
        - button ""
        - button ""
    - row " EF000X Auto Playwright EmpF000X  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "EF000X"
      - cell "Auto Playwright"
      - cell "EmpF000X"
      - cell
      - cell
      - cell
      - cell
      - cell " ":
        - button ""
        - button ""
    - row " EK8T3V Auto Playwright EmpK8T3V  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "EK8T3V"
      - cell "Auto Playwright"
      - cell "EmpK8T3V"
      - cell
      - cell
      - cell
      - cell
      - cell " ":
        - button ""
        - button ""
    - row " E4558D Auto Playwright Emp4558D  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "E4558D"
      - cell "Auto Playwright"
      - cell "Emp4558D"
      - cell
      - cell
      - cell
      - cell
      - cell " ":
        - button ""
        - button ""
    - row " ESD7DB Auto Playwright EmpSD7DB  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "ESD7DB"
      - cell "Auto Playwright"
      - cell "EmpSD7DB"
      - cell
      - cell
      - cell
      - cell
      - cell " ":
        - button ""
        - button ""
    - row " E1HCUH Auto Playwright Emp1HCUH  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "E1HCUH"
      - cell "Auto Playwright"
      - cell "Emp1HCUH"
      - cell
      - cell
      - cell
      - cell
      - cell " ":
        - button ""
        - button ""
    - row " EXIQZW Auto Playwright EmpXIQZW  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "EXIQZW"
      - cell "Auto Playwright"
      - cell "EmpXIQZW"
      - cell
      - cell
      - cell
      - cell
      - cell " ":
        - button ""
        - button ""
    - row " ERND5U Auto Playwright EmpRND5U  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "ERND5U"
      - cell "Auto Playwright"
      - cell "EmpRND5U"
      - cell
      - cell
      - cell
      - cell
      - cell " ":
        - button ""
        - button ""
    - row " EX30UM Auto Playwright EmpX30UM  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "EX30UM"
      - cell "Auto Playwright"
      - cell "EmpX30UM"
      - cell
      - cell
      - cell
      - cell
      - cell " ":
        - button ""
        - button ""
    - row " E09P8G Auto Playwright Emp09P8G  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "E09P8G"
      - cell "Auto Playwright"
      - cell "Emp09P8G"
      - cell
      - cell
      - cell
      - cell
      - cell " ":
        - button ""
        - button ""
    - row " 623897 Auto623897 QA Tester623897  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "623897"
      - cell "Auto623897 QA"
      - cell "Tester623897"
      - cell
      - cell
      - cell
      - cell
      - cell " ":
        - button ""
        - button ""
    - row " 734394 Auto734394 QA Tester734394  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "734394"
      - cell "Auto734394 QA"
      - cell "Tester734394"
      - cell
      - cell
      - cell
      - cell
      - cell " ":
        - button ""
        - button ""
    - row " 755294 Auto755294 QA Tester755294  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "755294"
      - cell "Auto755294 QA"
      - cell "Tester755294"
      - cell
      - cell
      - cell
      - cell
      - cell " ":
        - button ""
        - button ""
    - row " 915717 Auto915717 QA Tester915717  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "915717"
      - cell "Auto915717 QA"
      - cell "Tester915717"
      - cell
      - cell
      - cell
      - cell
      - cell " ":
        - button ""
        - button ""
    - row " 11648679 Autumn Matthew Daniel  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "11648679"
      - cell "Autumn Matthew"
      - cell "Daniel"
      - cell
      - cell
      - cell
      - cell
      - cell " ":
        - button ""
        - button ""
    - row " 04231069 Baba Dook  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "04231069"
      - cell "Baba"
      - cell "Dook"
      - cell
      - cell
      - cell
      - cell
      - cell " ":
        - button ""
        - button ""
    - row " 57902389 Beatrice Hugh Considine  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "57902389"
      - cell "Beatrice Hugh"
      - cell "Considine"
      - cell
      - cell
      - cell
      - cell
      - cell " ":
        - button ""
        - button ""
    - row " 98783596 Belle August Trantow  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "98783596"
      - cell "Belle August"
      - cell "Trantow"
      - cell
      - cell
      - cell
      - cell
      - cell " ":
        - button ""
        - button ""
    - row " 49412962 Blanche Elodie Kautzer  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "49412962"
      - cell "Blanche Elodie"
      - cell "Kautzer"
      - cell
      - cell
      - cell
      - cell
      - cell " ":
        - button ""
        - button ""
    - row " 11261228 Diane Clementine Nicolas  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "11261228"
      - cell "Diane Clementine"
      - cell "Nicolas"
      - cell
      - cell
      - cell
      - cell
      - cell " ":
        - button ""
        - button ""
    - row " 09216365 Duane Ivy Leuschke  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "09216365"
      - cell "Duane Ivy"
      - cell "Leuschke"
      - cell
      - cell
      - cell
      - cell
      - cell " ":
        - button ""
        - button ""
    - row " 86864183 Dylan Daniel Lehner  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "86864183"
      - cell "Dylan Daniel"
      - cell "Lehner"
      - cell
      - cell
      - cell
      - cell
      - cell " ":
        - button ""
        - button ""
    - row " 61733978 Eden Lennon Mitchell  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "61733978"
      - cell "Eden Lennon"
      - cell "Mitchell"
      - cell
      - cell
      - cell
      - cell
      - cell " ":
        - button ""
        - button ""
    - row " 03342960 Ellen Arden Huels  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "03342960"
      - cell "Ellen Arden"
      - cell "Huels"
      - cell
      - cell
      - cell
      - cell
      - cell " ":
        - button ""
        - button ""
    - row " 62686483 Erica Truett Walter  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "62686483"
      - cell "Erica Truett"
      - cell "Walter"
      - cell
      - cell
      - cell
      - cell
      - cell " ":
        - button ""
        - button ""
    - row " 61706484 Felicita River Terry  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "61706484"
      - cell "Felicita River"
      - cell "Terry"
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
    - row " 097809 G shiva Champlin HR Manager Full-Time Permanent Human Resources ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "097809"
      - cell "G shiva"
      - cell "Champlin"
      - cell "HR Manager"
      - cell "Full-Time Permanent"
      - cell "Human Resources"
      - cell
      - cell "":
        - button ""
    - row " 87010541 Gina Gwen Schumm  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "87010541"
      - cell "Gina Gwen"
      - cell "Schumm"
      - cell
      - cell
      - cell
      - cell
      - cell " ":
        - button ""
        - button ""
    - row " 02529237 Grant Ray Bergnaum  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "02529237"
      - cell "Grant Ray"
      - cell "Bergnaum"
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
    - row " 84230597 Ian Brooklyn O'Hara  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "84230597"
      - cell "Ian Brooklyn"
      - cell "O'Hara"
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
    - row " 92258236 Janie Hudson Huels  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "92258236"
      - cell "Janie Hudson"
      - cell "Huels"
      - cell
      - cell
      - cell
      - cell
      - cell " ":
        - button ""
        - button ""
    - row " 33629589 Jayde Oliver Cormier  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "33629589"
      - cell "Jayde Oliver"
      - cell "Cormier"
      - cell
      - cell
      - cell
      - cell
      - cell " ":
        - button ""
        - button ""
    - row " 98868248 Jean Nico Yost  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "98868248"
      - cell "Jean Nico"
      - cell "Yost"
      - cell
      - cell
      - cell
      - cell
      - cell " ":
        - button ""
        - button ""
    - row " 15355640 Jeanie Jack McCullough  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "15355640"
      - cell "Jeanie Jack"
      - cell "McCullough"
      - cell
      - cell
      - cell
      - cell
      - cell " ":
        - button ""
        - button ""
    - row " 13270702 Jimmy Cameron Ernser  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "13270702"
      - cell "Jimmy Cameron"
      - cell "Ernser"
      - cell
      - cell
      - cell
      - cell
      - cell " ":
        - button ""
        - button ""
    - row " 0450 jjjj m  ":
      - cell "":
        - checkbox ""
        - text: 
      - cell "0450"
      - cell "jjjj"
      - cell "m"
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
      - button "4"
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
  30  |         await pimPage.openPIM();
  31  |         await expect(page.locator('.oxd-topbar-header-breadcrumb-module')).toHaveText('PIM');
  32  |         await ScreenshotUtil.attachScreenshot(page, testInfo, 'PIM-Page-Opened');
  33  |     });
  34  | 
  35  |     test('TC42 - Add Employee', async ({ page }, testInfo) => {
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
> 130 |         await expect(page.locator('.oxd-alert-content--success')).toBeVisible();
      |                                                                   ^ Error: expect(locator).toBeVisible() failed
  131 |     });
  132 | 
  133 |     test('TC48 - Verify Employee ID Field', async ({ page }, testInfo) => {
  134 |         await pimPage.openPIM();
  135 |         await pimPage.clickAdd();  
  136 |         await expect(page.locator('input[class*="employeeId"]')).toBeVisible();
  137 |         await ScreenshotUtil.attachElementScreenshot(
  138 |             page,
  139 |             'input[class*="employeeId"]',
  140 |             testInfo,
  141 |             'Employee-ID-Field'
  142 |         );
  143 |     });
  144 | });
```