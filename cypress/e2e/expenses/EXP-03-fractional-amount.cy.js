// EXP-03: Fractional amount (1.5).
//   UI  – the native `step="1"` constraint blocks submission before any request.
//   API – backend does int(float(amount)); 1.5 is silently truncated to 1
//         (gap check). The API group only runs when test credentials are set.

const API = Cypress.env('apiUrl') || 'http://localhost:8000';

describe('EXP-03 | Fractional amount (1.5)', () => {
  context('UI', () => {
    beforeEach(() => {
      cy.mockSession();
      cy.mockExpenses();
      cy.visit('/expenses');
      cy.openAddExpenseModal();
    });

    it('step validation prevents submitting 1.5 (no API request)', () => {
      cy.intercept('POST', '**/api/expenses/add').as('addExpense');

      cy.fillAmount('1.5');
      cy.contains('button', 'Record Expense').click();

      cy.get('input[type="number"]').then(($input) => {
        expect($input[0].value).to.eq('1.5');
        expect($input[0].validity.stepMismatch).to.eq(true);
        expect($input[0].validity.valid).to.eq(false);
      });

      cy.get('@addExpense.all').should('have.length', 0);
      cy.contains('h3', 'Add New Expense').should('be.visible');
    });
  });

  context('Direct API (requires live backend + CYPRESS_testEmail/testPassword)', () => {
    it('backend truncates a fractional amount instead of rejecting it', () => {
      cy.loginForApiTests().then((authed) => {
        if (!authed) {
          cy.log('SKIP: no test credentials configured for live API tests');
          return;
        }

        cy.request({
          method: 'GET',
          url: `${API}/api/expenses`,
          failOnStatusCode: false,
          credentials: 'include',
        })
          .its('body.expense_data.food')
          .then((beforeFood) => {
            cy.request({
              method: 'POST',
              url: `${API}/api/expenses/add`,
              body: { amount: 1.5, category: 'food' },
              failOnStatusCode: false,
              credentials: 'include',
            }).then((res) => {
              expect(res.status).to.eq(200);
              expect(res.body.success).to.eq(true);
              // int(float(1.5)) === 1 → fractional input is silently truncated
              expect(res.body.expense_data.food - beforeFood).to.eq(1);
              expect(Number.isInteger(res.body.expense_data.food)).to.eq(true);
            });
          });
      });
    });
  });
});
