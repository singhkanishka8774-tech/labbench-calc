function switchTab(tabName) {
  const sections = ["lab", "finance", "cgpa"];
  sections.forEach((name) => {
    const panel = document.getElementById(`panel-${name}`);
    const btn = document.getElementById(`tab-${name}`);
    if (name === tabName) {
      panel.classList.remove("hidden");
      btn.className = "tab-btn px-3 py-1.5 rounded-lg text-sm font-medium bg-teal-600 text-white";
    } else {
      panel.classList.add("hidden");
      btn.className = "tab-btn px-3 py-1.5 rounded-lg text-sm font-medium bg-slate-100 text-slate-700 hover:bg-slate-200";
    }
  });
}

function formatINR(num) {
  return "₹" + Math.round(num).toLocaleString("en-IN");
}

function calcDilution() {
  const c1Val = parseFloat(document.getElementById("c1").value);
  const c2Val = parseFloat(document.getElementById("c2").value);
  const v2Val = parseFloat(document.getElementById("v2").value);
  const c1Unit = parseFloat(document.getElementById("c1-unit").value);
  const c2Unit = parseFloat(document.getElementById("c2-unit").value);
  const v2Unit = parseFloat(document.getElementById("v2-unit").value);
  const v2Label = document.getElementById("v2-unit").selectedOptions[0].text;
  const resultBox = document.getElementById("dilution-result");

  if (isNaN(c1Val) || isNaN(c2Val) || isNaN(v2Val) || c1Val <= 0 || c2Val < 0 || v2Val <= 0) {
    resultBox.textContent = "Enter valid positive numbers for C1, C2, and V2.";
    return;
  }

  const c1M = c1Val * c1Unit;
  const c2M = c2Val * c2Unit;
  const v2L = v2Val * v2Unit * 0.000001; // convert µL to L

  if (c2M > c1M) {
    resultBox.textContent = "Desired concentration (C2) cannot be higher than stock concentration (C1).";
    return;
  }

  const v1L = (c2M * v2L) / c1M;
  const v1InChosenUnit = v1L / (v2Unit * 0.000001);
  const diluentInChosenUnit = v2Val - v1InChosenUnit;

  resultBox.textContent = `Add ${v1InChosenUnit.toFixed(2)} ${v2Label} of stock solution to ${diluentInChosenUnit.toFixed(2)} ${v2Label} of diluent.`;
}

function calcMolarity() {
  const mw = parseFloat(document.getElementById("mw").value);
  const molarity = parseFloat(document.getElementById("target-m").value);
  const volMl = parseFloat(document.getElementById("target-vol").value);
  const out = document.getElementById("molarity-result");

  if (isNaN(mw) || isNaN(molarity) || isNaN(volMl) || mw <= 0 || molarity < 0 || volMl <= 0) {
    out.textContent = "Enter valid positive values for molecular weight, molarity, and volume.";
    return;
  }

  const grams = mw * molarity * (volMl / 1000);
  out.textContent = `Weigh ${grams.toFixed(3)} g of solute and dissolve to a final volume of ${volMl} mL.`;
}

function calcSIP() {
  const p = parseFloat(document.getElementById("sip-amount").value);
  const annualRate = parseFloat(document.getElementById("sip-rate").value);
  const years = parseFloat(document.getElementById("sip-years").value);
  const out = document.getElementById("sip-result");

  if (isNaN(p) || isNaN(annualRate) || isNaN(years) || p <= 0 || annualRate < 0 || years <= 0) {
    out.innerHTML = "Enter valid positive values for monthly SIP, return rate, and years.";
    return;
  }

  const n = Math.round(years * 12);
  const i = annualRate / 12 / 100;
  const invested = p * n;

  const total =
    i === 0
      ? invested
      : p * ((Math.pow(1 + i, n) - 1) / i) * (1 + i);

  const returns = total - invested;

  out.innerHTML = `
    <div><strong>Invested Amount:</strong> ${formatINR(invested)}</div>
    <div><strong>Estimated Returns:</strong> ${formatINR(returns)}</div>
    <div class="text-base font-bold text-indigo-700">Total Value: ${formatINR(total)}</div>
  `;
}

function calcCGPA() {
  const cgpa = parseFloat(document.getElementById("cgpa-input").value);
  const mult = parseFloat(document.getElementById("cgpa-mult").value);
  const out = document.getElementById("cgpa-result");

  if (isNaN(cgpa) || cgpa < 0 || cgpa > 10) {
    out.innerHTML = "Enter a CGPA between 0 and 10.";
    return;
  }

  const pct = (cgpa * mult).toFixed(2);
  out.innerHTML = `Equivalent Percentage: <strong class="text-lg text-emerald-700">${pct}%</strong>`;
}

// Run initial calculations on page load
calcDilution();
calcMolarity();
calcSIP();
calcCGPA();