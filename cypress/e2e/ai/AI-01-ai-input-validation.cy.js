// AI-01 — AI assistant prompt validation
// Empty and whitespace-only prompts cannot be submitted; a valid prompt fires
// exactly one POST /api/ask_ai and renders the user message + AI response.

const AI_INPUT = 'input[placeholder*="Ask anything"]';
const sendButton = () => cy.contains('button', 'Send');

describe('AI-01 — AI assistant prompt validation', () => {
  beforeEach(() => {
    cy.mockSession();
    cy.mockExpenses({ food: 500 });
    cy.intercept('POST', '**/api/ask_ai', {
      statusCode: 200,
      body: { success: true, response: 'Advice received' },
    }).as('askAi');

    cy.visit('/expenses');
    cy.wait('@getExpenses');
    cy.contains('Gemini Financial Advisor').should('be.visible');
  });

  it('keeps Send disabled and issues no request for an empty prompt', () => {
    cy.get(AI_INPUT).should('have.value', '');
    sendButton().should('be.disabled');
    cy.get('@askAi.all').should('have.length', 0);
  });

  it('keeps Send disabled and issues no request for a whitespace-only prompt', () => {
    cy.get(AI_INPUT).type('   ');
    sendButton().should('be.disabled');
    cy.get('@askAi.all').should('have.length', 0);
  });

  it('submits a valid prompt exactly once and renders both messages', () => {
    const prompt = 'Analyze my current spending breakdown';

    cy.get(AI_INPUT).type(prompt);
    sendButton().should('be.enabled').click();

    cy.wait('@askAi').then(({ request }) => {
      expect(request.body).to.deep.include({ prompt });
      expect(request.body.expense_data).to.deep.include({ food: 500 });
    });

    cy.contains(prompt).should('be.visible');
    cy.contains('Advice received').should('be.visible');
    cy.get('@askAi.all').should('have.length', 1);
  });
});
