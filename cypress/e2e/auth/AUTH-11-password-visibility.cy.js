// AUTH-11: Password visibility toggle on login and signup

describe('AUTH-11 | Password visibility toggle', () => {
  it('login: toggles input type between password and text; value retained', () => {
    cy.visit('/login');
    cy.get('input[type="password"]').first().as('pwdInput').type('MySecret1!');

    // Initial: masked
    cy.get('@pwdInput').should('have.attr', 'type', 'password');

    // Click eye toggle
    cy.get('button[aria-label="Show password"]').click();
    cy.get('input[type="text"]').first().should('have.value', 'MySecret1!');

    // Click eye-off toggle to re-mask
    cy.get('button[aria-label="Hide password"]').click();
    cy.get('input[type="password"]').first().should('have.value', 'MySecret1!');
  });

  it('signup: toggles both password and confirm-password fields independently', () => {
    cy.visit('/signup');

    cy.get('input[name="password"]').type('Aa12345!');
    cy.get('input[name="confirm_password"]').type('Aa12345!');

    // Toggle main password
    cy.get('button[aria-label="Show password"]').first().click();
    cy.get('input[name="password"]').should('have.attr', 'type', 'text').and('have.value', 'Aa12345!');

    // Confirm password still masked
    cy.get('input[name="confirm_password"]').should('have.attr', 'type', 'password');

    // Toggle confirm
    cy.get('button[aria-label="Show password"]').first().click(); // re-mask password first
    cy.get('button[aria-label="Show password"]').eq(1).click();
    cy.get('input[name="confirm_password"]').should('have.attr', 'type', 'text').and('have.value', 'Aa12345!');
  });
});
