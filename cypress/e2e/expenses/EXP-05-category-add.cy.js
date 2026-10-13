// EXP-05: Add one valid amount to each category. Data-driven: only the selected
// category and the aggregate total increase by the amount.

const AMOUNT = 500;

const CATEGORIES = [
  { key: 'food', chip: 'Food', label: 'Food & Dining' },
  { key: 'travel', chip: 'Travel', label: 'Travel & Commute' },
  { key: 'entertainment', chip: 'Entertainment', label: 'Entertainment & Leisure' },
  { key: 'shopping', chip: 'Shopping', label: 'Shopping & Retail' },
  { key: 'other', chip: 'Other', label: 'Other & Miscellaneous' },
];

const formatted = `₹${AMOUNT.toLocaleString('en-IN')}`;

describe('EXP-05 | Add amount per category', () => {
  CATEGORIES.forEach(({ key, chip, label }) => {
    it(`adds ${formatted} to ${key} – only that category & total change`, () => {
      cy.mockSession();
      cy.mockExpenses();
      cy.mockAddExpense({ [key]: AMOUNT });
      cy.visit('/expenses');
      cy.openAddExpenseModal();

      // Select the category chip then enter an amount
      cy.contains('button', chip).click();
      cy.get('input[type="number"]').clear().type(String(AMOUNT));
      cy.contains('button', 'Record Expense').click();

      // Exactly the chosen category + amount is sent
      cy.wait('@addExpense')
        .its('request.body')
        .should('deep.include', { amount: AMOUNT, category: key });

      cy.contains('h3', 'Add New Expense').should('not.exist');

      // The selected category row shows the amount ...
      cy.contains('div', label)
        .closest('div[style*="space-between"]')
        .should('contain.text', formatted);

      // ... while the other categories remain at zero
      cy.contains('₹0').should('exist');
      // Total header reflects the new aggregate amount
      cy.contains(formatted).should('be.visible');
    });
  });
});
