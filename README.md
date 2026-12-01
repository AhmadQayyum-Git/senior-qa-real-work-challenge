# Senior QA Engineer – Real Work Challenge

Risk-based UI test design for Swag Labs using Playwright and TypeScript. Two live-coded cases: TC-001 (complete purchase) and TC-002 (mandatory checkout information). Additional cases are documented for manual/future automation.

## Setup
Install Node.js 22 or 24, then run in this directory:

```bash
npm install
npx playwright install chromium
npm run typecheck
```

The starter intentionally contains no implemented tests. Implement the two selected cases in `tests/checkout.spec.ts` during your own recording. Review the written design and confirm actual app behavior first. After implementation:

```bash
npm run typecheck
npm run test:headed
npm test
npm run report
```

`npm install` generates `package-lock.json`; include it in the repository. Subsequent clean installs use `npm ci`.

## Design and source
- `docs/test-design.md`: description, strategy, rationale and risk coverage.
- `docs/test-cases.md`: detailed cases and expected outcomes.
- `pages/`: reusable page objects.
- `test-data/`: public demo credentials and fictional data.
- `tests/`: selected test implementations.
- `playwright.config.ts`: browser, test ID locator, reporting and diagnostics.

HTML report: `playwright-report/`. Failed test artifacts: `test-results/`. Open a retained trace with `npx playwright show-trace path/to/trace.zip`.

The project uses a third-party public demo; availability and UI changes may affect execution. No run results are claimed in the starter. Update this README to describe your actual completed implementation and evidence before publishing. Do not publish the separate practice-only folder.
