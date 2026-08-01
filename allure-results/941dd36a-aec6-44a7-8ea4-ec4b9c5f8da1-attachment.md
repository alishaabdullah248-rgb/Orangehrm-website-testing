# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: pim\pim.spec.js >> PIM Module Tests >> TC45 - Search Employee by Name
- Location: tests\pim\pim.spec.js:75:5

# Error details

```
TimeoutError: locator.waitFor: Timeout 10000ms exceeded.
Call log:
  - waiting for locator('.orangehrm-edit-employee-content') to be visible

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
                  - textbox "First Name" [ref=e171]: sadia
                  - textbox "Middle Name" [ref=e174]: waseem
                  - textbox "Last Name" [ref=e177]: ali
              - generic [ref=e180]:
                - generic [ref=e182]: Employee Id
                - textbox [ref=e184]: "0370"
                - generic [ref=e185]: Employee Id already exists
            - separator [ref=e186]
            - generic [ref=e187]:
              - paragraph [ref=e188]: Create Login Details
              - checkbox [ref=e191]
        - separator [ref=e193]
        - generic [ref=e194]:
          - paragraph [ref=e195]: "* Required"
          - button "Cancel" [ref=e196] [cursor=pointer]
          - button "Save" [active] [ref=e197] [cursor=pointer]
    - generic [ref=e198]:
      - paragraph [ref=e199]: OrangeHRM OS 5.8
      - paragraph [ref=e200]:
        - text: © 2005 - 2026
        - link "OrangeHRM, Inc" [ref=e201] [cursor=pointer]:
          - /url: http://www.orangehrm.com
        - text: . All rights reserved.
```

# Test source

```ts
  1   | const BasePage = require('./BasePage');
  2   | 
  3   | class PIMPage extends BasePage {
  4   |     constructor(page) {
  5   |         super(page);
  6   | 
  7   |         // Navigation
  8   |         this.pimMenu = 'text=PIM';
  9   |         this.pimBreadcrumb = '.oxd-topbar-header-breadcrumb-module';
  10  |         
  11  |         // Add Employee
  12  |         this.addEmployeeBtn = 'button:has-text("Add")';
  13  |         this.firstName = 'input[name="firstName"]';
  14  |         this.middleName = 'input[name="middleName"]';
  15  |         this.lastName = 'input[name="lastName"]';
  16  |         this.employeeId = 'input[class*="employeeId"]';
  17  |         this.saveBtn = 'button:has-text("Save")';
  18  |         
  19  |         // Personal Details
  20  |         this.personalDetailsTitle = '.oxd-text--h6.orangehrm-main-title';
  21  |         this.personalDetailsForm = '.orangehrm-edit-employee-content';
  22  |         
  23  |         // Search
  24  |         this.searchInput = 'input[placeholder="Type for hints..."]';
  25  |         this.searchButton = 'button[type="submit"]';
  26  |         this.resetButton = 'button:has-text("Reset")';
  27  |         this.employeeListTable = '.oxd-table';
  28  |         this.tableRows = '.oxd-table-row';
  29  |         
  30  |         // Edit/Delete
  31  |         this.editButton = '.oxd-icon-button:has(.bi-pencil)';
  32  |         this.deleteButton = '.oxd-icon-button:has(.bi-trash)';
  33  |         this.confirmDeleteButton = '.oxd-button--label-danger';
  34  |         
  35  |         // Employee details
  36  |         this.employeeName = '.oxd-userdropdown-name';
  37  |         this.employeeProfileImage = '.employee-image';
  38  |         this.employeeListUrl = '/web/index.php/pim/viewEmployeeList';
  39  |     }
  40  | 
  41  |     async openPIM() {
  42  |         await this.click(this.pimMenu);
  43  |         await this.page.waitForLoadState('networkidle');
  44  |         await this.wait(this.pimBreadcrumb);
  45  |     }
  46  | 
  47  |     async clickAdd() {
  48  |         await this.click(this.addEmployeeBtn);
  49  |         await this.page.waitForLoadState('networkidle');
  50  |     }
  51  | 
  52  |     async addEmployee(firstName, middleName, lastName, employeeId = '') {
  53  |         await this.click(this.addEmployeeBtn);
  54  |         await this.page.waitForLoadState('networkidle');
  55  |         
  56  |         await this.fill(this.firstName, firstName);
  57  |         if (middleName) {
  58  |             await this.fill(this.middleName, middleName);
  59  |         }
  60  |         await this.fill(this.lastName, lastName);
  61  |         
  62  |         if (employeeId) {
  63  |             await this.fill(this.employeeId, employeeId);
  64  |         }
  65  |         
  66  |         await this.click(this.saveBtn);
  67  |         await this.page.waitForLoadState('networkidle');
  68  |         
  69  |      
> 70  |         await this.page.locator('.orangehrm-edit-employee-content').waitFor({
      |                                                                     ^ TimeoutError: locator.waitFor: Timeout 10000ms exceeded.
  71  |             state: 'visible',
  72  |             timeout: 10000
  73  |         });
  74  |     }
  75  | 
  76  |     async searchEmployee(name) {
  77  |         await this.fill(this.searchInput, name);
  78  |         await this.page.waitForTimeout(1000);
  79  |         await this.page.locator('.oxd-autocomplete-option').first().click();
  80  |         await this.click(this.searchButton);
  81  |         await this.page.waitForLoadState('networkidle');
  82  |     }
  83  | 
  84  |     async searchEmployeeById(employeeId) {
  85  |         await this.fill(this.employeeId, employeeId);
  86  |         await this.click(this.searchButton);
  87  |         await this.page.waitForLoadState('networkidle');
  88  |     }
  89  | 
  90  |     async isEmployeeListVisible() {
  91  |         try {
  92  |             await this.page.locator(this.employeeListTable).waitFor({
  93  |                 state: 'visible',
  94  |                 timeout: 5000
  95  |             });
  96  |             return true;
  97  |         } catch (error) {
  98  |             return false;
  99  |         }
  100 |     }
  101 | 
  102 |     async getEmployeeCount() {
  103 |         try {
  104 |             const rows = await this.page.locator(this.tableRows).all();
  105 |             return Math.max(0, rows.length - 1);
  106 |         } catch (error) {
  107 |             return 0;
  108 |         }
  109 |     }
  110 | 
  111 |     async editFirstEmployee(updates) {
  112 |         try {
  113 |             const rows = await this.page.locator(this.tableRows).all();
  114 |             if (rows.length > 1) {
  115 |                 const firstRow = rows[1];
  116 |                 const editBtn = firstRow.locator(this.editButton);
  117 |                 await editBtn.click();
  118 |                 await this.page.waitForLoadState('networkidle');
  119 |                 
  120 |                 if (updates.firstName) {
  121 |                     await this.clear(this.firstName);
  122 |                     await this.fill(this.firstName, updates.firstName);
  123 |                 }
  124 |                 
  125 |                 if (updates.middleName) {
  126 |                     await this.clear(this.middleName);
  127 |                     await this.fill(this.middleName, updates.middleName);
  128 |                 }
  129 |                 
  130 |                 if (updates.lastName) {
  131 |                     await this.clear(this.lastName);
  132 |                     await this.fill(this.lastName, updates.lastName);
  133 |                 }
  134 |                 
  135 |                 await this.click(this.saveBtn);
  136 |                 await this.page.waitForLoadState('networkidle');
  137 |                 return true;
  138 |             }
  139 |             return false;
  140 |         } catch (error) {
  141 |             return false;
  142 |         }
  143 |     }
  144 | 
  145 |     async deleteFirstEmployee() {
  146 |         try {
  147 |             const rows = await this.page.locator(this.tableRows).all();
  148 |             if (rows.length > 1) {
  149 |                 const firstRow = rows[1];
  150 |                 const deleteBtn = firstRow.locator(this.deleteButton);
  151 |                 await deleteBtn.click();
  152 |                 await this.page.waitForTimeout(500);
  153 |                 await this.click(this.confirmDeleteButton);
  154 |                 await this.page.waitForLoadState('networkidle');
  155 |                 return true;
  156 |             }
  157 |             return false;
  158 |         } catch (error) {
  159 |             return false;
  160 |         }
  161 |     }
  162 | 
  163 |     async isAddButtonVisible() {
  164 |         try {
  165 |             await this.page.locator(this.addEmployeeBtn).waitFor({
  166 |                 state: 'visible',
  167 |                 timeout: 5000
  168 |             });
  169 |             return true;
  170 |         } catch (error) {
```