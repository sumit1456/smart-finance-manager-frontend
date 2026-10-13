// DASH-03 — Expense API error handling on dashboard / analytics
// Verifies: 401 / 500 / network failures never produce a false success state,
// the loading state always clears, and delayed responses still render correctly.

const inr = (v) => `₹${Number(v).toLocaleString('en-IN')}`;

const totalCard = () => cy.contains('.glass-card', 'Total Expenditure');

describe('DASH-03 — Dashboard API error handling', () => {
  it('keeps zeroed stats on 401 and does not crash', () => {
    cy.mockSession();
    cy.intercept('GET', '**/api/expenses', {
      statusCode: 401,
      body: { success: false, error: 'Unauthorized' },
    }).as('getExpenses');

    cy.visit('/dashboard');
    cy.wait('@getExpenses');

    cy.contains('Welcome back').should('be.visible');
    totalCard().should('contain.text', inr(0));
    cy.get('body').should('not.contain.text', 'NaN');
  });

  it('keeps zeroed stats on 500 and does not crash', () => {
    cy.mockSession();
    cy.intercept('GET', '**/api/expenses', {
      statusCode: 500,
      body: { success: false, error: 'Server error' },
    }).as('getExpenses');

    cy.visit('/dashboard');
    cy.wait('@getExpenses');

    cy.contains('Welcome back').should('be.visible');
    totalCard().should('contain.text', inr(0));
  });

  it('keeps zeroed stats when the request fails at the network level', () => {
    cy.mockSession();
    cy.intercept('GET', '**/api/expenses', { forceNetworkError: true }).as('getExpenses');

    cy.visit('/dashboard');

    cy.contains('Welcome back').should('be.visible');
    totalCard().should('contain.text', inr(0));
  });

  it('renders real data once a delayed response arrives', () => {
    cy.mockSession();
    cy.intercept('GET', '**/api/expenses', {
      delay: 600,
      statusCode: 200,
      body: {
        success: true,
        expense_data: { food: 1000, travel: 0, entertainment: 0, shopping: 0, other: 0 },
        total: 1000,
      },
    }).as('getExpenses');

    cy.visit('/dashboard');
    cy.wait('@getExpenses');

    totalCard().should('contain.text', inr(1000));
    cy.contains('.glass-card', 'Top Spend Category').should('contain.text', 'Food');
  });
});

describe('DASH-03 — Analytics API error handling', () => {
  const failingCases = [
    { name: '401', config: { statusCode: 401, body: { success: false, error: 'Unauthorized' } } },
    { name: '500', config: { statusCode: 500, body: { success: false, error: 'Server error' } } },
  ];

  failingCases.forEach(({ name, config }) => {
    it(`clears the loading spinner on ${name} and renders zeroed charts`, () => {
      cy.mockSession();
      cy.intercept('GET', '**/api/expenses', config).as('getExpenses');

      cy.visit('/analytics');
      cy.wait('@getExpenses');

      cy.contains('Generating charts...').should('not.exist');
      cy.contains('h3', 'Expense Distribution').should('be.visible');
      cy.contains('h3', 'Category Comparison').should('be.visible');
      cy.contains('span', /^Total$/).parent().should('contain.text', inr(0));
      cy.get('body').should('not.contain.text', 'NaN');
    });
  });

  it('clears the loading spinner on a network failure and renders zeroed charts', () => {
    cy.mockSession();
    cy.intercept('GET', '**/api/expenses', { forceNetworkError: true }).as('getExpenses');

    cy.visit('/analytics');

    cy.contains('Generating charts...').should('not.exist');
    cy.contains('h3', 'Expense Distribution').should('be.visible');
    cy.contains('span', /^Total$/).parent().should('contain.text', inr(0));
  });
});
