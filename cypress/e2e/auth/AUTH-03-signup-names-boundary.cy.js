// AUTH-03: Names — valid 2-char, digits, disallowed punctuation, 256-char
// Note: 256-char name records server/DB result without prescribing pass/fail

describe('AUTH-03 | Signup – name character class boundaries', () => {
  beforeEach(() => {
    cy.visit('/signup');
  });

  it('accepts valid 2-character names', () => {
    cy.intercept('POST', '**/api/auth/signup', { fixture: 'auth.json', fixtureProperty: 'signupSuccess' }).as('signup');
    cy.fillSignup({ fname: 'Al', lname: 'Bo', email: `auth03a_${Date.now()}@example.com`, password: 'Aa12345!', confirm: 'Aa12345!' });
    cy.submitForm();
    cy.wait('@signup');
    cy.contains(/check your email/i).should('be.visible');
  });

  it('rejects digit-only names', () => {
    cy.intercept('POST', '**/api/auth/signup').as('signup');
    cy.fillSignup({ fname: '12', lname: 'Bo', email: 'test@example.com', password: 'Aa12345!', confirm: 'Aa12345!' });
    cy.submitForm();
    cy.get('@signup').should('not.exist');
    cy.contains(/name/i).should('be.visible');
  });

  it('rejects names with disallowed punctuation (e.g. @#$)', () => {
    cy.intercept('POST', '**/api/auth/signup').as('signup');
    cy.fillSignup({ fname: 'J@', lname: 'Do', email: 'test@example.com', password: 'Aa12345!', confirm: 'Aa12345!' });
    cy.submitForm();
    cy.get('@signup').should('not.exist');
    cy.contains(/name/i).should('be.visible');
  });

  it('records server behavior for 256-character name (gap check)', () => {
    const longName = 'A'.repeat(256);
    cy.intercept('POST', '**/api/auth/signup').as('signup256');
    cy.fillSignup({ fname: longName, lname: 'Bo', email: `auth03b_${Date.now()}@example.com`, password: 'Aa12345!', confirm: 'Aa12345!' });
    cy.submitForm();
    // Record actual outcome — do not assert pass/fail (DB boundary unknown)
    cy.then(() => {
      cy.get('@signup256').then((interception) => {
        if (interception) {
          cy.log(`256-char name: server responded ${interception.response?.statusCode}`);
        } else {
          cy.log('256-char name: blocked client-side');
        }
      });
    });
  });
});
