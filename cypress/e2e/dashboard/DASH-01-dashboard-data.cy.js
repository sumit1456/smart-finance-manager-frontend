// DASH-01 — Dashboard data rendering
// Fixtures: no expenses, a single category, and all five categories.
// Verifies: empty state, per-category amounts, and the total all equal API data.

const inr = (v) => `₹${Number(v).toLocaleString('en-IN')}`;

const CATEGORIES = [
  { key: 'food', label: 'Food & Dining' },
  { key: 'travel', label: 'Travel & Commute' },
  { key: 'entertainment', label: 'Entertainment & Leisure' },
  { key: 'shopping', label: 'Shopping & Retail' },
  { key: 'other', label: 'Other & Miscellaneous' },
];

const statCard = (title) => cy.contains('.glass-card', title);

const categoryRow = (label) =>
  cy.contains('div', label).closest('div[style*="border-radius: 12px"]');

describe('DASH-01 — Dashboard data rendering', () => {
  const scenarios = [
    {
      name: 'empty state (no expenses)',
      values: {},
      total: 0,
      top: { category: 'None', subtitle: 'No expenses recorded' },
      percentages: {},
    },
    {
      name: 'single category',
      values: { food: 1234 },
      total: 1234,
      top: { category: 'Food', subtitle: '₹1,234 allocated' },
      percentages: { food: 100 },
    },
    {
      name: 'all five categories',
      values: { food: 500, travel: 300, entertainment: 200, shopping: 100, other: 50 },
      total: 1150,
      top: { category: 'Food', subtitle: '₹500 allocated' },
      percentages: { food: 43, travel: 26, entertainment: 17, shopping: 9, other: 4 },
    },
  ];

  scenarios.forEach(({ name, values, total, top, percentages }) => {
    it(`renders totals and category values for: ${name}`, () => {
      cy.mockSession();
      cy.mockExpenses(values);

      cy.visit('/dashboard');
      cy.wait('@getExpenses');

      // Total expenditure stat card mirrors the API total.
      statCard('Total Expenditure').should('contain.text', inr(total));

      // Category breakdown header total mirrors the API total.
      cy.contains('Category Breakdown')
        .closest('.glass-card')
        .should('contain.text', inr(total));

      // Each category row shows the exact API amount (and percentage).
      CATEGORIES.forEach(({ key, label }) => {
        const amount = Number(values[key] || 0);
        categoryRow(label).should('contain.text', inr(amount));
        categoryRow(label).should('contain.text', `${percentages[key] ?? 0}% of total`);
      });

      // Top spend category card.
      statCard('Top Spend Category')
        .should('contain.text', top.category)
        .and('contain.text', top.subtitle);

      // No rendering artefacts.
      cy.get('body').should('not.contain.text', 'NaN').and('not.contain.text', 'undefined');
    });
  });

  it('shows the empty-state fallbacks when there is no spending', () => {
    cy.mockSession();
    cy.mockExpenses({});

    cy.visit('/dashboard');
    cy.wait('@getExpenses');

    statCard('Total Expenditure').should('contain.text', '₹0');
    statCard('Top Spend Category')
      .should('contain.text', 'None')
      .and('contain.text', 'No expenses recorded');

    CATEGORIES.forEach(({ label }) => categoryRow(label).should('contain.text', '₹0'));
  });
});
