/**
 * TRANSPORT BILL GENERATOR — script.js
 * UI: dynamic rows, mobile cards, sidebar highlights, toast, validation
 * PDF: exact black & white replica of original PR_2025-26_4 layout (unchanged)
 */

/* ═══════════════════════════════════════════
   STATE
═══════════════════════════════════════════ */
let rowCount  = 0;
let totalRows = 0;

/* ═══════════════════════════════════════════
   SIDEBAR — highlight active section on scroll
═══════════════════════════════════════════ */
function initSidebar () {
  const sections = document.querySelectorAll('.section[id]');
  const links    = document.querySelectorAll('.slink');
  if (!sections.length || !links.length) return;

  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        links.forEach(l => l.classList.remove('active'));
        const active = document.querySelector(`.slink[href="#${e.target.id}"]`);
        if (active) active.classList.add('active');
      }
    });
  }, { rootMargin: '-30% 0px -60% 0px' });

  sections.forEach(s => obs.observe(s));
}

/* ═══════════════════════════════════════════
   ADD / REMOVE TABLE ROWS
═══════════════════════════════════════════ */
function addRow () {
  rowCount++;
  totalRows++;
  const idx = totalRows;

  /* ── Desktop row ── */
  const tbody = document.getElementById('tableBody');
  const tr = document.createElement('tr');
  tr.dataset.id = rowCount;
  tr.innerHTML = `
    <td class="row-num">${idx}</td>
    <td><input type="text"  data-field="lrNo"       placeholder="3008" /></td>
    <td><input type="date"  data-field="lrDate" /></td>
    <td><input type="text"  data-field="vehicle"    placeholder="MH46B B8737" /></td>
    <td><input type="text"  data-field="from"       placeholder="ICTPL" /></td>
    <td><input type="text"  data-field="to"         placeholder="UDVADA" /></td>
    <td><input type="text"  data-field="particular" placeholder="1*20_IMPORT_HASU1345976" /></td>
    <td><input type="text"  data-field="weight"     placeholder="10080" class="mono" /></td>
    <td><input type="text"  data-field="rate"       placeholder="24000" class="mono" /></td>
    <td><input type="text"  data-field="amount"     placeholder="24000" class="mono" /></td>
    <td>
      <button type="button" class="btn-del" onclick="removeRow(this,${rowCount})" aria-label="Remove">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
          <polyline points="3 6 5 6 21 6"/>
          <path d="M19 6l-1 14H6L5 6"/>
          <path d="M10 11v6M14 11v6M9 6V4h6v2"/>
        </svg>
      </button>
    </td>`;
  tbody.appendChild(tr);

  /* ── Mobile card ── */
  const wrap = document.getElementById('mobileCards');
  const card = document.createElement('div');
  card.className = 'mc';
  card.dataset.id = rowCount;
  card.innerHTML = `
    <div class="mc-head">
      <div class="mc-label">
        <span class="mc-badge">Entry ${idx}</span>
      </div>
      <button type="button" class="btn-del" onclick="removeRow(this,${rowCount})" aria-label="Remove">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
          <polyline points="3 6 5 6 21 6"/>
          <path d="M19 6l-1 14H6L5 6"/>
          <path d="M10 11v6M14 11v6M9 6V4h6v2"/>
        </svg>
      </button>
    </div>
    <div class="mc-grid2">
      <div class="mc-field"><label>LR No</label>
        <input type="text" data-mid="${rowCount}" data-field="lrNo" placeholder="3008" /></div>
      <div class="mc-field"><label>LR Date</label>
        <input type="date" data-mid="${rowCount}" data-field="lrDate" /></div>
    </div>
    <div class="mc-grid2">
      <div class="mc-field"><label>Vehicle No</label>
        <input type="text" data-mid="${rowCount}" data-field="vehicle" placeholder="MH46B B8737" /></div>
      <div class="mc-field"><label>Particular</label>
        <input type="text" data-mid="${rowCount}" data-field="particular" placeholder="1*20_IMPORT..." /></div>
    </div>
    <div class="mc-grid3">
      <div class="mc-field"><label>From</label>
        <input type="text" data-mid="${rowCount}" data-field="from" placeholder="ICTPL" /></div>
      <div class="mc-field"><label>To</label>
        <input type="text" data-mid="${rowCount}" data-field="to" placeholder="UDVADA" /></div>
      <div class="mc-field"><label>Weight</label>
        <input type="text" data-mid="${rowCount}" data-field="weight" placeholder="10080" /></div>
    </div>
    <div class="mc-grid2">
      <div class="mc-field"><label>Rate (₹)</label>
        <input type="text" data-mid="${rowCount}" data-field="rate" placeholder="24000" class="mono" /></div>
      <div class="mc-field"><label>Amount (₹)</label>
        <input type="text" data-mid="${rowCount}" data-field="amount" placeholder="24000" class="mono" /></div>
    </div>`;
  wrap.appendChild(card);

  updateCount();
}

function removeRow (btn, id) {
  if (totalRows <= 1) { showToast('At least one entry is required.', 'error'); return; }
  document.querySelector(`#tableBody tr[data-id="${id}"]`)?.remove();
  document.querySelector(`#mobileCards .mc[data-id="${id}"]`)?.remove();
  totalRows--;
  reNumber();
  updateCount();
}

function reNumber () {
  document.querySelectorAll('#tableBody tr').forEach((tr, i) => {
    const c = tr.querySelector('.row-num');
    if (c) c.textContent = i + 1;
  });
  document.querySelectorAll('#mobileCards .mc').forEach((card, i) => {
    const b = card.querySelector('.mc-badge');
    if (b) b.textContent = `Entry ${i + 1}`;
  });
}

function updateCount () {
  const el = document.getElementById('rowCountDisplay');
  if (el) el.textContent = `${totalRows} ${totalRows === 1 ? 'entry' : 'entries'}`;
}

/* ═══════════════════════════════════════════
   TOAST
═══════════════════════════════════════════ */
let _tt = null;
function showToast (msg, type = 'info') {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.className   = `toast show ${type}`;
  clearTimeout(_tt);
  _tt = setTimeout(() => el.classList.remove('show'), 3600);
}

/* ═══════════════════════════════════════════
   VALIDATION
═══════════════════════════════════════════ */
function validateForm () {
  let ok = true;
  document.querySelectorAll('input[required]').forEach(inp => {
    inp.classList.remove('error');
    if (!inp.value.trim()) { inp.classList.add('error'); ok = false; }
  });
  if (!ok) showToast('Fill in all required fields marked with *', 'error');
  return ok;
}

/* ═══════════════════════════════════════════
   COLLECT DATA
═══════════════════════════════════════════ */
const gv = id => document.getElementById(id)?.value?.trim() || '';

function fmtDate (d) {
  if (!d) return '';
  const p = d.split('-');
  return p.length === 3 && p[0].length === 4 ? `${p[2]}-${p[1]}-${p[0]}` : d;
}

function collectFormData () {
  const isMobile = window.innerWidth < 700;
  const rows = [];

  if (isMobile) {
    document.querySelectorAll('#mobileCards .mc').forEach((card, i) => {
      const gf = f => card.querySelector(`input[data-field="${f}"]`)?.value?.trim() || '';
      rows.push({
        no: i + 1, lrNo: gf('lrNo'), lrDate: fmtDate(gf('lrDate')),
        vehicle: gf('vehicle'), from: gf('from'), to: gf('to'),
        particular: gf('particular'), weight: gf('weight'),
        rate: gf('rate'), amount: gf('amount'),
      });
    });
  } else {
    document.querySelectorAll('#tableBody tr').forEach((tr, i) => {
      const gf = f => tr.querySelector(`input[data-field="${f}"]`)?.value?.trim() || '';
      rows.push({
        no: i + 1, lrNo: gf('lrNo'), lrDate: fmtDate(gf('lrDate')),
        vehicle: gf('vehicle'), from: gf('from'), to: gf('to'),
        particular: gf('particular'), weight: gf('weight'),
        rate: gf('rate'), amount: gf('amount'),
      });
    });
  }

  return {
    companyName:   gv('companyName').toUpperCase(),
    tagline:       gv('tagline'),
    address:       gv('address'),
    email:         gv('email'),
    mobile:        gv('mobile'),
    billNo:        gv('billNo'),
    billDate:      fmtDate(gv('billDate')),
    clientName:    gv('clientName').toUpperCase(),
    clientAddress: gv('clientAddress'),
    rows,
    emptyReceipt:  gv('emptyReceipt'),
    totalAmount:   gv('totalAmount'),
    advance:       gv('advance'),
    balance:       gv('balance'),
    bankName:      gv('bankName').toUpperCase(),
    accountNo:     gv('accountNo'),
    ifsc:          gv('ifsc').toUpperCase(),
    branch:        gv('branch').toUpperCase(),
    pin:           gv('pin'),
    pan:           gv('pan').toUpperCase(),
  };
}

/* ═══════════════════════════════════════════════════════════════════════════
   PDF GENERATION
   Layout derived pixel-by-pixel from original PR_2025-26_4 PDF.
   Page: 595.32 x 841.92 pt
   Outer border: x=24–571, y=24–818
   Table left: 29.3, right: 561.0
   ═══════════════════════════════════════════════════════════════════════════ */
function generatePDF (data) {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF({ orientation: 'portrait', unit: 'pt', format: 'a4' });

  const PW = 595.32;

  // exact column x-positions from original
  const CX  = [29.3, 71.9, 142.7, 192.4, 234.9, 291.6, 383.8, 440.5, 504.2, 561.0];
  const TL  = CX[0];
  const TR2 = CX[9];
  const TW  = TR2 - TL;

  // fixed vertical anchors
  const BANK_TOP = 626.0;
  const BANK_BOT = 691.5;
  const BANK_H   = BANK_BOT - BANK_TOP;
  const DIV_SUM  = 383.8;
  const DIV_AMT  = 504.5;
  const SROW1    = 642.1;
  const SROW2    = 657.6;
  const FOOT_TOP = BANK_BOT;
  const FOOT_BOT = 791.5;
  const ER_H     = 15.7;

  function sf  (...c) { doc.setFillColor(...c); }
  function sd  (...c) { doc.setDrawColor(...c); }
  function st  (...c) { doc.setTextColor(...c); }
  function fw  (style, size) { doc.setFont('helvetica', style); doc.setFontSize(size); }
  function tx  (x, y, s, opt) { doc.text(String(s ?? ''), x, y, opt || {}); }
  function hl  (x, y, w, lw)  { doc.setLineWidth(lw || 0.5); doc.line(x, y, x + w, y); }
  function vl  (x, y1, y2, lw){ doc.setLineWidth(lw || 0.5); doc.line(x, y1, x, y2); }

  sd(0, 0, 0); st(0, 0, 0);

  // ── OUTER BORDER ──
  doc.setLineWidth(2.5); doc.rect(24, 24, 547, 794, 'S');
  doc.setLineWidth(0.7); doc.rect(27.5, 27.5, 540, 787, 'S');

  // ── HEADER ──
  fw('bolditalic', 9);
  tx(PW / 2, 42, '|| Jai Malhar ||', { align: 'center' });

  fw('bold', 20);
  tx(PW / 2, 76, data.companyName, { align: 'center' });

  fw('normal', 9.5);
  tx(PW / 2, 93, (data.tagline || 'FLEET OWNER & TRANSPORT CONTRACTOR').toUpperCase(), { align: 'center' });

  hl(TL, 100, TW, 0.6);

  fw('normal', 8.5);
  tx(PW / 2, 115, data.address, { align: 'center' });

  fw('normal', 8.5);
  tx(TL + 2, 132, `Email Id \u2013 ${data.email}`);
  tx(TR2 - 2, 132, `Mob \u2013 ${data.mobile}`, { align: 'right' });

  // ── BILL NO / DATE ROW ──
  const BROW_TOP = 139;
  const BROW_BOT = 158;
  doc.setLineWidth(0.8);
  doc.rect(TL, BROW_TOP, TW, BROW_BOT - BROW_TOP, 'S');
  vl(TL + TW * 0.78, BROW_TOP, BROW_BOT, 0.5);

  fw('bold', 9);
  tx(TL + 6, BROW_TOP + 13, 'BILL NO.');
  fw('normal', 9);
  tx(TL + 62, BROW_TOP + 13, data.billNo);
  fw('bold', 9);
  tx(TR2 - 6, BROW_TOP + 13, `DATE: ${data.billDate}`, { align: 'right' });

  // ── M/S CLIENT ROW ──
  const CROW_TOP = BROW_BOT;
  const CROW_BOT = data.clientAddress ? 186 : 177;
  doc.setLineWidth(0.8);
  doc.rect(TL, CROW_TOP, TW, CROW_BOT - CROW_TOP, 'S');

  fw('bold', 9);
  tx(TL + 6, CROW_TOP + 13, 'M/S.');
  tx(TL + 36, CROW_TOP + 13, data.clientName);
  if (data.clientAddress) {
    fw('normal', 8);
    tx(TL + 6, CROW_TOP + 24, data.clientAddress);
  }

  // ── TABLE HEADER ──
  const TH_TOP = CROW_BOT;
  const TH_BOT = TH_TOP + 30;

  sf(220, 220, 220);
  doc.rect(TL, TH_TOP, TW, TH_BOT - TH_TOP, 'F');
  sd(0, 0, 0);
  doc.setLineWidth(0.8);
  doc.rect(TL, TH_TOP, TW, TH_BOT - TH_TOP, 'S');

  doc.setLineWidth(0.5);
  for (let i = 1; i < CX.length - 1; i++) vl(CX[i], TH_TOP, TH_BOT, 0.5);

  fw('bold', 7.5); st(0, 0, 0);
  const headers = [
    ['L.R', 'NO.'], ['DATE'], ['VEHICLE', 'NO.'], ['FROM'], ['TO'],
    ['PARTICULAR'], ['WEIGHT'], ['RATE'], ['AMOUNT', '(IN INR)'],
  ];
  for (let i = 0; i < headers.length; i++) {
    const cx   = (CX[i] + CX[i + 1]) / 2;
    const midY = TH_TOP + (TH_BOT - TH_TOP) / 2;
    const lines = headers[i];
    if (lines.length === 1) {
      tx(cx, midY + 3, lines[0], { align: 'center' });
    } else {
      tx(cx, midY - 3, lines[0], { align: 'center' });
      tx(cx, midY + 8, lines[1], { align: 'center' });
    }
  }

  // ── TABLE BODY ──
  const TBODY_TOP = TH_BOT;
  const TBODY_BOT = data.emptyReceipt ? (BANK_TOP - ER_H) : BANK_TOP;
  const TBODY_H   = TBODY_BOT - TBODY_TOP;
  const N_ROWS    = data.rows.length;
  const ROW_H     = N_ROWS > 0 ? Math.max(15, Math.min(40, TBODY_H / N_ROWS)) : TBODY_H;

  doc.setLineWidth(0.5);
  for (let i = 0; i < CX.length; i++) vl(CX[i], TBODY_TOP, TBODY_BOT, 0.5);

  hl(TL, TBODY_BOT, TW, 0.8);

  fw('normal', 8.5); st(0, 0, 0);
  data.rows.forEach((row, ri) => {
    const rowTop = TBODY_TOP + ri * ROW_H;
    const cy     = rowTop + ROW_H / 2 + 3.5;

    if (ri < N_ROWS - 1) hl(TL, rowTop + ROW_H, TW, 0.3);

    const cells = [
      row.lrNo, row.lrDate, row.vehicle, row.from, row.to,
      row.particular, row.weight, row.rate, row.amount,
    ];

    cells.forEach((cell, ci) => {
      const x1  = CX[ci], x2 = CX[ci + 1];
      const cw  = x2 - x1 - 4;
      const text = String(cell ?? '');
      let lines  = doc.splitTextToSize(text, cw);
      const MAX  = 2;
      if (lines.length > MAX) lines = lines.slice(0, MAX);
      const lh   = 9;
      const startY = cy - ((lines.length - 1) * lh) / 2;
      lines.forEach((line, li) => {
        if (ci >= 6) {
          tx(x2 - 3, startY + li * lh, line, { align: 'right' });
        } else {
          tx((x1 + x2) / 2, startY + li * lh, line, { align: 'center' });
        }
      });
    });
  });

  // ── EMPTY RECEIPT ROW ──
  if (data.emptyReceipt) {
    const erTop = BANK_TOP - ER_H;
    const erBot = BANK_TOP;
    const erCy  = erTop + ER_H / 2 + 3.5;

    doc.setLineWidth(0.5);
    vl(TL, erTop, erBot, 0.5);
    vl(TR2, erTop, erBot, 0.5);
    vl(CX[8], erTop, erBot, 0.5);
    hl(TL, erTop, TW, 0.5);
    hl(TL, erBot, TW, 0.8);

    fw('bold', 8.5); st(0, 0, 0);
    tx((TL + CX[8]) / 2, erCy, 'EMPTY RECEIPT', { align: 'center' });
    tx(TR2 - 3, erCy, data.emptyReceipt, { align: 'right' });
  }

  // ── BANK + SUMMARY ──
  sd(0, 0, 0);
  doc.setLineWidth(0.8);
  doc.rect(TL, BANK_TOP, TW, BANK_H, 'S');

  doc.setLineWidth(0.5);
  vl(DIV_SUM, BANK_TOP, BANK_BOT, 0.5);
  vl(DIV_AMT, BANK_TOP, BANK_BOT, 0.5);
  hl(DIV_SUM, SROW1, TR2 - DIV_SUM, 0.5);
  hl(DIV_SUM, SROW2, TR2 - DIV_SUM, 0.5);

  fw('bold', 8); st(0, 0, 0);
  tx(TL + 4, BANK_TOP + 14, `BANK NAME: ${data.bankName}`);
  tx(TL + 4, BANK_TOP + 29, `ACCOUNT NO. ${data.accountNo}    IFSC: ${data.ifsc}`);
  tx(TL + 4, BANK_TOP + 44, `BRANCH: ${data.branch}    PIN: ${data.pin}`);
  tx(TL + 4, BANK_TOP + 59, `PAN NO: ${data.pan}`);

  const sRows = [
    { label: 'TOTAL AMOUNT', val: data.totalAmount, top: BANK_TOP, bot: SROW1 },
    { label: 'ADVANCE',      val: data.advance,     top: SROW1,    bot: SROW2 },
    { label: 'BALANCE',      val: data.balance,     top: SROW2,    bot: BANK_BOT },
  ];
  sRows.forEach(sr => {
    const cy = (sr.top + sr.bot) / 2 + 4;
    fw('bold', 8.5); st(0, 0, 0);
    tx(DIV_SUM + 5, cy, sr.label);
    tx(TR2 - 4, cy, sr.val || '', { align: 'right' });
  });

  // ── FOOTER ──
  doc.setLineWidth(0.5);
  vl(TL, FOOT_TOP, FOOT_BOT, 0.5);
  vl(TR2, FOOT_TOP, FOOT_BOT, 0.5);
  hl(TL, FOOT_BOT, TW, 0.8);
  vl(DIV_SUM, FOOT_TOP, FOOT_BOT, 0.5);

  fw('normal', 9); st(0, 0, 0);
  tx(TL + 4, FOOT_TOP + 20, 'ENCL:');

  fw('bold', 9);
  tx(TR2 - 4, FOOT_TOP + 20, `FOR ${data.companyName}`, { align: 'right' });

  fw('normal', 8.5); st(0, 0, 0);
  const terms = [
    '1.   Service Tax is payable by: Consignor/ Consignee/ Transport.',
    '2.   Subject to Mumbai Jurisdiction only.',
    '3.   Payment must be made within 15 days from the date of bill.',
  ];
  terms.forEach((t, i) => tx(TL + 4, FOOT_TOP + 38 + i * 15, t));

  fw('bold', 8.5);
  tx(TR2 - 4, FOOT_TOP + 68, 'AUTHORISED SIGNATORY', { align: 'right' });

  // ── SAVE ──
  const filename = `Bill_${data.billNo || 'Invoice'}_${data.clientName || 'Client'}.pdf`
    .replace(/[^a-z0-9_\-\.]/gi, '_');
  doc.save(filename);
}

/* ═══════════════════════════════════════════
   EVENTS
═══════════════════════════════════════════ */

document.getElementById('addRowBtn').addEventListener('click', addRow);

document.getElementById('invoiceForm').addEventListener('submit', function (e) {
  e.preventDefault();
  if (!validateForm()) return;

  const btn = document.getElementById('generateBtn');
  btn.disabled = true;
  btn.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
    style="animation:spin 1s linear infinite"><path d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" opacity=".25"/>
    <path d="M21 12a9 9 0 00-9-9" stroke-linecap="round"/></svg> Generating…`;

  setTimeout(() => {
    try {
      generatePDF(collectFormData());
      showToast('PDF downloaded ✓', 'success');
    } catch (err) {
      console.error(err);
      showToast('PDF generation failed. Check console.', 'error');
    } finally {
      btn.disabled = false;
      btn.innerHTML = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/>
        <polyline points="7 10 12 15 17 10"/>
        <line x1="12" y1="15" x2="12" y2="3"/>
      </svg> Generate &amp; Download PDF`;
    }
  }, 60);
});

document.getElementById('navGenerateBtn').addEventListener('click', () => {
  document.getElementById('invoiceForm').dispatchEvent(new Event('submit', { cancelable: true }));
});

document.getElementById('navResetBtn').addEventListener('click', () => {
  if (!confirm('Reset all fields? This cannot be undone.')) return;
  document.getElementById('invoiceForm').reset();
  document.getElementById('tableBody').innerHTML   = '';
  document.getElementById('mobileCards').innerHTML = '';
  rowCount = 0; totalRows = 0;
  addRow();
  showToast('Form reset.', 'info');
});

document.addEventListener('input', e => {
  if (e.target.tagName === 'INPUT') e.target.classList.remove('error');
});

// Spinner keyframe (injected via JS to avoid extra CSS)
const style = document.createElement('style');
style.textContent = `@keyframes spin { to { transform: rotate(360deg); } }`;
document.head.appendChild(style);

/* ═══════════════════════════════════════════
   INIT
═══════════════════════════════════════════ */
addRow();
initSidebar();
