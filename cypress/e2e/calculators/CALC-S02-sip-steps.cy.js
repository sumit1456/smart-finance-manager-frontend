// CALC-S02 — SIP calculator step boundaries
// Monthly step 500 (500 / 1000), Rate step 0.5 (1 / 1.5), Tenure step 1 (1 / 2).
// Exercised through both the number input and the range slider.

const NUM = 'input[type="number"]';
const RANGE = 'input[type="range"]';

const inr = (v) => `₹${Number(v).toLocaleString('en-IN')}`;

function sip(P, rate, years) {
  const n = years * 12;
  const i = rate / 12 / 100;
  const invested = P * n;
  const maturity = i > 0 ? Math.round(P * ((Math.pow(1 + i, n) - 1) / i) * (1 + i)) : invested;
  return { invested, maturity, returns: Math.max(maturity - invested, 0) };
}

function expectSummary(P, rate, years) {
  const { invested, maturity, returns } = sip(P, rate, years);
  cy.contains('Total Invested').parent().should('contain.text', inr(invested));
  cy.contains('Estimated Returns').parent().should('contain.text', inr(returns));
  cy.contains('Total Expected Maturity Value').parent().should('contain.text', inr(maturity));
}

describe('CALC-S02 — SIP calculator step boundaries', () => {
  beforeEach(() => {
    cy.mockSession();
    cy.visit('/calculators/sip');
    cy.contains('SIP Wealth Calculator').should('be.visible');
  });

  it('declares the configured step values', () => {
    cy.get(NUM).eq(0).should('have.attr', 'step', '500');
    cy.get(NUM).eq(1).should('have.attr', 'step', '0.5');
    cy.get(NUM).eq(2).should('have.attr', 'step', '1');

    cy.get(RANGE).eq(0).should('have.attr', 'step', '500');
    cy.get(RANGE).eq(1).should('have.attr', 'step', '0.5');
    cy.get(RANGE).eq(2).should('have.attr', 'step', '1');
  });

  it('honours the monthly investment step via the number input (500 -> 1000)', () => {
    cy.setInputValue(NUM, 500, 0);
    cy.get(NUM).eq(0).should('have.value', '500');
    expectSummary(500, 12, 10);

    cy.setInputValue(NUM, 1000, 0);
    cy.get(NUM).eq(0).should('have.value', '1000');
    expectSummary(1000, 12, 10);
  });

  it('honours the monthly investment step via the slider', () => {
    cy.setInputValue(RANGE, 500, 0);
    cy.get(NUM).eq(0).should('have.value', '500');

    cy.setInputValue(RANGE, 1000, 0);
    cy.get(NUM).eq(0).should('have.value', '1000');
    expectSummary(1000, 12, 10);
  });

  it('honours the rate step via the number input (1 -> 1.5)', () => {
    cy.setInputValue(NUM, 1, 1);
    cy.get(NUM).eq(1).should('have.value', '1');

    cy.setInputValue(NUM, 1.5, 1);
    cy.get(NUM).eq(1).should('have.value', '1.5');
    expectSummary(5000, 1.5, 10);
  });

  it('honours the rate step via the slider (1 -> 1.5)', () => {
    cy.setInputValue(RANGE, 1, 1);
    cy.get(NUM).eq(1).should('have.value', '1');

    cy.setInputValue(RANGE, 1.5, 1);
    cy.get(NUM).eq(1).should('have.value', '1.5');
    expectSummary(5000, 1.5, 10);
  });

  it('honours the tenure step via the number input and slider (1 -> 2)', () => {
    cy.setInputValue(NUM, 1, 2);
    cy.get(NUM).eq(2).should('have.value', '1');

    cy.setInputValue(RANGE, 2, 2);
    cy.get(NUM).eq(2).should('have.value', '2');
    expectSummary(5000, 12, 2);
  });
});
