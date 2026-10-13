// EXP-07: Direct API – /api/expenses/add rejects unsupported categories and
// non-numeric / missing / zero / negative amounts. A validation response is
// returned and no new snapshot is written (total unchanged).
//
// Runs only when CYPRESS_testEmail / CYPRESS_testPassword are configured.

const API = Cypress.env('apiUrl') || 'http://localhost:8000';

describe('EXP-07 | Direct API – add validations', () => {
  const INVALID_CASES = [
    { label: 'unsupported category', body: { amount: 100, category: 'crypto' } },
    { label: 'non-numeric amount', body: { amount: 'abc', category: 'food' } },
    { label: 'missing amount', body: { category: 'food' } },
    { label: 'zero amount', body: { amount: 0, category: 'food' } },
    { label: 'negative amount', body: { amount: -5, category: 'food' } },
  ];

  it('rejects invalid payloads with a validation response and no mutation', () => {
    cy.loginForApiTests().then((authed) => {
      if (!authed) {
        cy.log('SKIP: set CYPRESS_testEmail / CYPRESS_testPassword to run live API tests');
        return;
      }

      cy.apiGetExpenses().then((before) => {
        const beforeTotal = before.body.total;
        const beforeId = before.body.expense_data.id;

        INVALID_CASES.forEach(({ label, body }) => {
          cy.request({
            method: 'POST',
            url: `${API}/api/expenses/add`,
            body,
            failOnStatusCode: false,
            credentials: 'include',
          }).then((res) => {
            expect(res.status, label).to.eq(400);
            expect(res.body.success, label).to.eq(false);
            expect(res.body.error, label).to.be.a('string');
            expect(res.body.error.length, label).to.be.greaterThan(0);
          });
        });

        // No new snapshot was written and the total is unchanged
        cy.apiGetExpenses().then((after) => {
          expect(after.body.total).to.eq(beforeTotal);
          expect(after.body.expense_data.id).to.eq(beforeId);
        });
      });
    });
  });
});
