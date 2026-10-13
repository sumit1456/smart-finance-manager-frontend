// AUTH-01: Signup valid boundary values
// Names: 2 letters; password: Aa12345! (8 chars, all classes); unique email; confirm matches

describe('AUTH-01 | Signup – valid boundary submission', () => {
  beforeEach(() => {
    cy.intercept('POST', '**/api/auth/signup', { fixture: 'auth.json', fixtureProperty: 'signupSuccess' }).as('signup');
    cy.visit('/signup');
  });

  it('accepts 2-letter names, strong 8-char password, matching confirm — opens OTP screen', () => {
    cy.fillSignup({
      fname: 'Jo',
      lname: 'Hn',
      email: `boundary_${Date.now()}@example.com`,
      password: 'Aa12345!',
      confirm: 'Aa12345!',
    });
    cy.submitForm();

    // Exactly one signup request fired
    cy.wait('@signup').its('request.body').then((body) => {
      expect(body.fname).to.eq('Jo');
      expect(body.lname).to.eq('Hn');
      expect(body.password).to.eq('Aa12345!');
    });

    // OTP step opens
    cy.contains(/check your email/i).should('be.visible');
    cy.contains(/verification code/i).should('be.visible');
  });
});
