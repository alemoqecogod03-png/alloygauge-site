(function () {
  const ALLOYS = [
    { id: 'c1100', name: 'C1100 ETP Copper', iacs: 100.0, ur0: 1.0, fc: 1e12, density: 8.89, solder: 'Excellent (unplated)' },
    { id: 'al5052', name: 'Al 5052-H32', iacs: 35.0, ur0: 1.0, fc: 1e12, density: 2.68, solder: 'Requires Ni/Sn plating' },
    { id: 'c17200', name: 'C17200 BeCu (TH04)', iacs: 22.0, ur0: 1.0, fc: 1e12, density: 8.25, solder: 'Good (Ni/Sn or Au)' },
    { id: 'c7521', name: 'C7521 Nickel Silver', iacs: 6.2, ur0: 1.0, fc: 1e12, density: 8.70, solder: 'Good (bare or Sn)' },
    { id: 'c7701', name: 'C7701 Nickel Silver', iacs: 4.8, ur0: 1.0, fc: 1e12, density: 8.70, solder: 'Moderate (fluxed)' },
    { id: 'spte', name: 'SPTE Tinplate (Steel)', iacs: 12.0, ur0: 200.0, fc: 1.5e6, density: 7.85, solder: 'Excellent (Sn coat)' },
    { id: 'sus304', name: 'SUS304 Stainless', iacs: 2.4, ur0: 1.02, fc: 1e12, density: 7.93, solder: 'Poor (needs Ni strike)' }
  ];

  function clampNum(raw, fallback, min, max) {
    const n = Number(raw);
    if (!Number.isFinite(n)) return fallback;
    return Math.min(max, Math.max(min, n));
  }

  function effectiveUr(alloy, fHz) {
    if (alloy.ur0 <= 2.0) return alloy.ur0;
    return 1.0 + (alloy.ur0 - 1.0) / (1.0 + Math.pow(fHz / alloy.fc, 1.2));
  }

  function computeAlloy(alloy, fHz, thickMm, distMm, waveMode) {
    const mu0 = 4 * Math.PI * 1e-7;
    const sigmaCu = 5.8e7;
    const sigma = (alloy.iacs / 100.0) * sigmaCu;
    const sigmaRel = alloy.iacs / 100.0;
    const urEff = effectiveUr(alloy, fHz);
    const mu = mu0 * urEff;
    const tM = thickMm * 1e-3;
    const dM = distMm * 1e-3;

    const deltaM = Math.sqrt(1 / (Math.PI * fHz * mu * sigma));
    const deltaUm = deltaM * 1e6;
    const absDb = 8.686 * (tM / deltaM);

    let rDb = 0;
    if (waveMode === 'hfield') {
      rDb = 14.6 + 10 * Math.log10((fHz * dM * dM * sigmaRel) / urEff);
    } else if (waveMode === 'efield') {
      rDb = 321.8 + 10 * Math.log10(sigmaRel / (urEff * Math.pow(fHz, 3) * dM * dM));
    } else {
      rDb = 168.15 + 10 * Math.log10(sigmaRel / (urEff * fHz));
    }
    rDb = Math.max(0, rDb);

    let bDb = 0;
    if (absDb < 15) {
      const expTerm = Math.exp(-2 * (tM / deltaM));
      bDb = 20 * Math.log10(Math.max(0.05, Math.abs(1 - expTerm)));
    }

    const rawSe = Math.max(0, rDb + absDb + bDb);
    const isCapped = rawSe > 120.0;
    const displaySe = isCapped ? 120.0 : rawSe;
    const massGm2 = alloy.density * thickMm * 1000;

    return {
      name: alloy.name,
      iacs: alloy.iacs,
      urEff: urEff,
      deltaUm: deltaUm,
      rDb: rDb,
      absDb: absDb,
      rawSe: rawSe,
      displaySe: displaySe,
      isCapped: isCapped,
      massGm2: massGm2,
      solder: alloy.solder
    };
  }

  function updateOutputs() {
    const fEl = document.getElementById('alloy-freq');
    const tEl = document.getElementById('alloy-thick');
    const dEl = document.getElementById('alloy-dist');
    const wEl = document.getElementById('alloy-wave');
    const tbody = document.getElementById('alloy-se-tbody');
    const kpiBox = document.getElementById('alloy-se-kpi-mobile');
    if (!fEl || !tEl || !dEl || !wEl || !tbody) return;

    const fMHz = clampNum(fEl.value, 100, 0.001, 40000);
    const thickMm = clampNum(tEl.value, 0.20, 0.02, 5.0);
    const distMm = clampNum(dEl.value, 20, 1, 5000);
    const wave = wEl.value || 'hfield';
    const fHz = fMHz * 1e6;

    const rows = ALLOYS.map(function (a) {
      return computeAlloy(a, fHz, thickMm, distMm, wave);
    });

    tbody.innerHTML = rows.map(function (r) {
      const skinTxt = r.deltaUm >= 1000 ? (r.deltaUm / 1000).toFixed(2) + ' mm' : r.deltaUm.toFixed(1) + ' um';
      const urTxt = r.urEff >= 10 ? r.urEff.toFixed(1) : r.urEff.toFixed(2);
      const aTxt = r.absDb > 120 ? '>120 dB*' : r.absDb.toFixed(1) + ' dB';
      const seTxt = r.isCapped ? '120.0 dB (Cap)*' : r.displaySe.toFixed(1) + ' dB';
      return '<tr>' +
        '<td><strong class="alloy-se-total">' + seTxt + '</strong></td>' +
        '<td><strong>' + r.name + '</strong></td>' +
        '<td>' + r.iacs.toFixed(1) + '%</td>' +
        '<td>' + urTxt + '</td>' +
        '<td>' + skinTxt + '</td>' +
        '<td>' + r.rDb.toFixed(1) + ' dB</td>' +
        '<td>' + aTxt + '</td>' +
        '<td>' + r.massGm2.toFixed(0) + ' g/m\u00b2</td>' +
        '<td>' + r.solder + '</td>' +
        '</tr>';
    }).join('');

    if (kpiBox) {
      kpiBox.innerHTML = rows.map(function (r) {
        const skinTxt = r.deltaUm >= 1000 ? (r.deltaUm / 1000).toFixed(2) + ' mm' : r.deltaUm.toFixed(1) + ' um';
        const urTxt = r.urEff >= 10 ? r.urEff.toFixed(1) : r.urEff.toFixed(2);
        const seTxt = r.isCapped ? '120.0 dB (Cap)*' : r.displaySe.toFixed(1) + ' dB';
        return '<div class="alloy-kpi-card">' +
          '<div class="alloy-kpi-top"><span class="alloy-kpi-alloy">' + r.name + '</span><strong class="alloy-kpi-se">' + seTxt + '</strong></div>' +
          '<div class="alloy-kpi-meta"><span>&mu;r(f): ' + urTxt + '</span><span>&delta;: ' + skinTxt + '</span><span>R: ' + r.rDb.toFixed(1) + ' dB</span><span>' + r.solder + '</span></div>' +
          '</div>';
      }).join('');
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    const root = document.getElementById('alloy-se-calc');
    if (!root) return;
    root.querySelectorAll('input, select').forEach(function (el) {
      el.addEventListener('input', updateOutputs);
      el.addEventListener('change', updateOutputs);
    });
    updateOutputs();
  });
})();
