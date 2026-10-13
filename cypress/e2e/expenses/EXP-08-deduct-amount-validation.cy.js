// EXP-08: Deduct / Refund amount boundary on the Deduct modal.
// Empty / zero / negative and over-balance are rejected; deducting 1 from a
// balance of 1 and deducting the exact available balance succeed.

describe('EXP-08 | Deduct – amount validation', () => {
  const REJECTED = [
    { label: 'empty', seed: { food: 100 }, value: null, reason: 'valueMissing' },
    { label: 'zero', seed: { food: 100 }, value: '0', reason: 'rangeUnderflow' },
    { label: 'negative (-1)', seed: { food: 100 }, value: '-1', reason: 'rangeUnderflow' },
    // 101 exceeds the max attribute (current available = 100)
    { label: 'available + 1 (101 of 100)', seed: { food: 100 }, value: '101', reason: 'rangeOverflow' },
  ];

  REJECTED.forEach(({ label, seed, value, reason }) => {
    it(`rejects ${label} → no mutation, modal stays open`, () => {
      cy.mockSession();
      cy.mockExpenses(seed);
      cy.visit('/expenses');
      cy.openDeleteExpenseModal();
      cy.intercept('POST', '**/api/expenses/delete').as('deleteExpense');

      if (value !== null) {
        if (value.startsWith('-')) {
          cy.fillAmount(value);
        } else {
          cy.get('input[type="number"]').clear().type(value);
        }
      }
      cy.contains('button', 'Deduct Amount').click();

      cy.get('input[type="number"]').then(($input) => {
        expect($input[0].validity.valid).to.eq(false);
        expect($input[0].validity[reason]).to.eq(true);
      });

      cy.get('@deleteExpense.all').should('have.length', 0);
      cy.contains('h3', 'Deduct / Refund Expense').should('be.visible');
    });
  });

  it('over-balance guard shows client error and sends nothing', () => {
    cy.mockSession();
    cy.mockExpenses({ food: 100 });
    cy.visit('/expenses');
    cy.openDeleteExpenseModal();
    cy.intercept('POST', '**/api/expenses/delete').as('deleteExpense');

    // Programmatic submit bypasses the native `max` so React's own guard runs
    cy.fillAmount('101');
    cy.get('form').submit();

    cy.contains(/cannot deduct ₹101/i).should('be.visible');
    cy.get('@deleteExpense.all').should('have.length', 0);
    cy.contains('h3', 'Deduct / Refund Expense').should('be.visible');
  });

  it('deducts 1 from a balance of exactly 1', () => {
    cy.mockSession();
    cy.mockExpenses({ other: 1 });
    cy.mockDeleteExpense({ other: 0 }, 'Deducted ₹1 from Other.');
    cy.visit('/expenses');
    cy.openDeleteExpenseModal();

    cy.selectDeductCategory('other');
    cy.get('input[type="number"]').clear().type('1');
    cy.contains('button', 'Deduct Amount').click();

    cy.wait('@deleteExpense')
      .its('request.body')
      .should('deep.include', { amount: 1, category: 'other' });
    cy.contains('h3', 'Deduct / Refund Expense').should('not.exist');
  });

  it('deducts the exact available balance', () => {
    cy.mockSession();
    cy.mockExpenses({ food: 100 });
    cy.mockDeleteExpense({ food: 0 }, 'Deducted ₹100 from Food.');
    cy.visit('/expenses');
    cy.openDeleteExpenseModal();

    cy.get('input[type="number"]').clear().type('100');
    cy.contains('button', 'Deduct Amount').click();

    cy.wait('@deleteExpense')
      .its('request.body')
      .should('deep.include', { amount: 100, category: 'food' });
    cy.contains('h3', 'Deduct / Refund Expense').should('not.exist');
  });
});
