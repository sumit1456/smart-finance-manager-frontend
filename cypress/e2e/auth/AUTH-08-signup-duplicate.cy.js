// AUTH-08: Duplicate accounts — verified and unverified

describe('AUTH-08 | Signup – duplicate account handling', () => {
  const BASE = { fname: 'Jo', lname: 'Hn', password: 'Aa12345!', confirm: 'Aa12345!' };

  beforeEach(() => cy.visit('/signup'));

  it('shows conflict error for duplicate account', () => {
    cy.intercept('POST', '**/api/auth/signup', {
      statusCode: 409,
      body: { success: false, error: 'An account with this email already exists!' }
    }).as('signupDupe');

    cy.fillSignup({ ...BASE, email: 'verified@example.com' });
    cy.submitForm();
    cy.wait('@signupDupe');
    cy.contains(/already exists/i).should('be.visible');
  });
});
