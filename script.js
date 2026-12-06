const inputs = ['c1', 'c1-unit', 'c2', 'c2-unit', 'v2', 'v2-unit', 'dilution-factor', 'tube-count'];

function calculateDilution() {
  const c1 = parseFloat(document.getElementById('c1').value);
  const c1Unit = parseFloat(document.getElementById('c1-unit').value);
  const c2 = parseFloat(document.getElementById('c2').value);
  const c2UnitSelect = document.getElementById('c2-unit');
  const c2Unit = parseFloat(c2UnitSelect.value);
  const c2UnitName = c2UnitSelect.options[c2UnitSelect.selectedIndex].text;
  const v2 = parseFloat(document.getElementById('v2').value);
  const v2UnitSelect = document.getElementById('v2-unit');
  const v2UnitName = v2UnitSelect.options[v2UnitSelect.selectedIndex].text;

  const resultBox = document.getElementById('result-box');
  const recipeText = document.getElementById('recipe-text');

  if (isNaN(c1) || isNaN(c2) || isNaN(v2) || c1 <= 0 || c2 <= 0 || v2 <= 0) {
    recipeText.textContent = 'Enter positive numbers in all fields to see your recipe.';
    return;
  }

  const c1Molar = c1 * c1Unit;
  const c2Molar = c2 * c2Unit;

  if (c2Molar > c1Molar) {
    resultBox.className = 'bg-amber-50 border border-amber-200 rounded-xl p-4 space-y-2';
    recipeText.className = 'text-base text-amber-800 font-medium';
    recipeText.textContent = 'Desired concentration cannot be higher than your stock concentration.';
  } else {
    const v1 = (c2Molar * v2) / c1Molar;
    const diluent = v2 - v1;

    resultBox.className = 'bg-teal-50 border border-teal-200 rounded-xl p-4 space-y-2';
    recipeText.className = 'text-base text-teal-800 font-medium';
    recipeText.innerHTML = `Add <strong>${v1.toFixed(2)} ${v2UnitName}</strong> of stock solution to <strong>${diluent.toFixed(2)} ${v2UnitName}</strong> of diluent.`;
  }

  buildSerialTable(c2, c2UnitName, v2, v2UnitName);
}

function buildSerialTable(startConc, concUnit, tubeVol, volUnit) {
  const factor = parseFloat(document.getElementById('dilution-factor').value);
  const count = parseInt(document.getElementById('tube-count').value, 10);
  const tbody = document.getElementById('serial-table-body');

  tbody.innerHTML = '';

  if (isNaN(factor) || factor <= 1 || isNaN(count) || count < 1) {
    tbody.innerHTML = `<tr><td colspan="4" class="py-3 px-3 text-slate-500 text-center">Enter a dilution factor greater than 1 and at least 1 tube.</td></tr>`;
    return;
  }

  const transferVol = tubeVol / factor;
  const diluentVol = tubeVol - transferVol;
  let currentConc = startConc;

  for (let i = 1; i <= Math.min(count, 20); i++) {
    currentConc = currentConc / factor;
    const sourceLabel = i === 1 ? 'C2 solution' : `Tube ${i - 1}`;
    const formattedConc = currentConc < 0.01 ? currentConc.toExponential(2) : currentConc.toFixed(3);

    const row = document.createElement('tr');
    row.innerHTML = `
      <td class="py-2 px-3 font-medium text-slate-800">Tube ${i}</td>
      <td class="py-2 px-3 text-slate-700">${transferVol.toFixed(2)} ${volUnit} <span class="text-xs text-slate-400">(${sourceLabel})</span></td>
      <td class="py-2 px-3 text-slate-700">${diluentVol.toFixed(2)} ${volUnit}</td>
      <td class="py-2 px-3 font-semibold text-teal-700">${formattedConc} ${concUnit}</td>
    `;
    tbody.appendChild(row);
  }
}

inputs.forEach(id => {
  document.getElementById(id).addEventListener('input', calculateDilution);
});

calculateDilution();