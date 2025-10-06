# User Stories

**Status**: Draft — living document for scope, acceptance criteria, and e2e coverage.

## 1. Personas

- **Visitor** — not logged in
- **User** — registered, verified, and logged in

## 2. Assumptions

- Email + password with email verification is the only auth path (for now)
- Notes are private per user
- Notes are sorted by `created_at DESC` (newest first)
- Mobile view is < 600px; desktop is ≥ 600px

## 3. User Stories & Acceptance Criteria

### A. Registration & Verification

#### A1. Register a new account

**As a** Visitor, **I want to** create an account **so I can** save private notes.

**Acceptance Criteria (Gherkin)**

```gherkin
Given I am on the Register page
When I submit a valid email and a strong password
Then I see a success message to check my email
And a verification token is generated for this email
```

#### A2. Verify account via email

**As a** Visitor, **I want to** verify my account **so I can** log in.

**Acceptance Criteria**

```gherkin
Given I have received a verification URL with a token
When I open /verify?token=<token>
Then my account becomes verified
And I see a message that verification succeeded
```

#### A3. Prevent duplicate registration

**As a** Visitor, **I want** an error if the email is already used.

**Acceptance Criteria**

```gherkin
Given a verified or unverified account exists for email X
When I try to register again with email X
Then I see an error that the email already exists
```

### B. Login & Logout

#### B1. Login (verified users only)

**As a** Visitor, **I want to** log in with my verified account.

**Acceptance Criteria**

```gherkin
Given my account is verified
When I submit correct email/password on the Login page
Then I am logged in and receive an auth cookie
And I am redirected to the Notes page
```

#### B2. Reject unverified login

**As a** Visitor, **I should be** blocked from logging in if unverified.

**Acceptance Criteria**

```gherkin
Given my account is not verified
When I attempt to log in with correct credentials
Then I see an error that verification is required
And I am not logged in
```

#### B3. Logout

**As a** User, **I want to** log out **to** secure my account.

**Acceptance Criteria**

```gherkin
Given I am logged in
When I click "Logout"
Then my auth cookie is cleared
And I am returned to a public page or see logged-out state
```

### C. Notes CRUD

#### C1. List notes (newest first)

**As a** User, **I want to** see my notes sorted by newest first.

**Acceptance Criteria**

```gherkin
Given I am logged in and have N notes
When I open the Notes page
Then I see my notes ordered by created_at descending
```

#### C2. Create a note

**As a** User, **I want to** add a new note via the FAB.

**Acceptance Criteria**

```gherkin
Given I am on the Notes page
When I press the Add button and submit a title and content
Then a new note is created
And it appears first in the list
```

#### C3. Edit a note

**As a** User, **I want to** edit a note and save changes.

**Acceptance Criteria**

```gherkin
Given I am viewing my notes
When I open a note and change title or content and save
Then the note updates in the list
And I see a success message
```

#### C4. Delete a note

**As a** User, **I want to** delete a note after confirmation.

**Acceptance Criteria**

```gherkin
Given I am viewing my notes
When I click Delete on a note and confirm
Then the note is removed from the list
And I see a success message
```

#### C5. Access control (own notes only)

**As a** User, **I cannot** access another user's notes.

**Acceptance Criteria**

```gherkin
Given I am logged in as User A
When I attempt to fetch or modify a note owned by User B
Then I receive 404 or 403
And no data about User B's note is revealed
```

### D. Mobile & Desktop Behavior

#### D1. Mobile swipe between notes

**As a** User on mobile, **I want to** swipe left/right to switch notes.

**Acceptance Criteria**

```gherkin
Given my viewport width is < 600px and I have multiple notes
When I swipe left
Then the next newer note appears (or stays if at end)

When I swipe right
Then the previous note appears (or stays if at start)
```

#### D2. Desktop grid and focus

**As a** User on desktop, **I want to** see a grid and focus a note by clicking it.

**Acceptance Criteria**

```gherkin
Given my viewport width is ≥ 600px
When I open the Notes page
Then I see notes in a responsive grid

When I click a note card
Then that note becomes the active one for editing/reading
```

### E. Error & Edge Cases

#### E1. Validation errors

**As a** User, **I want** clear validation errors for bad input.

**Acceptance Criteria**

```gherkin
When I submit registration with invalid email or weak password
Then I see inline error messages and no account is created
```

#### E2. Session required for notes

**As a** Visitor, **I must be** blocked from notes APIs.

**Acceptance Criteria**

```gherkin
Given I am not logged in
When I request /notes endpoints
Then I receive 401 Unauthorized
```

## 4. E2E Test Plan (Playwright)

**Tooling**: Playwright (recommended for reliability + mobile emulation)
**Test environment**: local API (http://localhost:8080) and Web (http://localhost:5173), Docker Postgres running

### Install & scaffold

```bash
cd web
npm install -D @playwright/test
npx playwright install
```

### Scripts (web/package.json)

```json
{
  "scripts": {
    "e2e": "playwright test",
    "e2e:ui": "playwright test --ui",
    "e2e:headed": "playwright test --headed"
  }
}
```

### Config (web/playwright.config.ts)

```typescript
import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./e2e",
  use: { baseURL: "http://localhost:5173" },
  projects: [
    { name: "chromium-desktop", use: { ...devices["Desktop Chrome"] } },
    { name: "mobile-chrome", use: { ...devices["Pixel 5"] } },
  ],
});
```

### Test data utilities (web/e2e/utils.ts)

```typescript
export function randEmail() {
  return `user_${Date.now()}_${Math.random()
    .toString(16)
    .slice(2)}@example.com`;
}
```

### Test mapping

| Story              | File                                  |
| ------------------ | ------------------------------------- |
| A1, A2, B1, B2, B3 | `web/e2e/auth.spec.ts`                |
| C1–C4, E2          | `web/e2e/notes-crud.spec.ts`          |
| D1                 | `web/e2e/mobile-swipe.spec.ts`        |
| D2                 | `web/e2e/desktop-grid.spec.ts`        |
| C5, E1             | `web/e2e/security-validation.spec.ts` |

### Example specs (condensed)

#### web/e2e/auth.spec.ts

```typescript
import { test, expect } from "@playwright/test";
import { randEmail } from "./utils";

test("register → verify → login", async ({ page }) => {
  const email = randEmail();
  await page.goto("/register");
  await page.getByLabel("Email").fill(email);
  await page.getByLabel("Password").fill("Password123!");
  await page.getByRole("button", { name: "Register" }).click();
  await expect(page.getByText(/Registration successful/i)).toBeVisible();

  // Dev shortcut: fetch token from API logs or test seam
  // (optional: expose endpoint in dev)
  // For e2e determinism in CI, consider returning the token in a test-only mode.
  // Here we assume a helper route exists in dev:
  // /test/last-verification-token?email=...
  const resp = await page.request.get(
    `http://localhost:8080/test/last-verification-token?email=${encodeURIComponent(
      email
    )}`
  );
  const { token } = await resp.json();

  await page.goto(`/verify?token=${token}`);
  await expect(page.getByText(/Account verified/i)).toBeVisible();

  await page.goto("/login");
  await page.getByLabel("Email").fill(email);
  await page.getByLabel("Password").fill("Password123!");
  await page.getByRole("button", { name: "Login" }).click();
  await expect(page.getByText(/Logged in/i)).toBeVisible();
});
```

#### web/e2e/notes-crud.spec.ts

```typescript
import { test, expect } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  // Assume a helper route /test/login seeds a verified user and sets cookie
  const r = await page.request.post("http://localhost:8080/test/login");
  expect(r.ok()).toBeTruthy();
});

test("create, edit, delete notes", async ({ page }) => {
  await page.goto("/");

  // Create
  await page.getByRole("button", { name: /add/i }).click();
  await page.getByLabel("Title").fill("First Note");
  await page.getByLabel("Content").fill("Hello world");
  await page.getByRole("button", { name: /ok/i }).click();
  await expect(page.getByText("First Note")).toBeVisible();

  // Edit
  await page.getByRole("button", { name: "Edit" }).click();
  await page.getByLabel("Content").fill("Updated content");
  await page.getByRole("button", { name: /ok/i }).click();
  await expect(page.getByText("Updated content")).toBeVisible();

  // Delete
  await page.getByRole("button", { name: "Delete" }).click();
  await page.getByRole("button", { name: /ok/i }).click();
  await expect(page.getByText("First Note")).not.toBeVisible();
});
```

#### web/e2e/mobile-swipe.spec.ts

```typescript
import { test, expect } from "@playwright/test";

test.use({ viewport: { width: 390, height: 844 } }); // mobile

test("swipe between notes", async ({ page }) => {
  await page.request.post("http://localhost:8080/test/login");
  await page.goto("/");
  // Assume at least two notes exist (seed via test helper)
  await page.mouse.down();
  await page.mouse.move(50, 0); // swipe right
  await page.mouse.up();
  // Expect different note visible (assert by title change or active border)
});
```

## 5. Test Data & Dev-Only Helpers

To make e2e deterministic without reading console logs, add dev/test-only endpoints (guarded behind `NODE_ENV=development`):

- **POST /test/login** — creates a verified user and sets an auth cookie
- **GET /test/last-verification-token?email=** — returns the last token for that email
- **POST /test/seed-notes** — creates N notes for the current user
- **POST /test/reset** — truncates user/notes tables

> ⚠️ **Note**: These endpoints should never run in production.

## 6. Exit Criteria for Phase 3 E2E

- ✅ **Auth flow e2e green**: register → verify → login
- ✅ **Notes CRUD e2e green**: create, edit, delete, list sorted newest → oldest
- ✅ **Mobile swipe e2e green** on mobile viewport
- ✅ **Desktop grid selection e2e green** on desktop viewport
- ✅ **Security e2e green**: visitors blocked from /notes, cross-user access denied
