// AUTH-09: Login field validations — email and password client-side rules

describe('AUTH-09 | Login – field validation', () => {
  beforeEach(() => {
    cy.intercept('POST', '**/api/auth/login').as('login');
    cy.visit('/login');
  });

  it('rejects empty email and empty password', () => {
    cy.submitForm();
    cy.get('@login').should('not.exist');
    cy.contains(/email is required/i).should('be.visible');
    cy.contains(/password is required/i).should('be.visible');
  });

  it('rejects malformed email', () => {
    cy.fillLogin({ email: 'notanemail', password: 'Aa12345!' });
    cy.submitForm();
    cy.get('@login').should('not.exist');
    cy.contains(/valid email/i).should('be.visible');
  });

  it('rejects 5-character password (min is 6)', () => {
    cy.fillLogin({ email: 'user@example.com', password: '12345' });
    cy.submitForm();
    cy.get('@login').should('not.exist');
    cy.contains(/6 character/i).should('be.visible');
  });

  it('accepts and submits with 6-character password', () => {
    cy.intercept('POST', '**/api/auth/login', { fixture: 'auth.json', fixtureProperty: 'loginSuccess' }).as('loginOk');
    cy.fillLogin({ email: 'user@example.com', password: 'Aa123!' });
    cy.submitForm();
    cy.wait('@loginOk');
  });
});
