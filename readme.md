# Swag Labs – E2E test automation (Playwright · TypeScript)

[![E2E tests](https://github.com/afpmjf/swaglabs-playwright-ts/actions/workflows/tests.yml/badge.svg)](https://github.com/afpmjf/swaglabs-playwright-ts/actions/workflows/tests.yml)
[![Playwright report](https://img.shields.io/badge/report-Playwright-2EAD33)](https://afpmjf.github.io/swaglabs-playwright-ts/)

Production-style Playwright framework for the [Swag Labs](https://www.saucedemo.com) demo shop:
Page Object Model, typed test data, one-time authentication shared across tests, parallel
cross-browser runs and a CI pipeline that publishes the report on every push.

**Live report:** https://afpmjf.github.io/swaglabs-playwright-ts/

## What it shows

| Area | How it is done |
|---|---|
| Maintainable UI layer | Page Objects with separate locator classes, reusable header component |
| Stable selectors | `data-test` attributes, web-first assertions, no hard waits |
| Fast runs | Login once in a `setup` project, reuse `storageState`; fully parallel workers |
| Cross-browser | Chromium and Firefox projects |
| Data-driven tests | Typed JSON fixtures (`data/*.json` + `tests/types`) and parametrized cases |
| Environments & secrets | `ENV=dev/tst`, credentials stored AES-256 encrypted, key from env / CI secret |
| Debugging | Trace, video and screenshot kept on failure |
| Reporting | Playwright HTML report (published to GitHub Pages) and Allure |
| CI/CD | **GitHub Actions** (push, PR, weekly schedule) and a Jenkins pipeline |

## Covered scenarios (10 tests × 2 browsers)

- Purchase flow: add/remove products, verify totals, checkout, logout
- Sorting: verify price order, buy the cheapest and the most expensive product
- Product catalogue: every product's name, description and price on its details page
- Negative login: locked-out user, wrong password, missing username, direct URL without session
- Checkout validation: first name, last name and postal code are required

## Quick start (2 minutes)

```bash
git clone https://github.com/afpmjf/swaglabs-playwright-ts.git
cd swaglabs-playwright-ts
npm ci
npx playwright install
cp .env.example .env     # demo key for the public Swag Labs accounts
npm test
```

| Command | What it does |
|---|---|
| `npm test` | all tests, all browsers |
| `npm run test:chromium` | Chromium only |
| `npm run test:headed` | watch the browser |
| `npm run report` | open the HTML report |
| `npm run allure` | build and open the Allure report |
| `npm run typecheck` | TypeScript check |
| `npm run encrypt -- "value"` | encrypt a credential with `SECRET_KEY` |

## Project structure

```
tests/                 specs + auth setup project + types for test data
page-objects/          pages, locator classes and shared components
fixtures/base-test.ts  page objects injected as Playwright fixtures, screenshot on failure
data/                  environments (encrypted users) and JSON test data
config/                env loading, AES-256 encryption, logger
scripts/encrypt.ts     helper to encrypt new credentials
.github/workflows/     CI pipeline publishing the report
Jenkinsfile            the same pipeline for Jenkins
```

## Credentials

Usernames and passwords in `data/environments.ts` are AES-256-CBC encrypted and decrypted at
runtime with `SECRET_KEY`. The key in `.env.example` is a demo key for the public Swag Labs
accounts; in a client project it is stored only in CI secrets (`secrets.SECRET_KEY`, a Jenkins
credential) and never committed.

---

Built by **AFP sp. z o.o.** – test automation for web applications and APIs
(Playwright, TypeScript, Python, pytest, Selenium, CI/CD). Need a framework like this for your
product? Get in touch via Upwork.
