const test = require('node:test');
const assert = require('node:assert/strict');
const { estimateStateRegulatoryCosts } = require('../public/assets/engine.js');

test('California LLC computes $125k bond face + $800 FTB + $1.10/$1k deed tax', () => {
  const ca = estimateStateRegulatoryCosts({ state: 'CA', isLlc: true, deedValueUsd: 500000, creditScore: 740 });
  assert.equal(ca.requiredBondFaceUsd, 125000);
  assert.equal(ca.annualEntityFeeUsd, 800);
  assert.equal(ca.deedTransferTaxUsd, 550.0);
});

test('South Carolina computes $3.70/$1k deed recording stamp and $0 annual LLC report', () => {
  const sc = estimateStateRegulatoryCosts({ state: 'SC', isLlc: true, deedValueUsd: 1000000, creditScore: 720 });
  assert.equal(sc.deedTransferTaxUsd, 3700.0);
  assert.equal(sc.annualEntityFeeUsd, 0);
});
