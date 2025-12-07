# PlayWrightProjects / buggyJustTestIt

This project contains end-to-end test automation written using Playwright for the BuggyCars web application. It demonstrates UI test automation with modern tooling, including cross-browser execution, headless runs, and simple reporting.

## Prerequisites

- Node.js (LTS version or later) installed on your machine  
- Git installed to clone the repository  
- A modern browser (Chromium/Chrome, Firefox, or WebKit/Safari) for running Playwright tests  

## Project Setup

Clone the repository:

```
git clone https://github.com/Arivazhagi/PlayWrightProjects.git
```

Navigate to the project directory:

```
cd PlayWrightProjects/buggyJustTestIt
```

Install project dependencies:

```
npm install
```

Install Playwright browsers (if not already installed):

```
npx playwright install
```

## Running Tests

Run all tests in headless mode:

```
npx playwright test
```

Run tests in headed (visible browser) mode:

```
npx playwright test --headed
```

Run tests for a specific file (example):

```
npx playwright test tests/example.spec.js
```

## Reporting and Debugging

Generate and open the last HTML test report:

```
npx playwright show-report
```

Run tests with trace collection enabled:

```
npx playwright test --trace on
```

Open a recorded trace file (after a failed run with traces enabled):

```
npx playwright show-trace trace.zip
```

