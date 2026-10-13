// EXP-06: Quick-add presets (100, 250, 500, 1000, 2500, 5000).
// Clicking a preset fills the amount input; a single submit saves it; the modal
// resets (amount cleared, category back to the default) when reopened.

const PRESETS = [100, 250, 500, 1000, 2500, 5000];

const FOOD_SELECTED_BORDER = 'rgb(255, 159, 67)'; // CATEGORY_CONFIG.food.color (#ff9f43)

describe('EXP-06 | Quick-add presets', () => {
  beforeEach(() => {
    cy.mockSession();
    cy.mockExpenses();
    cy.visit('/expenses');
  });

  PRESETS.forEach((value) => {
    it(`preset +₹${value}: fills input, saves once, resets on reopen`, () => {
      cy.mockAddExpense({ food: value }, `Added ₹${value.toLocaleString('en-IN')}.`);
      cy.openAddExpenseModal();

      // Clicking the preset fills the input
      cy.contains('button', `+₹${value}`).click();
      cy.get('input[type="number"]').should('have.value', String(value));

      // A single submit saves exactly the preset amount
      cy.contains('button', 'Record Expense').click();
      cy.wait('@addExpense')
        .its('request.body')
        .should('deep.include', { amount: value, category: 'food' });
      cy.get('@addExpense.all').should('have.length', 1);
      cy.contains('h3', 'Add New Expense').should('not.exist');

      // Reopening resets the modal: amount cleared, default category restored
      cy.openAddExpenseModal();
      cy.get('input[type="number"]').should('have.value', '');
      cy.contains('button', 'Food').should('have.css', 'border-color', FOOD_SELECTED_BORDER);
    });
  });
});
