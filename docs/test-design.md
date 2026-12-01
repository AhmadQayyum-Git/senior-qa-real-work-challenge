# Senior QA Engineer – Real Work Challenge | Test design

**Target:** Swag Labs (https://www.saucedemo.com/)  
**Design status:** Proposed baseline; manually verify against the deployed app before recording.  
**Automation scope:** TC-001 and TC-002 only; remaining cases are designed for manual execution/future automation. No execution results are claimed.

## 1. Test case description and business objectives
The application models a customer's online shopping journey. A customer must be able to sign in, browse and sort products, view details, manage cart contents, provide checkout information, review prices, complete an order and sign out. The test design protects access control, product selection, cart integrity, mandatory data validation and transaction correctness. The expected behaviors are derived from the public demo and its typical workflow, not from a formal product specification.

## 2. Test strategy
- **Scope:** Desktop UI, standard user, invalid and locked-out login, protected inventory, catalog/sort/details, cart operations and state, checkout, confirmation, logout. Use Chrome/Chromium for the recorded run. Expand to Firefox and WebKit after baseline stabilization.
- **Out of scope:** Real payment processing, inventory services, load testing, security penetration testing and production tax compliance; the demo does not provide these contracts. No real personal data or payments.
- **Risk-based priorities:** P0 = access, cart or order blocking/incorrect monetary result; P1 = browsing, sorting, secondary navigation or usability risks. Execute P0 first, then P1.
- **Techniques:** End-to-end journey (TC-001); negative validation (TC-002, 004–007, 016–017); equivalence partitioning of valid/invalid/blank credentials and required fields; state transitions (cart, checkout cancellation, logout); boundary/edge states (zero/one/multiple products, repeated navigation); sorting comparisons using the displayed list. Test tax arithmetic, not the legally correct tax rate because no authoritative tax contract is supplied.
- **Tool choice:** Playwright with TypeScript. Auto-waiting and retryable assertions reduce arbitrary sleeps; isolated browser contexts prevent state leakage. Use data-test locators via testIdAttribute and named product rows. POM centralizes selectors and actions, keeping business assertions in tests. Use explicit named test steps and data objects. Use integer cents for currency checks. Do not swallow exceptions or add retries to hide failures.
- **Execution:** Manually confirm test expectations and selectors; record any discrepancy and investigate before freezing the written baseline. Start each case with a fresh browser context, using public demo credentials and fictional data. Install dependencies and browser, execute headed to show UI, then headless for repeatability. Run type checking, review HTML report, and use retained trace/screenshot/video for genuine failures. Reset by closing the isolated context; no dependence on test order. CI uses one worker and zero retries to limit load on the public demo. Future regression may add cross-browser and parallel execution after stability is confirmed.
- **Entry criteria:** Site reachable, Node and browser installed, documented steps and expected results reviewed, demo data available.
- **Exit criteria:** Both selected tests actually pass with every assertion, no unexplained deviations from design, all source and Markdown test design available, and both submission links independently accessible. Remaining manual cases are documented, not claimed passed. If failures occur, retain evidence and fix only test defects; report application defects instead of weakening assertions.
- **Defect reporting:** Record case ID, environment/browser, steps, expected/actual result, reproducibility, severity and evidence. Distinguish application defect, test defect and environment failure. Blocked environment is not a pass.

## 3. Rationale and coverage
| Risk / feature | Cases | Priority rationale |
|---|---|---|
| Access and session | TC-003–007, TC-020 | Users must authenticate; protected routes and logout protect session boundaries. |
| Catalog and navigation | TC-008–011 | Accurate browsing and ordering help customers select products. |
| Cart | TC-001, TC-002, TC-012–015 | Correct item count, identity, quantity and state prevent wrong orders. |
| Checkout and order | TC-001, TC-002, TC-016–019 | Required information, correct arithmetic, cancellation and confirmation are business critical. |

TC-001 was selected because it covers a high-risk revenue journey across multiple pages, including independent price capture, cart integrity, arithmetic and order confirmation. TC-002 demonstrates a negative business rule: a customer cannot progress with blank required information, while the cart is preserved. Together they balance positive and negative coverage and fit the requested one-to-two live-coded cases. Remaining cases broaden critical feature coverage without overengineering the live demo.

## 4. Traceability and assumptions
Detailed procedures are in `test-cases.md`. Test names must retain IDs TC-001 and TC-002 and match their documented steps. Any required correction following manual exploration must be recorded before live coding, or explained during the video if unavoidable. Public demo availability and deployed UI may change; expected behavior must be verified locally. No passing score, fixed recording length, or required browser matrix was specified by the challenge.

## 5. References
- Target: https://www.saucedemo.com/
- Public sample app: https://github.com/saucelabs/sample-app-web
- Playwright: https://playwright.dev/docs/best-practices
- Locator documentation: https://playwright.dev/docs/locators
