// AUTH-07: Confirm password — empty, one-char mismatch, exact match

describe('AUTH-07 | Signup – confirm password validation', () => {
  const BASE = { fname: 'Jo', lname: 'Hn', email: 'auth07@example.com', password: 'Aa12345!' };

  beforeEach(() => {
    cy.visit('/signup');
    cy.intercept('POST', '**/api/auth/signup').as('signup');
  });

  it('rejects empty confirm password', () => {
    cy.get('input[name="fname"]').type(BASE.fname);
    cy.get('input[name="lname"]').type(BASE.lname);
    cy.get('input[name="email"]').type(BASE.email);
    cy.get('input[name="password"]').type(BASE.password);
    // Leave confirm_password blank
    cy.submitForm();
    cy.get('@signup').should('not.exist');
    cy.contains(/confirm/i).should('be.visible');
  });

  it('rejects one-character mismatch in confirm password', () => {
    cy.fillSignup({ ...BASE, confirm: 'Aa12345@' }); // last char differs
    cy.submitForm();
    cy.get('@signup').should('not.exist');
    cy.contains(/do not match/i).should('be.visible');
  });

  it('accepts exact matching confirm password', () => {
    cy.intercept('POST', '**/api/auth/signup', { fixture: 'auth.json', fixtureProperty: 'signupSuccess' }).as('signupOk');
    cy.fillSignup({ ...BASE, email: `auth07ok_${Date.now()}@example.com`, confirm: 'Aa12345!' });
    cy.submitForm();
    cy.wait('@signupOk');
    cy.contains(/check your email/i).should('be.visible');
  });
});
