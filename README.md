# API Automation Assignment

This project automates the user API workflow using **Playwright** with **JavaScript**.

## Objective

Automate the following API scenarios using the ReqRes API:

1. Register a user and validate the HTTP status code.
2. Fetch the registered user details using the returned user ID.
3. Update the user details and validate the response.

## Tech Stack

- Playwright
- JavaScript
- Node.js

## Project Structure

```
├── api/
│   └── UserApi.js              # API methods
├── constants/
│   └── apiConstants.js         # Base URL and common headers
├── tests/
│   └── userFlow.spec.js        # End-to-end API test flow
├── playwright.config.js
├── package.json
└── README.md
```

## API Workflow

### Register User

- Sends a POST request to register a user.
- Validates the response status code.
- Extracts and stores the returned user ID.

### Get User

- Retrieves the user details using the stored user ID.
- Validates:
  - Status code
  - User ID
  - First Name
  - Last Name

### Update User

- Updates the user's details.
- Validates:
  - Status code
  - Updated name
  - Updated job
  - `updatedAt` field

## Prerequisites

- Node.js (v18 or later recommended)
- npm

## Installation

```bash
npm install
```

## Run Tests

Execute all tests:

```bash
npx playwright test
```

Generate and open the HTML report:

```bash
npx playwright show-report
```

## Notes

- Common request headers and the base URL are centralized in `constants/apiConstants.js` to avoid duplication.
- API methods are separated from test logic for better readability and maintainability.
