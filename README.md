# Senior QA Engineer – Real Work Challenge

## Project Overview

A risk-based UI test automation framework for SauceDemo (Swag Labs), developed using Playwright and TypeScript.

Application: https://www.saucedemo.com/

## Technology Stack

- Playwright
- TypeScript
- Node.js
- Page Object Model (POM)
- Git and GitHub
- GitHub Actions
- Playwright HTML Reporter

## Test Coverage

The test design includes 20 test cases covering authentication, product listing, sorting, cart management, checkout validation and order confirmation.

Two critical test cases are automated:

| Test Case | Description | Priority |
|---|---|---|
| TC-001 | Complete end-to-end purchase and pricing validation | P0 |
| TC-002 | Mandatory checkout information validation | P0 |

The remaining 18 test cases are documented for manual testing and future automation.

## Project Structure

- `docs/` — Test design, strategy, rationale and detailed test cases.
- `pages/` — Reusable page objects.
- `test-data/` — Public demo credentials and fictional test data.
- `tests/` — Automated test cases.
- `.github/workflows/` — CI/CD workflow.
- `playwright.config.ts` — Centralized framework configuration.

## Prerequisites

- Node.js 22 or 24
- npm
- Git

## Installation

Run the following commands from the project directory:

`npm ci`

`npx playwright install chromium`

## Test Execution

**TypeScript validation:**

`npm run typecheck`

**Run tests with a visible browser:**

`npm run test:headed`

**Run tests in headless mode:**

`npm test`

**Open the HTML report:**

`npx playwright show-report`

## Automation Best Practices

- Risk-based test prioritization
- Reusable Page Object Model
- Centralized test data and configuration
- Isolated browser contexts
- Reliable test ID locators
- Automatic waiting and meaningful assertions
- Integer-based price calculations
- Structured execution steps
- Screenshots, traces and videos retained on failure
- CI/CD integration using GitHub Actions

## Test Documentation

- [Test Design and Strategy](docs/test-design.md)
- [Detailed Test Cases](docs/test-cases.md)
- [Automated Test Implementation](tests/checkout.spec.ts)

## Limitations and Future Improvements

The application is a public demonstration environment. Future improvements include additional regression automation, cross-browser coverage and expanded negative testing.

The project does not involve real payments or customer information. Pricing assertions validate item consistency and displayed tax arithmetic rather than regulatory tax compliance.

## Preparation

AI-assisted reference materials were used during preparation and rehearsal.