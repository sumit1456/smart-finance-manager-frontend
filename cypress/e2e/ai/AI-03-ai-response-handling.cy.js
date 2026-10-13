// AI-03 — AI assistant response handling
// Success (plain + structured) and failure (400 / 500 / 504 / network) paths.
// The loading state must always clear and failures must render a controlled
// error bubble rather than a false success.

const AI_INPUT = 'input[placeholder*="Ask anything"]';
const sendButton = () => cy.contains('button', 'Send');

const ask = (prompt) => {
  cy.get(AI_INPUT).clear().type(prompt);
  sendButton().click();
};

describe('AI-03 — AI assistant response handling', () => {
  beforeEach(() => {
    cy.mockSession();
    cy.mockExpenses({ food: 500 });
    cy.visit('/expenses');
    cy.wait('@getExpenses');
    cy.contains('Gemini Financial Advisor').should('be.visible');
  });

  it('renders a plain-text success response', () => {
    cy.intercept('POST', '**/api/ask_ai', {
      statusCode: 200,
      body: { success: true, response: 'Plain advice: spend less on dining.' },
    }).as('askAi');

    ask('Plain question');
    cy.wait('@askAi');

    cy.contains('Plain advice: spend less on dining.').should('be.visible');
    cy.contains('Analyzing your finances…').should('not.exist');
    cy.get(AI_INPUT).should('not.be.disabled');
  });

  it('renders the structured success response sections', () => {
    cy.intercept('POST', '**/api/ask_ai', {
      statusCode: 200,
      body: {
        success: true,
        response: 'Raw text that should not be shown',
        structured: {
          risk_level: 'Low',
          summary: 'Your spending looks healthy.',
          spending_assessment: 'Food dominates but stays within budget.',
          actionable_tips: [
            {
              title: 'Trim dining',
              category: 'Food',
              advice: 'Cook two more meals at home each week.',
              estimated_monthly_savings: '₹1,200/mo',
            },
          ],
          key_takeaways: ['Keep food under 40%', 'Build a 3-month buffer'],
        },
      },
    }).as('askAi');

    ask('Structured question');
    cy.wait('@askAi');

    cy.contains('Low Risk').should('be.visible');
    cy.contains('Summary').should('be.visible');
    cy.contains('Your spending looks healthy.').should('be.visible');
    cy.contains('Spending Assessment').should('be.visible');
    cy.contains('Food dominates but stays within budget.').should('be.visible');
    cy.contains('Action Steps').should('be.visible');
    cy.contains('1. Trim dining').should('be.visible');
    cy.contains('₹1,200/mo').should('be.visible');
    cy.contains('Key Takeaways').should('be.visible');
    cy.contains('Keep food under 40%').should('be.visible');
  });

  it('shows a controlled message when the API returns success:false', () => {
    cy.intercept('POST', '**/api/ask_ai', {
      statusCode: 200,
      body: { success: false, response: '' },
    }).as('askAi');

    ask('No key configured');
    cy.wait('@askAi');

    cy.contains('Unable to generate advice at this moment').should('be.visible');
    cy.contains('Analyzing your finances…').should('not.exist');
    cy.get(AI_INPUT).should('not.be.disabled');
  });

  const errorCases = [
    { name: '400', statusCode: 400, error: 'Bad request' },
    { name: '500', statusCode: 500, error: 'Server error' },
    { name: '504 timeout', statusCode: 504, error: 'Gateway timeout' },
  ];

  errorCases.forEach(({ name, statusCode, error }) => {
    it(`renders a controlled error on ${name} and clears loading`, () => {
      cy.intercept('POST', '**/api/ask_ai', {
        statusCode,
        body: { success: false, error },
      }).as('askAi');

      ask(`Trigger ${name}`);
      cy.wait('@askAi');

      cy.contains(`Error: ${error}`).should('be.visible');
      cy.contains('Analyzing your finances…').should('not.exist');
      cy.get(AI_INPUT).should('not.be.disabled');
      sendButton().should('contain.text', 'Send');
    });
  });

  it('renders a controlled error on a network failure and clears loading', () => {
    cy.intercept('POST', '**/api/ask_ai', { forceNetworkError: true }).as('askAi');

    ask('Trigger network failure');
    cy.wait('@askAi');

    cy.contains('Error:').should('be.visible');
    cy.contains('Analyzing your finances…').should('not.exist');
    cy.get(AI_INPUT).should('not.be.disabled');
  });
});
