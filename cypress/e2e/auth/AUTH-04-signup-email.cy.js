// AUTH-04: Email equivalence classes — empty, user, user@, user@example, valid, uppercase

describe('AUTH-04 | Signup – email equivalence classes', () => {
  beforeEach(() => {
    cy.visit('/signup');
  });

  const BASE = { fname: 'Jo', lname: 'Hn', password: 'Aa12345!', confirm: 'Aa12345!' };

  const invalidEmails = [
    { label: 'empty',           email: '' },
    { label: 'local-part only', email: 'user' },
    { label: 'missing domain',  email: 'user@' },
    { label: 'no TLD',          email: 'user@example' },
  ];

  invalidEmails.forEach(({ label, email }) => {
    it(`rejects: ${label} email — inline error, no request`, () => {
      cy.intercept('POST', '**/api/auth/signup').as('signup');
      cy.fillSignup({ ...BASE, email });
      cy.submitForm();
      cy.get('@signup').should('not.exist');
      cy.contains(/email/i).should('be.visible');
    });
  });

  it('accepts valid user@example.com and submits', () => {
    cy.intercept('POST', '**/api/auth/signup', { fixture: 'auth.json', fixtureProperty: 'signupSuccess' }).as('signup');
    cy.fillSignup({ ...BASE, email: `valid_${Date.now()}@example.com` });
    cy.submitForm();
    cy.wait('@signup');
    cy.contains(/check your email/i).should('be.visible');
  });

  it('submits uppercase email — backend should normalize to lowercase', () => {
    cy.intercept('POST', '**/api/auth/signup', { fixture: 'auth.json', fixtureProperty: 'signupSuccess' }).as('signup');
    cy.fillSignup({ ...BASE, email: `UPPER_${Date.now()}@EXAMPLE.COM` });
    cy.submitForm();
    cy.wait('@signup').its('request.body.email').then((sentEmail) => {
      // Frontend sends as-typed; backend normalizes — log for gap analysis
      cy.log(`Sent email: ${sentEmail}`);
    });
    cy.contains(/check your email/i).should('be.visible');
  });
});
