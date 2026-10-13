// cypress/support/commands.js
// Custom reusable Cypress commands

const API = Cypress.env('apiUrl') || 'http://localhost:8000';

// ── Auth helpers ──────────────────────────────────────────────────────────────

/**
 * Programmatic login via API (bypasses UI, sets session cookie).
 * Usage: cy.loginViaApi('user@example.com', 'Password@1')
 */
Cypress.Commands.add('loginViaApi', (email, password) => {
  cy.request({
    method: 'POST',
    url: `${API}/api/auth/login`,
    body: { email, password },
    failOnStatusCode: false,
    credentials: 'include',
  }).then((res) => {
    expect(res.status).to.eq(200);
    expect(res.body.success).to.be.true;
  });
});

/**
 * Logs out via API.
 */
Cypress.Commands.add('logoutViaApi', () => {
  cy.request({
    method: 'POST',
    url: `${API}/api/auth/logout`,
    failOnStatusCode: false,
    credentials: 'include',
  });
});

// ── Form helpers ──────────────────────────────────────────────────────────────

/**
 * Fill the signup form.
 * Usage: cy.fillSignup({ fname, lname, email, password, confirm })
 */
Cypress.Commands.add('fillSignup', ({ fname = '', lname = '', email = '', password = '', confirm = '' } = {}) => {
  if (fname !== null) cy.get('input[name="fname"]').clear().type(fname);
  if (lname !== null) cy.get('input[name="lname"]').clear().type(lname);
  if (email !== null) cy.get('input[name="email"]').clear().type(email);
  if (password !== null) cy.get('input[name="password"]').clear().type(password);
  if (confirm !== null) cy.get('input[name="confirm_password"]').clear().type(confirm);
});

/**
 * Fill the login form.
 */
Cypress.Commands.add('fillLogin', ({ email = '', password = '' } = {}) => {
  if (email !== null) cy.get('input[type="email"]').clear().type(email);
  if (password !== null) cy.get('input[type="password"]').first().clear().type(password);
});

/**
 * Submit the form's primary submit button.
 */
Cypress.Commands.add('submitForm', () => {
  cy.get('button[type="submit"]').click();
});

// ── Assertion helpers ─────────────────────────────────────────────────────────

/**
 * Assert an inline field error message is visible.
 */
Cypress.Commands.add('shouldHaveFieldError', (text) => {
  cy.contains(text).should('be.visible');
});

/**
 * Assert no API request was made (spy must be set up before).
 */
Cypress.Commands.add('assertNoRequest', (alias) => {
  cy.get(`@${alias}`).should('not.exist');
});

// ── Intercept shorthands ──────────────────────────────────────────────────────

Cypress.Commands.add('interceptAuth', (method, path, fixture, alias) => {
  cy.intercept(method, `**/api/auth/${path}`, { fixture }).as(alias);
});

Cypress.Commands.add('interceptExpenses', (method, path, fixture, alias) => {
  cy.intercept(method, `**/api/${path}`, { fixture }).as(alias);
});

// ── Session mocking (AuthContext calls GET /api/auth/me on mount) ─────────────

const DEFAULT_USER = { id: 1, fname: 'Test', lname: 'User', email: 'verified@example.com' };

/**
 * Stubs an authenticated session.
 * Usage: cy.mockSession() or cy.mockSession({ fname: 'Jo' })
 */
Cypress.Commands.add('mockSession', (user = DEFAULT_USER) => {
  cy.intercept('GET', '**/api/auth/me', {
    statusCode: 200,
    body: { authenticated: true, user },
  }).as('me');
});

/**
 * Stubs an anonymous session (401 from /api/auth/me).
 */
Cypress.Commands.add('mockGuestSession', () => {
  cy.intercept('GET', '**/api/auth/me', {
    statusCode: 401,
    body: { authenticated: false, error: 'Unauthorized' },
  }).as('me');
});

// ── Expense mocking (matches the real Flask API response shapes) ──────────────

const CATEGORY_KEYS = ['food', 'travel', 'entertainment', 'shopping', 'other'];

const buildSnapshot = (values = {}) => {
  const expense_data = { ...Object.fromEntries(CATEGORY_KEYS.map((k) => [k, 0])), ...values };
  const total = CATEGORY_KEYS.reduce((sum, k) => sum + Number(expense_data[k] || 0), 0);
  return { expense_data, total };
};

/**
 * Stubs GET /api/expenses.
 * Usage: cy.mockExpenses({ food: 500 })
 */
Cypress.Commands.add('mockExpenses', (values = {}) => {
  const snapshot = buildSnapshot(values);
  cy.intercept('GET', '**/api/expenses', {
    statusCode: 200,
    body: { success: true, ...snapshot },
  }).as('getExpenses');
  return cy.wrap(snapshot);
});

/**
 * Stubs a successful POST /api/expenses/add.
 * Usage: cy.mockAddExpense({ food: 500 })
 */
Cypress.Commands.add('mockAddExpense', (values = {}, message = 'Expense added successfully.') => {
  const snapshot = buildSnapshot(values);
  cy.intercept('POST', '**/api/expenses/add', {
    statusCode: 200,
    body: { success: true, message, ...snapshot },
  }).as('addExpense');
});

/**
 * Stubs a successful POST /api/expenses/delete.
 * Usage: cy.mockDeleteExpense({ food: 400 }, 'Deducted ₹100 from Food.')
 */
Cypress.Commands.add('mockDeleteExpense', (values = {}, message = 'Expense deducted successfully.') => {
  const snapshot = buildSnapshot(values);
  cy.intercept('POST', '**/api/expenses/delete', {
    statusCode: 200,
    body: { success: true, message, ...snapshot },
  }).as('deleteExpense');
});

/**
 * Opens the Add Expense modal on the current page.
 */
Cypress.Commands.add('openAddExpenseModal', () => {
  cy.contains('button', 'Add Expense').click();
  cy.contains('h3', 'Add New Expense').should('be.visible');
});

/**
 * Opens the Deduct / Refund modal on the current page.
 */
Cypress.Commands.add('openDeleteExpenseModal', () => {
  cy.contains('button', 'Deduct / Refund').click();
  cy.contains('h3', 'Deduct / Refund Expense').should('be.visible');
});

/**
 * Selects a category in the Deduct modal's <select>.
 * Usage: cy.selectDeductCategory('travel')
 */
Cypress.Commands.add('selectDeductCategory', (category) => {
  cy.get('select').select(category);
});

/**
 * Cancels the currently open modal by dispatching Escape (Modal closes on Esc).
 */
Cypress.Commands.add('cancelModal', () => {
  cy.get('body').trigger('keydown', { key: 'Escape', code: 'Escape', keyCode: 27, which: 27 });
});

/**
 * Sets the numeric amount input through the native value setter so that
 * React's controlled input updates reliably (typing '-1' or '1.5' directly
 * into a `type="number"` field is unreliable in Cypress).
 * Usage: cy.fillAmount('-1') / cy.fillAmount('1.5')
 */
Cypress.Commands.add('fillAmount', (value) => {
  cy.get('input[type="number"]').then(($input) => {
    const el = $input[0];
    const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
    setter.call(el, String(value));
    el.dispatchEvent(new Event('input', { bubbles: true }));
  });
});

/**
 * Sets any input/range value through the native value setter so React's
 * controlled input updates reliably. Targets `selector` at `index`.
 * Usage: cy.setInputValue('input[type="number"]', 750, 0)
 */
Cypress.Commands.add('setInputValue', (selector, value, index = 0) => {
  cy.get(selector).eq(index).then(($el) => {
    const el = $el[0];
    const proto =
      el instanceof window.HTMLTextAreaElement
        ? window.HTMLTextAreaElement.prototype
        : window.HTMLInputElement.prototype;
    const setter = Object.getOwnPropertyDescriptor(proto, 'value').set;
    setter.call(el, String(value));
    el.dispatchEvent(new Event('input', { bubbles: true }));
  });
});

// ── Live API helpers (only used by the optional direct-API test groups) ───────

/**
 * Attempts to log in against the real backend. Resolves to `true` on success.
 * Usage: cy.apiLogin('a@example.com', 'secret')
 */
Cypress.Commands.add('apiLogin', (email, password) => {
  if (!email || !password) {
    return cy.wrap(false);
  }
  return cy
    .request({
      method: 'POST',
      url: `${API}/api/auth/login`,
      body: { email, password },
      failOnStatusCode: false,
      credentials: 'include',
    })
    .then((res) => cy.wrap(res.status === 200 && res.body && res.body.success === true));
});

/**
 * Logs into the real backend using CYPRESS_testEmail / CYPRESS_testPassword.
 * Resolves to `true` when a valid session is established, `false` otherwise
 * (so live API tests can be skipped gracefully).
 */
Cypress.Commands.add('loginForApiTests', () => {
  return cy.apiLogin(Cypress.env('testEmail'), Cypress.env('testPassword'));
});

/**
 * Live API request helpers (return the full Cypress response object).
 */
Cypress.Commands.add('apiGetExpenses', () =>
  cy
    .request({ method: 'GET', url: `${API}/api/expenses`, failOnStatusCode: false, credentials: 'include' })
    .then((res) => cy.wrap(res)),
);

Cypress.Commands.add('apiAddExpense', (amount, category) =>
  cy
    .request({
      method: 'POST',
      url: `${API}/api/expenses/add`,
      body: { amount, category },
      failOnStatusCode: false,
      credentials: 'include',
    })
    .then((res) => cy.wrap(res)),
);

Cypress.Commands.add('apiDeleteExpense', (amount, category) =>
  cy
    .request({
      method: 'POST',
      url: `${API}/api/expenses/delete`,
      body: { amount, category },
      failOnStatusCode: false,
      credentials: 'include',
    })
    .then((res) => cy.wrap(res)),
);
