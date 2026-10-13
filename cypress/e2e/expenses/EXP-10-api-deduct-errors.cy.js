// EXP-10: Direct API – /api/expenses/delete error handling.
//   • invalid category            → controlled 400, no mutation
//   • non-numeric amount          → controlled 400, no mutation
//   • deduct with no record       → controlled 400 (skipped if the account has data)
//   • fractional amount           → int(float(x)) coercion gap (documented)
//
// Runs only when CYPRESS_testEmail / CYPRESS_testPassword are configured.

describe('EXP-10 | Direct API – deduct error handling', () => {
  it('deduct with no record returns a controlled error (skipped if data exists)', () => {
    cy.loginForApiTests().then((authed) => {
      if (!authed) {
        cy.log('SKIP: set CYPRESS_testEmail / CYPRESS_testPassword to run live API tests');
        return;
      }

      cy.apiGetExpenses().then((res) => {
        const hasRecords = res.body.total > 0 || res.body.expense_data.id != null;
        if (hasRecords) {
          cy.log('SKIP: test account already has expense records');
          return;
        }

        cy.apiDeleteExpense(1, 'food').then((del) => {
          expect(del.status).to.eq(400);
          expect(del.body.success).to.eq(false);
          expect(del.body.error).to.match(/no expense records/i);
        });
      });
    });
  });

  it('rejects invalid category and non-numeric amount without mutation', () => {
    cy.loginForApiTests().then((authed) => {
      if (!authed) {
        cy.log('SKIP: set CYPRESS_testEmail / CYPRESS_testPassword to run live API tests');
        return;
      }

      cy.apiGetExpenses().then((before) => {
        const beforeTotal = before.body.total;
        const beforeId = before.body.expense_data.id;

        cy.apiDeleteExpense(1, 'bogus').then((res) => {
          expect(res.status, 'invalid category').to.eq(400);
          expect(res.body.success, 'invalid category').to.eq(false);
          expect(res.body.error, 'invalid category').to.be.a('string');
          expect(res.body.error.length, 'invalid category').to.be.greaterThan(0);
        });

        cy.apiDeleteExpense('abc', 'food').then((res) => {
          expect(res.status, 'non-numeric amount').to.eq(400);
          expect(res.body.success, 'non-numeric amount').to.eq(false);
        });

        cy.apiGetExpenses().then((after) => {
          expect(after.body.total).to.eq(beforeTotal);
          expect(after.body.expense_data.id).to.eq(beforeId);
        });
      });
    });
  });

  it('fractional deduct amount is silently coerced (documented gap)', () => {
    cy.loginForApiTests().then((authed) => {
      if (!authed) {
        cy.log('SKIP: set CYPRESS_testEmail / CYPRESS_testPassword to run live API tests');
        return;
      }

      // Seed a balance so the deduction can succeed
      cy.apiAddExpense(10, 'other').then(() => {
        cy.apiGetExpenses().then((before) => {
          const beforeOther = before.body.expense_data.other;

          cy.apiDeleteExpense(1.5, 'other').then((res) => {
            expect(res.status).to.eq(200);
            expect(res.body.success).to.eq(true);

            cy.apiGetExpenses().then((after) => {
              // int(float(1.5)) === 1 → the deduction is truncated, never fractional
              expect(beforeOther - after.body.expense_data.other).to.eq(1);
              cy.log('GAP: fractional deduct coerced via int(float(amount))');
            });
          });
        });
      });
    });
  });
});
