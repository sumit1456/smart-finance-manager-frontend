// CALC-S01 — SIP calculator boundaries (min / max)
// Monthly: 500 .. 100000, Rate: 1 .. 30 %, Tenure: 1 .. 40 years.
// Independently recomputes the SIP maturity formula and compares it to the UI.

const NUM = 'input[type="number"]';
const RANGE = 'input[type="range"]';

const inr = (v) => `₹${Number(v).toLocaleString('en-IN')}`;

// M = P * [ (1 + i)^n - 1 ] / i * (1 + i);  i = rate/12/100; n = years*12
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

function setControls(P, rate, years) {
  cy.setInputValue(NUM, P, 0);
  cy.setInputValue(NUM, rate, 1);
  cy.setInputValue(NUM, years, 2);
}

describe('CALC-S01 — SIP calculator boundaries', () => {
  beforeEach(() => {
    cy.mockSession();
    cy.visit('/calculators/sip');
    cy.contains('SIP Wealth Calculator').should('be.visible');
  });

  it('exposes the configured min / max on both the number and range inputs', () => {
    cy.get(NUM).eq(0).should('have.attr', 'min', '500').and('have.attr', 'max', '100000');
    cy.get(NUM).eq(1).should('have.attr', 'min', '1').and('have.attr', 'max', '30');
    cy.get(NUM).eq(2).should('have.attr', 'min', '1').and('have.attr', 'max', '40');

    cy.get(RANGE).eq(0).should('have.attr', 'min', '500').and('have.attr', 'max', '100000');
    cy.get(RANGE).eq(1).should('have.attr', 'min', '1').and('have.attr', 'max', '30');
    cy.get(RANGE).eq(2).should('have.attr', 'min', '1').and('have.attr', 'max', '40');
  });

  it('accepts every lower boundary and matches the formula', () => {
    setControls(500, 1, 1);

    cy.get(NUM).eq(0).should('have.value', '500');
    cy.get(NUM).eq(1).should('have.value', '1');
    cy.get(NUM).eq(2).should('have.value', '1');

    expectSummary(500, 1, 1);
    cy.get('body').should('not.contain.text', 'NaN');
  });

  it('accepts every upper boundary and matches the formula', () => {
    setControls(100000, 30, 40);

    cy.get(NUM).eq(0).should('have.value', '100000');
    cy.get(NUM).eq(1).should('have.value', '30');
    cy.get(NUM).eq(2).should('have.value', '40');

    expectSummary(100000, 30, 40);
    cy.get('body').should('not.contain.text', 'NaN').and('not.contain.text', 'undefined');
  });

  it('drives the same values through the range sliders at the boundaries', () => {
    cy.setInputValue(RANGE, 100000, 0);
    cy.setInputValue(RANGE, 30, 1);
    cy.setInputValue(RANGE, 40, 2);

    cy.get(NUM).eq(0).should('have.value', '100000');
    cy.get(NUM).eq(1).should('have.value', '30');
    cy.get(NUM).eq(2).should('have.value', '40');

    expectSummary(100000, 30, 40);
  });
});
