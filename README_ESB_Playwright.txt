Playwright Automation Test – ESB Technical Test - Febrina Andayani

This repository contains automation test scripts for ESB technical
assessment using Playwright with TypeScript.

Tech Stack - Playwright - TypeScript - Node.js

Project Structure playwright-esb-test/ - pages/ - LoginPage.ts -
ProductPage.ts - tests/ - checkout.spec.ts - sorting.spec.ts -
negative/ - login-negative.spec.ts - playwright.config.ts -
package.json - README.txt

**Test Scenarios**

1. Positive Scenarios 

Checkout Flow - User can login successfully - User
can add product to cart - User can complete checkout process

Sorting Product - User can sort products by price (high to low)

Login is treated as a precondition for checkout and sorting scenarios.

2. Negative Scenario Login Validation - Verify correct error message
appears when user logs in with invalid credentials

Negative login test is separated to avoid interfering with main user
flows.

**How to Run Tests**

- Install dependencies npm install

- Run all tests : npx playwright test

- Run only checkout & sorting tests 

npx playwright test tests/checkout.spec.ts tests/sorting.spec.ts

- Run negative login test only : npx playwright test tests/negative

Notes - Automation follows Page Object Model (POM) design pattern -
Login is reused as a common step for main user flows - Project structure
is kept simple and scalable for future enhancements
