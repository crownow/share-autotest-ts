# autotest-ts

End-to-end tests with **Playwright** and **TypeScript**: page objects, shared fixtures, HTML report.

## Layout

| Path              | Role                                                  |
| ----------------- | ----------------------------------------------------- |
| `tests/spec/`     | Scenarios (`*.spec.ts`)                               |
| `tests/pages/`    | Page objects                                          |
| `tests/fixtures/` | Static option lists (character wizard, etc.)          |
| `tests/support/`  | Small helpers (screenshots, etc.)                     |
| `globalSetup.ts`  | Clears storage once before the run (needs `BASE_URL`) |

## Setup

```bash
cp .env.example .env
```

Set `BASE_URL` and account variables in `.env`. Do not commit `.env`.

```bash
npm ci
npx playwright install
npm test
```

## Scripts

| Command             | Purpose            |
| ------------------- | ------------------ |
| `npm test`          | Full suite         |
| `npm run test:ui`   | Playwright UI mode |
| `npm run typecheck` | `tsc --noEmit`     |
| `npm run format`    | Prettier           |

## CI

GitHub Actions (`.github/workflows/playwright.yml`) expects secrets:  
`BASE_URL`, `AUTOTEST_USERNAME`, `AUTOTEST_PASSWORD`, `EXIST_USERNAME`, `EXIST_PASSWORD`.
