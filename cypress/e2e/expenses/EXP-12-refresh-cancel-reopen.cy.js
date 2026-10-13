// EXP-12: Refresh / cancel / reopen behaviour.
//   • Persisted totals reload after add and after deduct.
//   • Cancelling a modal (Escape) sends no mutation.
//   • Reopening after a successful save resets the modal as designed.

const FOOD_SELECTED_BORDER = 'rgb(255, 159, 67)'; // CATEGORY_CONFIG.food.color (#ff9f43)

describe('EXP-12 | Refresh / cancel / reopen', () => {
  beforeEach(() => cy.mockSession());

  it('persisted total reloads after an add', () => {
    cy.mockExpenses(); // empty on first load
    cy.mockAddExpense({ food: 500 });
    cy.visit('/expenses');
    cy.openAddExpenseModal();

    cy.get('input[type="number"]').clear().type('500');
    cy.contains('button', 'Record Expense').click();
    cy.wait('@addExpense');
    cy.contains('₹500').should('be.visible'); // in-session update

    // Server now reports the persisted total
    cy.mockExpenses({ food: 500 });
    cy.reload();
    cy.contains('₹500').should('be.visible');
    cy.get('input[type="number"]').should('not.exist');
  });

  it('persisted total reloads after a deduct', () => {
    cy.mockExpenses({ food: 500 });
    cy.mockDeleteExpense({ food: 0 });
    cy.visit('/expenses');
    cy.openDeleteExpenseModal();

    cy.get('input[type="number"]').clear().type('500');
    cy.contains('button', 'Deduct Amount').click();
    cy.wait('@deleteExpense');
    cy.contains('₹500').should('not.exist'); // balance cleared in-session

    cy.mockExpenses({ food: 0 });
    cy.reload();
    cy.contains('₹500').should('not.exist');
    cy.contains('₹0').should('exist');
  });

  it('cancelling add and deduct modals sends no mutation', () => {
    cy.mockExpenses({ food: 500 });
    cy.visit('/expenses');
    cy.intercept('POST', '**/api/expenses/add').as('addExpense');
    cy.intercept('POST', '**/api/expenses/delete').as('deleteExpense');

    // Add modal
    cy.openAddExpenseModal();
    cy.get('input[type="number"]').clear().type('100');
    cy.cancelModal();
    cy.contains('h3', 'Add New Expense').should('not.exist');
    cy.get('@addExpense.all').should('have.length', 0);

    // Deduct modal
    cy.openDeleteExpenseModal();
    cy.get('input[type="number"]').clear().type('100');
    cy.cancelModal();
    cy.contains('h3', 'Deduct / Refund Expense').should('not.exist');
    cy.get('@deleteExpense.all').should('have.length', 0);
  });

  it('reopening the add modal after a successful save resets amount and category', () => {
    cy.mockExpenses({ food: 500 });
    cy.mockAddExpense({ travel: 500 });
    cy.visit('/expenses');
    cy.openAddExpenseModal();

    cy.contains('button', 'Travel').click();
    cy.get('input[type="number"]').clear().type('500');
    cy.contains('button', 'Record Expense').click();
    cy.wait('@addExpense');
    cy.contains('h3', 'Add New Expense').should('not.exist');

    // Reopen → amount cleared, default category restored to Food
    cy.openAddExpenseModal();
    cy.get('input[type="number"]').should('have.value', '');
    cy.contains('button', 'Food').should('have.css', 'border-color', FOOD_SELECTED_BORDER);
  });

  it('reopening the deduct modal after a successful save clears the amount', () => {
    cy.mockExpenses({ food: 500 });
    cy.mockDeleteExpense({ food: 400 });
    cy.visit('/expenses');
    cy.openDeleteExpenseModal();

    cy.get('input[type="number"]').clear().type('100');
    cy.contains('button', 'Deduct Amount').click();
    cy.wait('@deleteExpense');
    cy.contains('h3', 'Deduct / Refund Expense').should('not.exist');

    // Reopen → amount cleared (category intentionally persists by design)
    cy.openDeleteExpenseModal();
    cy.get('input[type="number"]').should('have.value', '');
  });
});
