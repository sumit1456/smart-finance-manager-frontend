// CALC-S03 — SIP calculator invalid input handling
// Below min, above max, blank, off-step decimals and non-numeric input must
// never yield NaN — values are clamped (or, for off-step, retained verbatim)
// and the summary keeps rendering real numbers.

const NUM = 'input[type="number"]';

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

describe('CALC-S03 — SIP calculator invalid input handling', () => {
  beforeEach(() => {
    cy.mockSession();
    cy.visit('/calculators/sip');
    cy.contains('SIP Wealth Calculator').should('be.visible');
  });

  it('clamps a monthly investment below the minimum up to 500', () => {
    cy.setInputValue(NUM, 100, 0);
    cy.get(NUM).eq(0).should('have.value', '500');
    expectSummary(500, 12, 10);
  });

  it('clamps a monthly investment above the maximum down to 100000', () => {
    cy.setInputValue(NUM, 200000, 0);
    cy.get(NUM).eq(0).should('have.value', '100000');
    expectSummary(100000, 12, 10);
  });

  it('clamps a rate below the minimum up to 1', () => {
    cy.setInputValue(NUM, 0.5, 1);
    cy.get(NUM).eq(1).should('have.value', '1');
    expectSummary(5000, 1, 10);
  });

  it('treats a blank value as the minimum (no NaN)', () => {
    cy.setInputValue(NUM, '', 0);
    cy.get(NUM).eq(0).should('have.value', '500');
    cy.get('body').should('not.contain.text', 'NaN').and('not.contain.text', 'undefined');
    expectSummary(500, 12, 10);
  });

  it('sanitises non-numeric input and clamps to the minimum (no NaN)', () => {
    cy.setInputValue(NUM, 'abc', 0);
    cy.get(NUM).eq(0).should('have.value', '500');
    cy.get('body').should('not.contain.text', 'NaN').and('not.contain.text', 'undefined');
    expectSummary(500, 12, 10);
  });

  it('retains an off-step decimal without snapping and flags stepMismatch', () => {
    cy.setInputValue(NUM, 750, 0);
    cy.get(NUM).eq(0).should('have.value', '750');
    cy.get(NUM).eq(0).then(($el) => {
      expect($el[0].validity.stepMismatch).to.equal(true);
    });
    // Summary recomputes with the retained off-step value.
    expectSummary(750, 12, 10);

    // A value that lands exactly on a step is valid.
    cy.setInputValue(NUM, 1000, 0);
    cy.get(NUM).eq(0).then(($el) => {
      expect($el[0].validity.stepMismatch).to.equal(false);
    });
  });
});
