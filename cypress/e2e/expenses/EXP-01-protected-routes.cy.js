// EXP-01: Visiting private routes without auth redirects to /login and must
// not render private navigation/data nor call private APIs.

const PRIVATE_ROUTES = [
  '/dashboard',
  '/expenses',
  '/analytics',
  '/profile',
  '/calculators/sip',
  '/calculators/lumpsum',
];

describe('EXP-01 | Route protection – unauthenticated access', () => {
  PRIVATE_ROUTES.forEach((path) => {
    it(`${path} → redirects to /login without exposing private data`, () => {
      cy.mockGuestSession();
      cy.intercept('GET', '**/api/expenses').as('privateExpenses');

      cy.visit(path);

      // Redirected to the login screen
      cy.url().should('include', '/login');
      cy.get('input[type="email"]').should('be.visible');

      // Private navigation (rendered only when authenticated) is absent
      cy.get('nav').should('not.exist');

      // No private data endpoint is hit while unauthenticated
      cy.get('@privateExpenses.all').should('have.length', 0);
    });
  });
});
