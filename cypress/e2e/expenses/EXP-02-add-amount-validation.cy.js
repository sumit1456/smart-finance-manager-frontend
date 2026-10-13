// EXP-02: Amount boundary validation on the Add Expense modal.
// Empty / zero / negative are rejected (native constraint validation blocks the
// submit). Positive integer boundary values 1 and 2 are accepted.

const REJECTED = [
  { label: 'empty', value: null, reason: 'valueMissing' },
  { label: 'zero', value: '0', reason: 'rangeUnderflow' },
  { label: 'negative (-1)', value: '-1', reason: 'rangeUnderflow' },
];

describe('EXP-02 | Add Expense – amount validation', () => {
  beforeEach(() => {
    cy.mockSession();
    cy.mockExpenses();
    cy.visit('/expenses');
    cy.openAddExpenseModal();
  });

  REJECTED.forEach(({ label, value, reason }) => {
    it(`rejects ${label} → no API request, modal stays open`, () => {
      cy.intercept('POST', '**/api/expenses/add').as('addExpense');

      if (value !== null) {
        // '-1' is set via the native setter; plain digits type reliably.
        if (value.startsWith('-')) {
          cy.fillAmount(value);
        } else {
          cy.get('input[type="number"]').clear().type(value);
        }
      }
      cy.contains('button', 'Record Expense').click();

      cy.get('input[type="number"]').then(($input) => {
        expect($input[0].validity.valid).to.eq(false);
        expect($input[0].validity[reason]).to.eq(true);
      });

      cy.get('@addExpense.all').should('have.length', 0);
      cy.contains('h3', 'Add New Expense').should('be.visible');
    });
  });

  [1, 2].forEach((value) => {
    it(`accepts positive integer boundary value ${value}`, () => {
      cy.mockAddExpense({ food: value });
      cy.get('input[type="number"]').clear().type(String(value));
      cy.contains('button', 'Record Expense').click();

      cy.wait('@addExpense')
        .its('request.body')
        .should('deep.include', { amount: value, category: 'food' });

      // Successful save closes the modal
      cy.contains('h3', 'Add New Expense').should('not.exist');
    });
  });
});
