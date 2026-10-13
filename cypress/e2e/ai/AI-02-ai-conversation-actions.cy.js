// AI-02 — AI assistant conversation actions
// Suggestion chips fill (without auto-submitting), chat clears, responses copy,
// and a second submit is blocked while a request is in flight.

const AI_INPUT = 'input[placeholder*="Ask anything"]';
const sendButton = () => cy.contains('button', 'Send');

const ask = (prompt) => {
  cy.get(AI_INPUT).clear().type(prompt);
  sendButton().click();
};

describe('AI-02 — AI assistant conversation actions', () => {
  beforeEach(() => {
    cy.mockSession();
    cy.mockExpenses({ food: 500 });
    cy.visit('/expenses');
    cy.wait('@getExpenses');
    cy.contains('Gemini Financial Advisor').should('be.visible');
  });

  it('fills the input from a suggestion chip without auto-submitting', () => {
    cy.intercept('POST', '**/api/ask_ai', {
      statusCode: 200,
      body: { success: true, response: 'Advice received' },
    }).as('askAi');

    const suggestion = 'How can I save 20% on my highest expense?';
    cy.contains('button', suggestion).click();

    cy.get(AI_INPUT).should('have.value', suggestion);
    cy.get('body').should('not.contain.text', 'Advice received');
    cy.get('@askAi.all').should('have.length', 0);
  });

  it('clears the conversation', () => {
    cy.intercept('POST', '**/api/ask_ai', {
      statusCode: 200,
      body: { success: true, response: 'Clear me away' },
    }).as('askAi');

    ask('How much did I spend?');
    cy.wait('@askAi');

    cy.contains('How much did I spend?').should('be.visible');
    cy.contains('Clear me away').should('be.visible');

    cy.contains('button', 'Clear chat').click();

    cy.contains('How much did I spend?').should('not.exist');
    cy.contains('Clear me away').should('not.exist');
    cy.contains('button', 'Clear chat').should('not.exist');
  });

  it('copies an AI response to the clipboard', () => {
    const response = 'Copyable advice';

    cy.window().then((win) => {
      if (!win.navigator.clipboard) {
        Object.defineProperty(win.navigator, 'clipboard', { value: {}, configurable: true });
      }
      cy.stub(win.navigator.clipboard, 'writeText').as('writeText').resolves();
    });

    cy.intercept('POST', '**/api/ask_ai', {
      statusCode: 200,
      body: { success: true, response },
    }).as('askAi');

    ask('Give me advice');
    cy.wait('@askAi');

    cy.contains(response).should('be.visible');
    cy.get('button[title="Copy"]').click();

    cy.get('@writeText').should('have.been.calledWith', response);
    cy.get('button[title="Copy"]').should('contain.text', 'Copied');
  });

  it('blocks a second submit while the first request is still loading', () => {
    cy.intercept('POST', '**/api/ask_ai', {
      delay: 900,
      statusCode: 200,
      body: { success: true, response: 'Delayed advice' },
    }).as('askAi');

    ask('Analyze slowly');

    cy.contains('Analyzing your finances…').should('be.visible');
    cy.get(AI_INPUT).should('be.disabled');
    sendButton().should('be.disabled');
    cy.get('@askAi.all').should('have.length', 1);

    cy.wait('@askAi');
    cy.contains('Delayed advice').should('be.visible');
    cy.get('@askAi.all').should('have.length', 1);
  });
});
