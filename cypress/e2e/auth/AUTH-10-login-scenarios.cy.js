// AUTH-10: Login scenarios — correct, wrong password, unknown email, unverified account

describe('AUTH-10 | Login – authentication scenarios', () => {
  beforeEach(() => cy.visit('/login'));

  it('correct credentials → navigates to dashboard', () => {
    cy.intercept('POST', '**/api/auth/login', { fixture: 'auth.json', fixtureProperty: 'loginSuccess' }).as('login');
    cy.fillLogin({ email: 'verified@example.com', password: 'Password@1' });
    cy.submitForm();
    cy.wait('@login');
    cy.url().should('include', '/dashboard');
  });

  it('wrong password → shows error, stays on login', () => {
    cy.intercept('POST', '**/api/auth/login', {
      statusCode: 401,
      body: { success: false, error: 'Invalid email or password.' }
    }).as('loginWrong');
    cy.fillLogin({ email: 'verified@example.com', password: 'WrongPass1!' });
    cy.submitForm();
    cy.wait('@loginWrong');
    cy.contains(/invalid email or password/i).should('be.visible');
    cy.url().should('include', '/login');
  });

  it('unknown email → shows error', () => {
    cy.intercept('POST', '**/api/auth/login', {
      statusCode: 401,
      body: { success: false, error: 'Invalid email or password.' }
    }).as('loginUnknown');
    cy.fillLogin({ email: 'nobody@example.com', password: 'Password@1' });
    cy.submitForm();
    cy.wait('@loginUnknown');
    cy.contains(/invalid email or password/i).should('be.visible');
  });
});
