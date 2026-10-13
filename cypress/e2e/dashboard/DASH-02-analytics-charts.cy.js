// DASH-02 — Analytics charts
// Verifies: both charts render, the totals shown match API data, the insight
// strip reflects the highest category, and nothing renders as NaN/undefined.
//
// NOTE: chart.js draws axis labels and legends onto <canvas>, so label text is
// not queryable from the DOM. We assert the chart containers/headings render,
// the numeric totals that ARE surfaced in the DOM match, and that no broken
// values (NaN/undefined) leak into the page.

const inr = (v) => `₹${Number(v).toLocaleString('en-IN')}`;

const TOTAL_LABEL = () => cy.contains('span', /^Total$/).parent();

describe('DASH-02 — Analytics charts', () => {
  it('renders both charts and matching totals for a populated dataset', () => {
    cy.mockSession();
    cy.mockExpenses({ food: 500, travel: 300, entertainment: 200, shopping: 100, other: 50 });

    cy.visit('/analytics');
    cy.wait('@getExpenses');

    // Loading spinner resolves.
    cy.contains('Generating charts...').should('not.exist');

    // Chart containers render with real canvases.
    cy.contains('h3', 'Expense Distribution').should('be.visible');
    cy.contains('h3', 'Category Comparison').should('be.visible');
    cy.get('canvas').should('have.length', 2);
    cy.get('canvas').each(($canvas) => {
      expect($canvas[0].width).to.be.greaterThan(0);
      expect($canvas[0].height).to.be.greaterThan(0);
    });

    // Doughnut centre total mirrors the API total.
    TOTAL_LABEL().should('contain.text', inr(1150));

    // Insight strip: highest category + percentage of total.
    cy.contains('Highest Expense:').should('contain.text', 'food').and('contain.text', inr(500));
    cy.contains('FOOD accounts for 43% of your total expenditure.').should('exist');

    // Nothing broken rendered.
    cy.get('body').should('not.contain.text', 'NaN').and('not.contain.text', 'undefined');
  });

  it('renders both charts and the empty-state insight with no expenses', () => {
    cy.mockSession();
    cy.mockExpenses({});

    cy.visit('/analytics');
    cy.wait('@getExpenses');

    cy.get('canvas').should('have.length', 2);
    TOTAL_LABEL().should('contain.text', inr(0));

    cy.contains('Highest Expense:').should('contain.text', inr(0));
    cy.contains('Add your first expense to generate automated distribution insights.').should(
      'exist',
    );

    cy.get('body').should('not.contain.text', 'NaN').and('not.contain.text', 'undefined');
  });

  it('shows the loading spinner while the expenses request is in flight', () => {
    cy.mockSession();
    cy.intercept('GET', '**/api/expenses', {
      delay: 800,
      statusCode: 200,
      body: {
        success: true,
        expense_data: { food: 100, travel: 0, entertainment: 0, shopping: 0, other: 0 },
        total: 100,
      },
    }).as('getExpenses');

    cy.visit('/analytics');

    cy.contains('Generating charts...').should('be.visible');
    cy.wait('@getExpenses');
    cy.contains('Generating charts...').should('not.exist');
    cy.get('canvas').should('have.length', 2);
  });
});
