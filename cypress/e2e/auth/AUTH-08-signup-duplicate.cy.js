// AUTH-08: Duplicate accounts — verified and unverified

describe('AUTH-08 | Signup – duplicate account handling', () => {
  const BASE = { fname: 'Jo', lname: 'Hn', password: 'Aa12345!', confirm: 'Aa12345!' };

  beforeEach(() => cy.visit('/signup'));

  it('shows conflict error for duplicate verified account', () => {
    cy.intercept('POST', '**/api/auth/signup', {
      statusCode: 409,
      body: { success: false, error: 'An account with this email already exists.' }
    }).as('signupDupe');

    cy.fillSignup({ ...BASE, email: 'verified@example.com' });
    cy.submitForm();
    cy.wait('@signupDupe');
    cy.contains(/already exists/i).should('be.visible');
  });

  it('unverified duplicate: backend updates record and sends new OTP', () => {
    cy.intercept('POST', '**/api/auth/signup', {
      statusCode: 200,
      body: { success: true, require_otp: true, email: 'unverified@example.com', message: 'Verification code sent.' }
    }).as('signupUnverDupe');

    cy.fillSignup({ ...BASE, email: 'unverified@example.com' });
    cy.submitForm();
    cy.wait('@signupUnverDupe');
    // Unverified duplicate: backend re-sends OTP, OTP screen opens
    cy.contains(/check your email/i).should('be.visible');
  });
});
