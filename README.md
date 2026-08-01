# OrangeHRM Automation Testing Framework

An end-to-end automation testing framework developed for the OrangeHRM Live Website using Playwright and JavaScript. This project follows industry-standard automation practices including the Page Object Model (POM), Data-Driven Testing, reusable test components, and automated reporting.

## Project Overview

This project was created as an academic hands-on Software Quality Assurance (SQA) project to automate the testing of the OrangeHRM web application. The framework focuses on maintainability, scalability, and reusable automation scripts.

## Features

- End-to-End Automation Testing
- Manual & Automation Testing Concepts
- Playwright with JavaScript
- Page Object Model (POM)
- Data-Driven Testing Framework
- Functional Testing
- Smoke Testing
- Regression Testing
- UI Testing
- Cross-Browser Support
- Assertions & Validations
- Git & GitHub Version Control
- Docker Support
- Jira Integration (Academic Workflow)
- Allure Report Support

---

## Modules Automated

- Login
- Dashboard
- Admin
- PIM
- Leave
- Logout

---

## Technology Stack

| Technology | Purpose |
|------------|---------|
| Playwright | Automation Testing |
| JavaScript | Programming Language |
| Node.js | Runtime Environment |
| Page Object Model (POM) | Framework Design Pattern |
| Docker | Test Environment |
| Git | Version Control |
| GitHub | Repository Hosting |
| Allure Report | Test Reporting |
| VS Code | IDE |

---

## Project Structure

```
OrangeHRM-Automation/
│
├── pages/
│   ├── LoginPage.js
│   ├── DashboardPage.js
│   ├── AdminPage.js
│   ├── PIMPage.js
│   ├── LeavePage.js
│
├── tests/
│   ├── login.spec.js
│   ├── admin.spec.js
│   ├── pim.spec.js
│   ├── leave.spec.js
│
├── test-data/
│   ├── loginData.json
│
├── utils/
│
├── playwright.config.js
├── package.json
├── Dockerfile
└── README.md
```

---

## Test Scenarios

- Valid Login
- Invalid Login
- Dashboard Verification
- User Management
- Employee Management
- Leave Module Validation
- Logout Verification

---

## Design Pattern

This project follows the **Page Object Model (POM)** to improve code readability, maintainability, and reusability.

---

## Data-Driven Testing

Test data is stored separately from the test scripts, allowing multiple datasets to be executed without changing the automation code.

---

## Reporting

The framework supports **Allure Reports** for detailed execution results, including:

- Passed Tests
- Failed Tests
- Execution Time
- Screenshots (if configured)

---

## Docker

Docker is used to create a consistent environment for running Playwright tests across different systems.

Example:

```bash
docker build -t orangehrm-playwright .
docker run orangehrm-playwright
```

---

## Installation

Clone the repository:

```bash
git clone https://github.com/your-username/OrangeHRM-Automation.git
```

Navigate to the project:

```bash
cd OrangeHRM-Automation
```

Install dependencies:

```bash
npm install
```

Install Playwright browsers:

```bash
npx playwright install
```

Run all tests:

```bash
npx playwright test
```

Run tests in headed mode:

```bash
npx playwright test --headed
```

Generate Allure Report:

```bash
allure generate allure-results --clean
allure open
```

---

## Skills Demonstrated

- Software Quality Assurance
- Manual Testing
- Automation Testing
- Playwright
- JavaScript
- Page Object Model
- Data-Driven Testing
- Functional Testing
- Smoke Testing
- Regression Testing
- Bug Reporting
- Git
- GitHub
- Docker
- SDLC
- STLC

---

## Future Improvements

- API Testing
- CI/CD Integration using GitHub Actions
- Parallel Test Execution
- Jenkins Integration
- Performance Testing
- Email Reporting

---

## Author

**Alisha**

Software Engineering Undergraduate

Aspiring Software Quality Assurance Engineer (Manual + Automation Testing)

GitHub: https://github.com/alishaabdullah248-rgb


LinkedIn: https://linkedin.com/in/www.linkedin.com/in/alishaabdullah