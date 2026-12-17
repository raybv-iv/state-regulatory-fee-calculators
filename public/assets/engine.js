(function(root, factory) {
  if (typeof module === 'object' && module.exports) { module.exports = factory(); }
  else { root.StateFeeEngine = factory(); }
})(typeof self !== 'undefined' ? self : this, function() {
  const RULES = {
    CA: { name: 'California (CSLB & FTB)', baseBond: 25000, llcWorkerBond: 100000, transferPerThousand: 1.10, annualLlcFee: 800, creditRateGood: 0.012, creditRateSub: 0.045 },
    TX: { name: 'Texas (Municipal Trade & Comptroller)', baseBond: 10000, llcWorkerBond: 0, transferPerThousand: 0.00, annualLlcFee: 0, creditRateGood: 0.010, creditRateSub: 0.035 },
    NC: { name: 'North Carolina (NCLBGC & Excise Stamp)', baseBond: 75000, llcWorkerBond: 0, transferPerThousand: 2.00, annualLlcFee: 200, creditRateGood: 0.013, creditRateSub: 0.048 },
    SC: { name: 'South Carolina (LLR Commercial & Deed Recording)', baseBond: 50000, llcWorkerBond: 0, transferPerThousand: 3.70, annualLlcFee: 0, creditRateGood: 0.012, creditRateSub: 0.042 },
    GA: { name: 'Georgia (Residential/General & Intangible Recording)', baseBond: 25000, llcWorkerBond: 0, transferPerThousand: 1.00, annualLlcFee: 50, creditRateGood: 0.012, creditRateSub: 0.045 }
  };

  function estimateStateRegulatoryCosts(opts) {
    const st = String(opts.state || 'CA').toUpperCase();
    const rule = RULES[st] || RULES.CA;
    const isLlc = Boolean(opts.isLlc);
    const deedValue = Math.max(0, Number(opts.deedValueUsd || 0));
    const goodCredit = Number(opts.creditScore || 720) >= 680;

    const requiredBondFace = rule.baseBond + (isLlc ? rule.llcWorkerBond : 0);
    const rate = goodCredit ? rule.creditRateGood : rule.creditRateSub;
    const annualBondPremiumUsd = Math.round(requiredBondFace * rate * 100) / 100;
    const deedTransferTaxUsd = Math.round((deedValue / 1000.0) * rule.transferPerThousand * 100) / 100;
    const annualEntityFeeUsd = isLlc ? rule.annualLlcFee : 0;
    const totalFirstYearRegulatoryUsd = Math.round((annualBondPremiumUsd + deedTransferTaxUsd + annualEntityFeeUsd) * 100) / 100;

    return {
      state: st,
      jurisdictionName: rule.name,
      requiredBondFaceUsd: requiredBondFace,
      annualBondPremiumUsd,
      deedTransferTaxUsd,
      annualEntityFeeUsd,
      totalFirstYearRegulatoryUsd
    };
  }

  return { RULES, estimateStateRegulatoryCosts };
});
