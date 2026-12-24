(function () {
  const ALLOYS = [
    { id: 'c1100', name: 'C1100 ETP Copper', iacs: 100.0, ur: 1.0, density: 8.89, solder: 'Excellent (unplated)' },
    { id: 'al5052', name: 'Al 5052-H32', iacs: 35.0, ur: 1.0, density: 2.68, solder: 'Requires Ni/Sn plating' },
    { id: 'c17200', name: 'C17200 BeCu (TH04)', iacs: 22.0, ur: 1.0, density: 8.25, solder: 'Good (Ni/Sn or Au)' },
    { id: 'c7521', name: 'C7521 Nickel Silver', iacs: 6.2, ur: 1.0, density: 8.70, solder: 'Good (bare or Sn)' },
    { id: 'c7701', name: 'C7701 Nickel Silver', iacs: 4.8, ur: 1.0, density: 8.70, solder: 'Moderate (fluxed)' },
    { id: 'spte', name: 'SPTE Tinplate (Steel)', iacs: 12.0, ur: 200.0, density: 7.85, solder: 'Excellent (Sn coat)' },
    { id: 'sus304', name: 'SUS304 Stainless', iacs: 2.4, ur: 1.02, density: 7.93, solder: 'Poor (needs Ni strike)' }
  ];

  function computeAlloy(alloy, fHz, thickMm, distMm, waveMode) {
    const mu0 = 4 * Math.PI * 1e-7;
    const sigmaCu = 5.8e7;
    const sigma = (alloy.iacs / 100.0) * sigmaCu;
    const sigmaRel = alloy.iacs / 100.0;
    const mu = mu0 * alloy.ur;
    const tM = thickMm * 1e-3;
    const dM = distMm * 1e-3;

    const deltaM = Math.sqrt(1 / (Math.PI * fHz * mu * sigma));
    const deltaUm = deltaM * 1e6;
    const absDb = 8.686 * (tM / deltaM);

    let rDb = 0;
    if (waveMode === 'hfield') {
      rDb = 14.6 + 10 * Math.log10((fHz * dM * dM * sigmaRel) / alloy.ur);
    } else if (waveMode === 'efield') {
      rDb = 321.8 + 10 * Math.log10(sigmaRel / (alloy.ur * Math.pow(fHz, 3) * dM * dM));
    } else {
      rDb = 168.15 + 10 * Math.log10(sigmaRel / (alloy.ur * fHz));
    }
    rDb = Math.max(0, rDb);

    // Schelkunoff re-reflection term B (significant when A < 15 dB)
    let bDb = 0;
    if (absDb < 15) {
      const expTerm = Math.exp(-2 * (tM / deltaM));
      bDb = 20 * Math.log10(Math.max(0.05, Math.abs(1 - expTerm)));
    }
    const totalSe = Math.max(0, rDb + absDb + bDb);
    const massGm2 = alloy.density * thickMm * 1000;

    return {
      name: alloy.name,
      iacs: alloy.iacs,
      ur: alloy.ur,
      deltaUm: deltaUm,
      rDb: rDb,
      absDb: absDb,
      totalSe: totalSe,
      massGm2: massGm2,
      solder: alloy.solder
    };
  }

  function updateTable() {
    const fEl = document.getElementById('alloy-freq');
    const tEl = document.getElementById('alloy-thick');
    const dEl = document.getElementById('alloy-dist');
    const wEl = document.getElementById('alloy-wave');
    const tbody = document.getElementById('alloy-se-tbody');
    if (!fEl || !tEl || !dEl || !wEl || !tbody) return;

    const fMHz = Math.max(0.001, parseFloat(fEl.value) || 100);
    const thickMm = Math.max(0.02, parseFloat(tEl.value) || 0.20);
    const distMm = Math.max(1, parseFloat(dEl.value) || 20);
    const wave = wEl.value || 'hfield';
    const fHz = fMHz * 1e6;

    const rows = ALLOYS.map(function (a) {
      return computeAlloy(a, fHz, thickMm, distMm, wave);
    });

    tbody.innerHTML = rows.map(function (r) {
      const skinTxt = r.deltaUm >= 1000 ? (r.deltaUm / 1000).toFixed(2) + ' mm' : r.deltaUm.toFixed(1) + ' um';
      return '<tr>' +
        '<td><strong>' + r.name + '</strong></td>' +
        '<td>' + r.iacs.toFixed(1) + '%</td>' +
        '<td>' + r.ur.toFixed(0) + '</td>' +
        '<td>' + skinTxt + '</td>' +
        '<td>' + r.rDb.toFixed(1) + ' dB</td>' +
        '<td>' + r.absDb.toFixed(1) + ' dB</td>' +
        '<td><strong>' + r.totalSe.toFixed(1) + ' dB</strong></td>' +
        '<td>' + r.massGm2.toFixed(0) + ' g/m²</td>' +
        '<td>' + r.solder + '</td>' +
        '</tr>';
    }).join('');
  }

  document.addEventListener('DOMContentLoaded', function () {
    const root = document.getElementById('alloy-se-calc');
    if (!root) return;
    root.querySelectorAll('input, select').forEach(function (el) {
      el.addEventListener('input', updateTable);
      el.addEventListener('change', updateTable);
    });
    updateTable();
  });
})();
