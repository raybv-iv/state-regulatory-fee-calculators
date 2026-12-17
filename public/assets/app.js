document.addEventListener('DOMContentLoaded', () => {
  const btn = document.getElementById('calcBtn');
  if (!btn || typeof StateFeeEngine === 'undefined') return;
  const run = () => {
    const res = StateFeeEngine.estimateStateRegulatoryCosts({
      state: document.getElementById('stateSel').value,
      isLlc: document.getElementById('entitySel').value === 'llc',
      deedValueUsd: Number(document.getElementById('deedVal').value || 0),
      creditScore: Number(document.getElementById('creditVal').value || 720)
    });
    document.getElementById('outBondFace').textContent = '$' + res.requiredBondFaceUsd.toLocaleString();
    document.getElementById('outBondPrem').textContent = '$' + res.annualBondPremiumUsd.toLocaleString(undefined, {minimumFractionDigits:2});
    document.getElementById('outTransfer').textContent = '$' + res.deedTransferTaxUsd.toLocaleString(undefined, {minimumFractionDigits:2});
    document.getElementById('outEntity').textContent = '$' + res.annualEntityFeeUsd.toLocaleString();
    document.getElementById('outTotal').textContent = '$' + res.totalFirstYearRegulatoryUsd.toLocaleString(undefined, {minimumFractionDigits:2});
  };
  btn.addEventListener('click', run);
  run();
});
