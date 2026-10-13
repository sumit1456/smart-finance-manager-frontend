// AUTH-02: Signup names — empty, whitespace-only, 1 character
// Expects inline error, no API request

describe('AUTH-02 | Signup – invalid name inputs', () => {
  beforeEach(() => {
    cy.intercept('POST', '**/api/auth/signup').as('signup');
    cy.visit('/signup');
  });

  const cases = [
    { label: 'empty first name',          fname: '',    lname: 'Doe',  },
    { label: 'whitespace-only first name', fname: '   ', lname: 'Doe',  },
    { label: '1-char first name',          fname: 'J',   lname: 'Doe',  },
    { label: 'empty last name',            fname: 'Jo',  lname: '',     },
    { label: 'whitespace-only last name',  fname: 'Jo',  lname: '   ', },
    { label: '1-char last name',           fname: 'Jo',  lname: 'D',   },
  ];

  cases.forEach(({ label, fname, lname }) => {
    it(`rejects: ${label} — shows inline error, no request`, () => {
      cy.fillSignup({
        fname,
        lname,
        email: 'valid@example.com',
        password: 'Aa12345!',
        confirm: 'Aa12345!',
      });
      cy.submitForm();

      // Should show a name-related error
      cy.get('@signup').should('not.exist');
      cy.contains(/name/i).should('be.visible');
    });
  });
});
