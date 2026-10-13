// AUTH-06: Password composition — omit each class individually; test space as special char

describe('AUTH-06 | Signup – password composition rules', () => {
  const BASE = { fname: 'Jo', lname: 'Hn', email: 'auth06@example.com' };

  beforeEach(() => {
    cy.visit('/signup');
    cy.intercept('POST', '**/api/auth/signup').as('signup');
  });

  it('rejects password missing uppercase (aa12345!)', () => {
    cy.fillSignup({ ...BASE, password: 'aa12345!', confirm: 'aa12345!' });
    cy.submitForm();
    cy.get('@signup').should('not.exist');
    cy.contains(/uppercase/i).should('be.visible');
  });

  it('rejects password missing lowercase (AA12345!)', () => {
    cy.fillSignup({ ...BASE, password: 'AA12345!', confirm: 'AA12345!' });
    cy.submitForm();
    cy.get('@signup').should('not.exist');
    cy.contains(/lowercase/i).should('be.visible');
  });

  it('rejects password missing number (Aabcdef!)', () => {
    cy.fillSignup({ ...BASE, password: 'Aabcdef!', confirm: 'Aabcdef!' });
    cy.submitForm();
    cy.get('@signup').should('not.exist');
    cy.contains(/number/i).should('be.visible');
  });

  it('rejects password missing special character (Aa123456)', () => {
    cy.fillSignup({ ...BASE, password: 'Aa123456', confirm: 'Aa123456' });
    cy.submitForm();
    cy.get('@signup').should('not.exist');
    cy.contains(/special/i).should('be.visible');
  });

  it('gap check: space character satisfies special-character regex (Aa12345 )', () => {
    // Space IS a non-alphanumeric char — current regex [^A-Za-z0-9] matches it
    // This test documents the behavior; it may or may not be desired
    cy.intercept('POST', '**/api/auth/signup', { fixture: 'auth.json', fixtureProperty: 'signupSuccess' }).as('signupSpace');
    const pwWithSpace = 'Aa12345 '; // trailing space
    cy.fillSignup({ ...BASE, email: `auth06space_${Date.now()}@example.com`, password: pwWithSpace, confirm: pwWithSpace });
    cy.submitForm();
    // Log whether it passed or was blocked
    cy.then(() => {
      cy.get('@signupSpace').then((intercept) => {
        if (intercept) {
          cy.log('GAP: space accepted as special char — check policy');
        } else {
          cy.log('Space blocked client-side as expected');
        }
      });
    });
  });
});
