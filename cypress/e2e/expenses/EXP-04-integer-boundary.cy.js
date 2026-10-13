// EXP-04: Amount near the supported database integer limit and one above.
//   UI  – near-limit value is accepted and sent as an integer; an overflow
//         response produces a controlled error and leaves the total intact.
//   API – the real DB enforces the boundary (MySQL signed INT max = 2147483647).
//         The API group only runs when test credentials are set.

const API = Cypress.env('apiUrl') || 'http://localhost:8000';

// MySQL signed INT upper bound (the deployed schema uses db.Integer).
const MAX_INT32 = 2147483647;
const ABOVE_MAX = MAX_INT32 + 1;

describe('EXP-04 | Add Expense – integer boundary / overflow', () => {
  context('UI', () => {
    beforeEach(() => {
      cy.mockSession();
      cy.mockExpenses();
      cy.visit('/expenses');
      cy.openAddExpenseModal();
    });

    it(`accepts near-limit amount ${MAX_INT32} and sends an integer`, () => {
      cy.mockAddExpense({ food: MAX_INT32 });

      cy.get('input[type="number"]').clear().type(String(MAX_INT32));
      cy.contains('button', 'Record Expense').click();

      cy.wait('@addExpense')
        .its('request.body')
        .should('deep.include', { amount: MAX_INT32, category: 'food' });

      cy.contains('h3', 'Add New Expense').should('not.exist');
      cy.contains(`₹${MAX_INT32.toLocaleString('en-IN')}`).should('be.visible');
    });

    it(`overflow (${ABOVE_MAX}) shows controlled error and keeps total intact`, () => {
      cy.intercept('POST', '**/api/expenses/add', {
        statusCode: 400,
        body: { success: false, error: 'Amount exceeds the supported range.' },
      }).as('addExpense');

      cy.get('input[type="number"]').clear().type(String(ABOVE_MAX));
      cy.contains('button', 'Record Expense').click();

      cy.wait('@addExpense').its('response.statusCode').should('eq', 400);

      // Controlled failure surfaced to the user, modal stays open
      cy.contains('Amount exceeds the supported range.').should('be.visible');
      cy.contains('h3', 'Add New Expense').should('be.visible');

      // Total was not corrupted by the failed write
      cy.contains('₹0').should('exist');
      cy.contains(`₹${ABOVE_MAX.toLocaleString('en-IN')}`).should('not.exist');
    });
  });

  context('Direct API (requires live backend + CYPRESS_testEmail/testPassword)', () => {
    it('near-limit succeeds, one above fails without corrupting the total', () => {
      cy.loginForApiTests().then((authed) => {
        if (!authed) {
          cy.log('SKIP: no test credentials configured for live API tests');
          return;
        }

        cy.request({
          method: 'POST',
          url: `${API}/api/expenses/add`,
          body: { amount: MAX_INT32, category: 'food' },
          failOnStatusCode: false,
          credentials: 'include',
        }).then((res) => {
          expect(res.status).to.eq(200);
          expect(res.body.success).to.eq(true);
          cy.log(`Recorded boundary: MySQL signed INT max = ${MAX_INT32}`);
        });

        cy.request({
          method: 'GET',
          url: `${API}/api/expenses`,
          failOnStatusCode: false,
          credentials: 'include',
        })
          .its('body.total')
          .then((totalAfterNearLimit) => {
            cy.request({
              method: 'POST',
              url: `${API}/api/expenses/add`,
              body: { amount: ABOVE_MAX, category: 'food' },
              failOnStatusCode: false,
              credentials: 'include',
            }).then((res) => {
              // Controlled failure (not an unhandled crash)
              expect([400, 500]).to.include(res.status);
              expect(res.body.success).to.eq(false);

              // Total is unchanged — no partial/corrupted write
              cy.request({
                method: 'GET',
                url: `${API}/api/expenses`,
                failOnStatusCode: false,
                credentials: 'include',
              })
                .its('body.total')
                .should('eq', totalAfterNearLimit);
            });
          });
      });
    });
  });
});
