// AUTH-05: Password length boundary — 7 chars rejected, 8 chars accepted
// Both have all character classes to isolate length as the variable

describe('AUTH-05 | Signup – password length boundary', () => {
  const BASE = { fname: 'Jo', lname: 'Hn', email: 'auth05@example.com', confirm: 'Aa1234!' };

  beforeEach(() => {
    cy.visit('/signup');
  });

  it('rejects 7-character password (all classes satisfied)', () => {
    cy.intercept('POST', '**/api/auth/signup').as('signup');
    // Aa1234! = 7 chars: upper, lower, digit, special
    cy.fillSignup({ ...BASE, password: 'Aa1234!', confirm: 'Aa1234!' });
    cy.submitForm();
    cy.get('@signup').should('not.exist');
    cy.contains(/8 character/i).should('be.visible');
  });

  it('accepts 8-character password (all classes satisfied)', () => {
    cy.intercept('POST', '**/api/auth/signup', { fixture: 'auth.json', fixtureProperty: 'signupSuccess' }).as('signup');
    // Aa12345! = 8 chars
    cy.fillSignup({ ...BASE, email: `auth05b_${Date.now()}@example.com`, password: 'Aa12345!', confirm: 'Aa12345!' });
    cy.submitForm();
    cy.wait('@signup');
    cy.contains(/check your email/i).should('be.visible');
  });
});
