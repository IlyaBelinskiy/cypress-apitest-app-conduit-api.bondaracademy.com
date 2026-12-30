# Cypress Hybrid UI & REST API Test Framework (`conduit-cypress`)

End-to-end UI and REST API test automation framework built with **Cypress** and **JavaScript** targeting the Conduit (`bondaracademy.com`) application. Features network request interception and stubbing (`cy.intercept`), programmatic API authentication, tag-based test filtering (`@cypress/grep`), multi-format reporting (**Mochawesome** + **JUnit XML**), multi-environment configurations, and **Docker** containerization.

---

## Tech Stack
* **Language:** JavaScript
* **Test Framework:** Cypress (`cypress` v15.5)
* **Test Filtering & Data:** `@cypress/grep`, `@faker-js/faker`
* **Reporting:** `cypress-multi-reporters`, `cypress-mochawesome-reporter`, `mocha-junit-reporter`, `junit-merge`
* **Containerization:** Docker (`Dockerfile`, `docker-compose.yml`)
* **Runtime:** Node.js

---

## Key Framework Features
* **Hybrid API & UI Testing:** Uses `cy.request()` for programmatic authentication and test data setup/teardown alongside `cy.intercept()` to stub, modify, and assert on backend API responses.
* **Dynamic Test Data (`@faker-js/faker`):** Generates unique articles, user payloads, and comments at runtime to keep test runs isolated.
* **Tag-Based Execution (`@cypress/grep`):** Supports running filtered subsets of tests (such as smoke or regression suites) by tags or titles.
* **Multi-Environment Configuration:** Separate config files (`cypress.config.js` and `cypress.dev.config.js`) plus CLI environment injection (`cy_run_dev`, `cy_run_QA`).
* **Unified Multi-Reporting (`reporter-config.json`):** Generates rich HTML reports via **Mochawesome** alongside merged **JUnit XML** reports (`junit-merge`) for CI/CD integration, with automated cleanup scripts for Windows and Linux.
* **Containerized Execution (`Dockerfile`, `docker-compose.yml`):** Ready for isolated headless test runs inside Docker containers.

---

## Project Structure
```text
├── cypress/
│   ├── e2e/                  # Hybrid UI & API test specs
│   ├── fixtures/             # Static JSON mock payloads & test data
│   └── support/              # Custom Cypress commands & global hooks
├── cypress.config.js         # Default Cypress runner & environment config
├── cypress.dev.config.js     # Development environment override config
├── reporter-config.json      # Mochawesome & JUnit multi-reporter settings
├── Dockerfile                # Docker image setup for Cypress execution
├── docker-compose.yml        # Containerized test runner orchestration
├── package.json              # Dependencies & OS-specific test/report scripts
└── .gitignore                # Ignored artifacts (reports, screenshots, videos)
```

---

## Getting Started

### 1. Prerequisites
* **Node.js** (v18 or higher) and **npm**
* *(Optional)* **Docker** and **Docker Compose** for containerized runs

### 2. Installation
```bash
git clone https://github.com/IlyaBelinskiy/cypress-apitest-app-conduit-api.bondaracademy.com.git
cd cypress-apitest-app-conduit-api.bondaracademy.com
npm install
```

### 3. Running Tests
```bash
# Open interactive Cypress Runner against the Dev environment
npm run cy_run_dev

# Open interactive Cypress Runner against the QA environment
EMAIL=<your-email> PASSWORD=<your-password> npm run cy_run_QA

# Run full headless suite with report cleanup & JUnit merge (Linux/macOS)
npm run cy_run:all:linux

# Run full headless suite with report cleanup & JUnit merge (Windows)
npm run cy_run:all:windows
```

### 4. Docker Execution
```bash
docker-compose up --build
```
