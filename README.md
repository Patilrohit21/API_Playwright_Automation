# Playwright API Automation Testing

## Project Overview

This project focuses on API Automation Testing using **Playwright with JavaScript**. It contains automated test scripts for different REST API operations using the Automation Exercise API.

The main objective of this project is to understand and practice API testing concepts such as GET, POST, PUT, DELETE requests, response validation, status codes, and JSON response handling.

## Technologies Used

- JavaScript
- Playwright
- Node.js
- REST API
- Visual Studio Code
- Git & GitHub

## Project Structure

```text
API_playwright/
│
├── tests/
│   └── Automation_Exercise/
│       ├── GetAllProducts.spec.js
│       ├── PostAllProducts.spec.js
│       ├── GetAllBrands.spec.js
│       ├── PutAllBrands.spec.js
│       ├── SearchProduct.spec.js
│       ├── SearchProductWithoutParameter.spec.js
│       ├── VerifyLoginValid.spec.js
│       ├── VerifyLoginWithoutEmail.spec.js
│       ├── DeleteVerifyLogin.spec.js
│       ├── VerifyLoginInvalid.spec.js
│       ├── CreateAccount.spec.js
│       ├── DeleteAccount.spec.js
│       ├── UpdateAccount.spec.js
│       └── GetUserDetailByEmail.spec.js
│
├── playwright.config.js
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

## API Test Scenarios

This project covers the following 14 API test scenarios:

| No. | API Test Scenario | Method |
|---|---|---|
| 1 | Get All Products List | GET |
| 2 | Post To All Products List | POST |
| 3 | Get All Brands List | GET |
| 4 | Put To All Brands List | PUT |
| 5 | Search Product | POST |
| 6 | Search Product Without Parameter | POST |
| 7 | Verify Login With Valid Details | POST |
| 8 | Verify Login Without Email Parameter | POST |
| 9 | Delete To Verify Login | DELETE |
| 10 | Verify Login With Invalid Details | POST |
| 11 | Create Account | POST |
| 12 | Delete Account | DELETE |
| 13 | Update Account | PUT |
| 14 | Get User Detail By Email | GET |

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/API_Playwright_Automation.git
```

### 2. Navigate to Project Folder

```bash
cd API_Playwright_Automation
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Run All API Test Cases

```bash
npx playwright test tests/Automation_Exercise/ --workers=1
```

### 5. Run Tests in Chromium

```bash
npx playwright test tests/Automation_Exercise/ --project=chromium --workers=1
```

### 6. Run a Specific Test File

```bash
npx playwright test tests/Automation_Exercise/GetAllProducts.spec.js --project=chromium
```

### 7. Generate and View HTML Report

```bash
npx playwright show-report
```

## Key Learning Outcomes

- Understanding REST API concepts.
- Performing GET, POST, PUT, and DELETE requests.
- Automating API test cases using Playwright.
- Validating API response status codes.
- Verifying JSON response data.
- Handling positive and negative test scenarios.
- Using JavaScript for API automation.
- Generating Playwright HTML test reports.

## API Reference

Website: https://automationexercise.com/api_list

## Author

**Rohit Patil**

- GitHub: https://github.com/Patilrohit21
- LinkedIn: https://www.linkedin.com/in/rohit-patil-5a4080254/

## Conclusion

This project demonstrates my practical learning and hands-on experience with API Automation Testing using Playwright and JavaScript. It helped me improve my understanding of API requests, response validation, and automation testing concepts.

