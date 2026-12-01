# Test cases | Swag Labs

**Common environment:** Desktop Chromium, https://www.saucedemo.com/. Start each case in a fresh browser context with no existing cart or session. For signed-in preconditions use `standard_user` / `secret_sauce`. Fictional valid checkout data: Alex / Tester / 12345. Product A: Sauce Labs Backpack; product B: Sauce Labs Bike Light. P0 = critical; P1 = high. All execution statuses are **Not run** until actually executed. Cases 001 and 002 are selected for live automation; 003–020 are manual/future automation designs.

## TC-001 — Complete end-to-end purchase
**Type:** Positive end-to-end | **Priority:** P0 | **Precondition:** Fresh browser context | **Data:** standard user, products A and B, valid fictional checkout details. | **Objective:** Verify the purchase journey, item integrity and monetary arithmetic.

| Step | Action | Expected result |
|---|---|---|
| 1 | Open site and sign in with valid credentials. | Inventory URL ends in `/inventory.html`; Products title appears. |
| 2 | Capture both product prices from inventory; add A and B. | Each price is readable; cart badge shows 2. |
| 3 | Open cart and review both items. | Your Cart title; exactly two rows, correct names, quantity 1 each, prices match inventory. |
| 4 | Click Checkout, enter valid details, click Continue. | Checkout: Your Information title on entry; then Checkout: Overview title and `/checkout-step-two.html`. |
| 5 | Review order overview and amounts. | Exactly two correct items with quantity 1 and unchanged prices; subtotal equals sum of inventory prices; total equals subtotal plus displayed tax. |
| 6 | Click Finish. | `/checkout-complete.html`, exact message “Thank you for your order!”, cart badge absent. |

**Postcondition:** Demo order completed; browser context closes. This does not create a real transaction.

## TC-002 — Empty mandatory checkout information is rejected
**Type:** Negative / empty-input edge | **Priority:** P0 | **Precondition:** Fresh browser context | **Data:** standard user, product A, all checkout inputs empty. | **Objective:** Prevent progression without required information.

| Step | Action | Expected result |
|---|---|---|
| 1 | Sign in using valid credentials. | Products title appears. |
| 2 | Add A, open cart, click Checkout. | Badge shows 1; Your Cart title and product A appear; Your Information title appears after Checkout. |
| 3 | Leave first name, last name and postal code empty; click Continue. | Validation is triggered; verify in step 4. |
| 4 | Inspect error, URL, title, Finish control and cart badge. | Exact error “Error: First Name is required”; URL remains `/checkout-step-one.html`; Your Information title remains; Finish control absent; badge remains 1. |

**Postcondition:** No order submitted; isolated context closes.

## Additional designed cases

| ID | Scenario / type / priority | Preconditions and data | Steps | Expected result |
|---|---|---|---|---|
| TC-003 | Valid login / positive / P0 | Logged out; standard user | Open login; enter valid credentials; click Login. | Products title and inventory page appear. |
| TC-004 | Invalid password / negative / P0 | Logged out; standard_user / wrong_password | Enter credentials; click Login. | Credential mismatch error; login remains visible; inventory not opened. |
| TC-005 | Locked account / negative / P0 | Logged out; locked_out_user / secret_sauce | Enter credentials; click Login. | Locked-out error; login remains visible. |
| TC-006 | Empty login / edge / P1 | Logged out; blank inputs | Click Login with both inputs empty; then enter username only and click Login again. | Username-required error first; password-required error second; neither opens inventory. |
| TC-007 | Unauthorized inventory / negative / P0 | Fresh logged-out context | Navigate directly to `/inventory.html`. | Access denied; login shown; product listing unavailable. |
| TC-008 | Product listing / positive / P1 | Signed in | Inspect inventory items, names, images, prices and Add to cart controls. | Nonempty list; each product shows identity, image, numeric price and action. |
| TC-009 | Price sorting / positive / P1 | Signed in | Select Price (low to high), read all prices; select Price (high to low), read all prices again. | Entire price sequence nondecreasing, then nonincreasing; same product identities in both lists. |
| TC-010 | Name sorting / positive / P1 | Signed in | Select Name (A to Z), then Name (Z to A); compare full displayed name lists. | Names are in the corresponding ascending and descending order; no missing items. |
| TC-011 | Product details / positive / P1 | Signed in; A | Note A name, description, price; click its name; click Back to products. | Details match the inventory; Back returns to product listing. |
| TC-012 | Add one product / positive / P0 | Signed in; empty cart; A | Add A; inspect its button and badge; open cart. | Button changes to Remove; badge 1; one row for A with quantity 1. |
| TC-013 | Multiple product state / positive / P0 | Signed in; empty cart; A and B | Add A and B; open cart; return to inventory. | Badge 2; two distinct rows; both products remain selected. |
| TC-014 | Remove last product / edge / P0 | Signed in; A in cart | Open cart; remove A; return to inventory. | Cart rows empty; badge absent; A can be added again. |
| TC-015 | Cart persistence across navigation / edge / P1 | Signed in; A in cart | Open A details, return to inventory, open cart, continue shopping, reopen cart. | A remains in cart with quantity 1; badge remains 1. |
| TC-016 | Missing last name / negative / P0 | Checkout information with A in cart | Enter Alex and 12345; leave last name empty; Continue. | Last Name is required error; information page remains. |
| TC-017 | Missing postal code / negative / P0 | Checkout information with A in cart | Enter Alex and Tester; leave postal code empty; Continue. | Postal Code is required error; information page remains. |
| TC-018 | Checkout cancellation / edge / P1 | Checkout information with A in cart | Click Cancel; inspect cart. | Returns to cart; A and badge 1 are preserved; no order confirmed. |
| TC-019 | Confirmation navigation / positive / P0 | Signed in; A in cart | Complete checkout with valid details; click Finish; click Back Home. | Confirmation shown; cart cleared; Back Home returns to Products. |
| TC-020 | Logout / positive and negative / P0 | Signed in | Open menu; click Logout; navigate directly to `/inventory.html`. | Login page shown; protected inventory denied. |

**Exploratory follow-up:** Investigate checkout with an empty cart, whitespace-only inputs, unusually long inputs, and special characters. No definitive business rule is asserted without a specification; record observed behavior and clarify requirements before assigning a pass/fail oracle. Verify all planned expectations manually before recording.
