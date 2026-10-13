// EXP-11: Session isolation.
//   • Requests without a session return 401 (list / add / delete).
//   • User B cannot read or mutate User A's records.
//
// The isolation test needs two accounts:
//   CYPRESS_testEmail / CYPRESS_testPassword    → user A
//   CYPRESS_test2Email / CYPRESS_test2Password  → user B

const API = Cypress.env('apiUrl') || 'http://localhost:8000';

describe('EXP-11 | Session isolation', () => {
  it('requests without a session return 401', () => {
    cy.clearCookies();

    cy.request({ method: 'GET', url: `${API}/api/expenses`, failOnStatusCode: false, credentials: 'include' })
      .its('status')
      .should('eq', 401);

    cy.request({
      method: 'POST',
      url: `${API}/api/expenses/add`,
      body: { amount: 1, category: 'food' },
      failOnStatusCode: false,
      credentials: 'include',
    })
      .its('status')
      .should('eq', 401);

    cy.request({
      method: 'POST',
      url: `${API}/api/expenses/delete`,
      body: { amount: 1, category: 'food' },
      failOnStatusCode: false,
      credentials: 'include',
    })
      .its('status')
      .should('eq', 401);
  });

  it('user B cannot read or mutate user A records', () => {
    const aEmail = Cypress.env('testEmail');
    const aPass = Cypress.env('testPassword');
    const bEmail = Cypress.env('test2Email');
    const bPass = Cypress.env('test2Password');

    if (!aEmail || !aPass || !bEmail || !bPass) {
      cy.log('SKIP: set CYPRESS_testEmail/testPassword and CYPRESS_test2Email/test2Password');
      return;
    }

    cy.clearCookies();
    cy.apiLogin(aEmail, aPass).then((ok) => {
      expect(ok, 'user A login').to.eq(true);

      // A writes a marker expense
      cy.apiAddExpense(7, 'other').then(() => {
        cy.apiGetExpenses().then((aRes) => {
          const aTotal = aRes.body.total;
          const aId = aRes.body.expense_data.id;

          // Switch to user B
          cy.clearCookies();
          cy.apiLogin(bEmail, bPass).then((okB) => {
            expect(okB, 'user B login').to.eq(true);

            cy.apiGetExpenses().then((bRes) => {
              // B reads its own snapshot, never A's row
              expect(bRes.body.expense_data.id, 'B sees its own record').not.to.eq(aId);

              // B attempts to mutate (result is B's own ledger)
              cy.apiDeleteExpense(7, 'other').then(() => {
                // Back to A — A's data must be untouched by B
                cy.clearCookies();
                cy.apiLogin(aEmail, aPass).then((okA) => {
                  expect(okA, 'user A re-login').to.eq(true);
                  cy.apiGetExpenses().then((aAfter) => {
                    expect(aAfter.body.total, "A's total unchanged").to.eq(aTotal);
                    expect(aAfter.body.expense_data.id, "A's snapshot unchanged").to.eq(aId);
                  });
                });
              });
            });
          });
        });
      });
    });
  });
});
