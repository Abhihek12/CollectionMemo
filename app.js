// ===== A. K. TRANS — COLLECTION MEMO APP =====

document.addEventListener('DOMContentLoaded', () => {

  // --- Form fields mapped to preview elements ---
  const fieldMap = {
    f_date:        'p_date',
    f_ms:          'p_ms',
    f_att:         'p_att',
    f_vehicle:     'p_vehicle',
    f_dest:        'p_dest',
    f_from:        'p_from',
    f_to:          'p_to',
    f_weight:      'p_weight',
    f_rate:        'p_rate',
    f_freight:     'p_freight',
    f_advance:     'p_advance',
    f_balance:     'p_balance',
    f_payable:     'p_payable',
    f_extra:       'p_extra',
  };

  // Set today's date as default
  const today = new Date();
  const yyyy = today.getFullYear();
  const mm   = String(today.getMonth() + 1).padStart(2, '0');
  const dd   = String(today.getDate()).padStart(2, '0');
  document.getElementById('f_date').value = `${yyyy}-${mm}-${dd}`;
  document.getElementById('p_date').textContent = `${dd}/${mm}/${yyyy}`;

  // --- Format date for display ---
  function formatDate(val) {
    if (!val) return '';
    const [y, m, d] = val.split('-');
    return `${d}/${m}/${y}`;
  }

  // --- Auto-calculate Balance ---
  function calcBalance() {
    const freight = parseFloat(document.getElementById('f_freight').value) || 0;
    const advance = parseFloat(document.getElementById('f_advance').value) || 0;
    const balance = freight - advance;
    document.getElementById('f_balance').value = balance !== 0 ? balance.toFixed(2) : '';
    document.getElementById('p_balance').textContent = balance !== 0 ? balance.toFixed(2) : '';
  }

  // --- Live sync form → preview ---
  Object.keys(fieldMap).forEach(fId => {
    const input = document.getElementById(fId);
    const previewEl = document.getElementById(fieldMap[fId]);
    if (!input || !previewEl) return;

    input.addEventListener('input', () => {
      let val = input.value.trim();

      if (fId === 'f_date') {
        previewEl.textContent = formatDate(val);
      } else {
        previewEl.textContent = val;
      }

      if (fId === 'f_freight' || fId === 'f_advance') {
        calcBalance();
      }
    });
  });

  // --- Download as JPEG ---
  document.getElementById('btn-jpeg').addEventListener('click', async () => {
    const btn = document.getElementById('btn-jpeg');
    btn.classList.add('loading');
    btn.textContent = 'Generating…';

    try {
      const canvas = await html2canvas(document.getElementById('memo-preview'), {
        scale: 2.5,
        useCORS: true,
        backgroundColor: '#ffffff',
        logging: false,
      });

      const link = document.createElement('a');
      const ms = document.getElementById('f_ms').value.trim() || 'memo';
      const date = document.getElementById('f_date').value || 'date';
      link.download = `AKTrans_Memo_${ms}_${date}.jpg`;
      link.href = canvas.toDataURL('image/jpeg', 0.95);
      link.click();
    } catch (err) {
      alert('Error generating image. Please try again.');
      console.error(err);
    }

    btn.classList.remove('loading');
    btn.innerHTML = `<svg class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg> Download JPEG`;
  });

  // --- Download as PDF ---
  document.getElementById('btn-pdf').addEventListener('click', async () => {
    const btn = document.getElementById('btn-pdf');
    btn.classList.add('loading');
    btn.textContent = 'Generating…';

    try {
      const { jsPDF } = window.jspdf;
      const memo = document.getElementById('memo-preview');
      
      const canvas = await html2canvas(memo, {
        scale: 2.5,
        useCORS: true,
        backgroundColor: '#ffffff',
        logging: false,
      });

      const imgData = canvas.toDataURL('image/jpeg', 0.95);
      
      // A4 size: 210mm x 297mm
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4',
      });

      const pageW = pdf.internal.pageSize.getWidth();
      const pageH = pdf.internal.pageSize.getHeight();

      const imgW = canvas.width;
      const imgH = canvas.height;
      const ratio = imgW / imgH;

      let finalW = pageW - 20; // 10mm margin each side
      let finalH = finalW / ratio;

      if (finalH > pageH - 20) {
        finalH = pageH - 20;
        finalW = finalH * ratio;
      }

      const x = (pageW - finalW) / 2;
      const y = 10;

      pdf.addImage(imgData, 'JPEG', x, y, finalW, finalH);

      const ms = document.getElementById('f_ms').value.trim() || 'memo';
      const date = document.getElementById('f_date').value || 'date';
      pdf.save(`AKTrans_Memo_${ms}_${date}.pdf`);

    } catch (err) {
      alert('Error generating PDF. Please try again.');
      console.error(err);
    }

    btn.classList.remove('loading');
    btn.innerHTML = `<svg class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="12" y1="18" x2="12" y2="12"/><line x1="9" y1="15" x2="15" y2="15"/></svg> Download PDF`;
  });

});
