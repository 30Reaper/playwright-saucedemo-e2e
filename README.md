# Playwright Saucedemo E2E

## 📌 Overview

This repository contains end-to-end Playwright tests for the Sauce Demo ecommerce site (https://www.saucedemo.com/). It uses Page Object Model and fixture-driven data for maintainable automation.

## Tech Stack

- JavaScript
- Playwright Test
- dotenv
- Page Object Model (POM)
- HTML Reports

## Architecture

This project follows a modular test automation design:

- pages/ contains page object classes that encapsulate selectors and actions.
- 	ests/ contains Playwright tests organized by feature area.
- ixtures/ contains data and reusable message definitions.
- utils/ contains shared helper functions.
- playwright.config.js configures Playwright test behavior and reporting.

## 📂 Project Structure

```text
playwright-js-ecommernce/
├── .github/
├── fixtures/
│   ├── messages.js
│   └── users.js
├── pages/
│   ├── BasePage.js
│   ├── CartPage.js
│   ├── CheckoutPage.js
│   ├── InventoryPage.js
│   └── LoginPage.js
├── tests/
│   ├── cart.spec.js
│   ├── checkout.spec.js
│   ├── inventory.spec.js
│   └── login.spec.js
├── utils/
│   └── helpers.js
├── .env
├── .gitignore
├── playwright.config.js
├── package.json
└── README.md
```

## Test Coverage

The repository covers the following test scenarios:

- Successful login with standard_user
- Invalid login validation
- Locked out user handling
- Adding a product to the cart
- Removing a product from the cart
- Completing checkout flow

## Key Features

- Page Object Model implementation
- Fixture-driven user and message data
- Playwright assertions and HTML reporting
- Screenshot and trace capture for failures
- Environment configuration via .env

## Design Principles

- Write readable, maintainable automation code
- Keep test flows focused on business outcomes
- Use high-level, UX-driven selectors
- Avoid hard-coded waits and XPath selectors
- Separate configuration from source code

## Setup

1. Install dependencies:

`ash
npm install
`

2. Create a .env file with the following values:

`	ext
BASE_URL=https://www.saucedemo.com
USERNAME=standard_user
PASSWORD=secret_sauce
`

## Run tests

`ash
npx playwright test
`
