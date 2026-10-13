// EXP-09: Deduct from each allowed category with seeded balances. Only the
// selected category decreases and the total is recalculated. Selecting a
// category with a zero balance disables the deduct button.

const SEED = { food: 500, travel: 500, entertainment: 500, shopping: 500, other: 500 };

const CATEGORIES = [
  { key: 'food', label: 'Food & Dining' },
  { key: 'travel', label: 'Travel & Commute' },
  { key: 'entertainment', label: 'Entertainment & Leisure' },
  { key: 'shopping', label: 'Shopping & Retail' },
  { key: 'other', label: 'Other & Miscellaneous' },
];

describe('EXP-09 | Deduct per category', () => {
  CATEGORIES.forEach(({ key, label }) => {
    it(`deducts ₹100 from ${key} – only that category & total change`, () => {
      const after = { ...SEED, [key]: SEED[key] - 100 };

      cy.mockSession();
      cy.mockExpenses(SEED);
      cy.mockDeleteExpense(after, `Deducted ₹100 from ${key}.`);
      cy.visit('/expenses');
      cy.openDeleteExpenseModal();

      cy.selectDeductCategory(key);
      cy.get('input[type="number"]').clear().type('100');
      cy.contains('button', 'Deduct Amount').click();

      cy.wait('@deleteExpense')
        .its('request.body')
        .should('deep.include', { amount: 100, category: key });
      cy.contains('h3', 'Deduct / Refund Expense').should('not.exist');

      // Selected row decreased to ₹400
      cy.contains('div', label)
        .closest('div[style*="space-between"]')
        .should('contain.text', '₹400');

      // Every other category stays at ₹500
      CATEGORIES.filter((c) => c.key !== key).forEach((c) => {
        cy.contains('div', c.label)
          .closest('div[style*="space-between"]')
          .should('contain.text', '₹500');
      });

      // Aggregate total recalculated: 2500 - 100 = 2400
      cy.contains('₹2,400').should('be.visible');
    });
  });

  it('disables the deduct button for a zero-balance category', () => {
    cy.mockSession();
    cy.mockExpenses({ food: 100 }); // travel/entertainment/shopping/other are 0
    cy.visit('/expenses');
    cy.openDeleteExpenseModal();

    // Default category (food) has balance → enabled
    cy.contains('button', 'Deduct Amount').should('not.be.disabled');

    // Zero-balance category → disabled
    cy.selectDeductCategory('travel');
    cy.contains('button', 'Deduct Amount').should('be.disabled');

    // Selecting a funded category re-enables it
    cy.selectDeductCategory('food');
    cy.contains('button', 'Deduct Amount').should('not.be.disabled');
  });
});
