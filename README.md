# Playwright JS Ecommerce

This repository contains Playwright tests for Saucedemo (https://www.saucedemo.com/).

## Setup

1. Install dependencies:

`ash
npm install
`

2. Configure environment variables in .env:

`	ext
BASE_URL=https://www.saucedemo.com
USERNAME=standard_user
PASSWORD=secret_sauce
`

## Run tests

`ash
npx playwright test
`

## Project structure

- pages/ - Page object model classes
- 	ests/ - Playwright test files
- ixtures/ - Test data and messages
- playwright.config.js - Playwright configuration
- utils/ - Test helpers

## Notes

- .env should not be committed.
- 
ode_modules/, 	est-results/, and playwright-report/ are ignored.
