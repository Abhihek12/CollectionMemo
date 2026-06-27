// ===== COLLECTION MEMO APP =====

document.addEventListener('DOMContentLoaded', () => {

  const LS_COMPANY = 'memoApp_company';
  const LS_FORM    = 'memoApp_formData';

  const DEFAULT_COMPANY = {
    name:      'A. K. TRANS',
    tagline:   'FLEET OWNERS & TRANSPORT CONTRACTOR',
    address:   'B-316, Regency Park, Plot No. 2, Sector 5, Kharghar Navi Mumbai - 410210.',
    email:     'asvs1212@gmail.com',
    phone1:    '9819162856',
    phone2:    '9082024378',
    pan:       'BKKPS8139R',
    bank:      'Punjab & Sind Bank',
    branch:    'Masjid Bunder',
    acNo:      '04741100010232',
    ifsc:      'PSIB0000474',
    logoText:  'AKT',
    logoImage: null,
  };

  // Temp state for logo image during modal session
  let tempLogoImage = undefined; // undefined = not touched, null = removed, string = data URL

  // ---- Utility ----

  function getInitials(name) {
    return (name || '')
      .split(/[\s.&,\/\\]+/)
      .filter(w => /[a-zA-Z]/.test(w))
      .map(w => w[0].toUpperCase())
      .slice(0, 3)
      .join('');
  }

  function formatDate(val) {
    if (!val) return '';
    const [y, m, d] = val.split('-');
    return `${d}/${m}/${y}`;
  }

  function esc(s) {
    return (s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  // Compress image to max 200x200 JPEG for localStorage
  function compressImage(file) {
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        const img = new Image();
        img.onload = () => {
          const MAX = 200;
          let w = img.width, h = img.height;
          if (w > h) { h = Math.round(h * MAX / w); w = MAX; }
          else        { w = Math.round(w * MAX / h); h = MAX; }
          const canvas = document.createElement('canvas');
          canvas.width = w;
          canvas.height = h;
          canvas.getContext('2d').drawImage(img, 0, 0, w, h);
          resolve(canvas.toDataURL('image/jpeg', 0.82));
        };
        img.onerror = () => resolve(null);
        img.src = e.target.result;
      };
      reader.onerror = () => resolve(null);
      reader.readAsDataURL(file);
    });
  }

  // ---- Company Profile ----

  function loadCompanyProfile() {
    try {
      const saved = localStorage.getItem(LS_COMPANY);
      return saved ? JSON.parse(saved) : null;
    } catch { return null; }
  }

  function saveCompanyProfile(profile) {
    try {
      localStorage.setItem(LS_COMPANY, JSON.stringify(profile));
    } catch (e) {
      // If quota exceeded (large logo image), save without the image
      if (e.name === 'QuotaExceededError') {
        const slim = { ...profile, logoImage: null };
        localStorage.setItem(LS_COMPANY, JSON.stringify(slim));
        alert('Logo image could not be saved (storage full). Other details were saved.');
      }
    }
  }

  function applyCompanyProfile(p) {
    // Header
    document.getElementById('header_company_name').textContent = p.name;

    // Memo phones
    document.getElementById('p_phone1').textContent = p.phone1;
    document.getElementById('p_phone2').textContent = p.phone2 || '';

    // Memo brand
    document.getElementById('p_company_name').textContent = p.name.toUpperCase();
    applyLogoToMemo(p);

    // Tagline
    document.getElementById('p_tagline').textContent = (p.tagline || '').toUpperCase();

    // Address
    document.getElementById('p_address').innerHTML =
      esc(p.address) + (p.email ? `<br>Email : ${esc(p.email)}` : '');

    // Bank details
    document.getElementById('p_pan').textContent    = p.pan    || '';
    document.getElementById('p_bank').textContent   = p.bank   || '';
    document.getElementById('p_branch').textContent = p.branch || '';
    document.getElementById('p_acno').textContent   = p.acNo   || '';
    document.getElementById('p_ifsc').textContent   = p.ifsc   || '';

    // Signature
    document.getElementById('p_sign_for').textContent = `For ${p.name.toUpperCase()}`;
  }

  function applyLogoToMemo(p) {
    const container = document.getElementById('p_logo_container');
    if (!container) return;

    if (p.logoImage) {
      container.innerHTML = `<img src="${p.logoImage}" alt="${esc(p.logoText || '')}">`;
    } else {
      const initials = esc(p.logoText || getInitials(p.name) || '?');
      // Adjust font size based on length
      const fs = initials.length <= 2 ? 14 : 11;
      container.innerHTML = `
        <svg width="36" height="36" viewBox="0 0 36 36" xmlns="http://www.w3.org/2000/svg">
          <circle cx="18" cy="18" r="17" stroke="white" stroke-width="1.5" fill="none"/>
          <text x="50%" y="54%" text-anchor="middle" dominant-baseline="middle"
            font-family="serif" font-weight="bold" font-size="${fs}" fill="white">${initials}</text>
          <line x1="4" y1="22" x2="32" y2="22" stroke="white" stroke-width="1.2"/>
          <line x1="4" y1="25" x2="32" y2="25" stroke="white" stroke-width="0.7"/>
        </svg>`;
    }
  }

  // ---- Modal ----

  function openModal() {
    const modal = document.getElementById('company-modal');
    modal.classList.add('active');
    showModalStep('choose');
  }

  function closeModal() {
    document.getElementById('company-modal').classList.remove('active');
  }

  function showModalStep(step) {
    document.getElementById('modal-step-choose').style.display = step === 'choose' ? '' : 'none';
    document.getElementById('modal-step-form').style.display   = step === 'form'   ? '' : 'none';

    if (step === 'form') {
      setTimeout(() => {
        const firstInput = document.getElementById('cs_name');
        if (firstInput) firstInput.focus();
      }, 80);
    }
  }

  function prefillCompanyForm(p) {
    const $ = id => document.getElementById(id);

    $('cs_name').value    = p.name    || '';
    $('cs_tagline').value = p.tagline || '';
    $('cs_address').value = p.address || '';
    $('cs_email').value   = p.email   || '';
    $('cs_phone1').value  = p.phone1  || '';
    $('cs_phone2').value  = p.phone2  || '';
    $('cs_pan').value     = (p.pan    || '').toUpperCase();
    $('cs_bank').value    = p.bank    || '';
    $('cs_branch').value  = p.branch  || '';
    $('cs_ac').value      = p.acNo    || '';
    $('cs_ifsc').value    = (p.ifsc   || '').toUpperCase();
    const logoEl = $('cs_logo_text');
    logoEl.value = p.logoText || getInitials(p.name) || '';
    // Mark as auto-filled so typing a new company name updates it
    logoEl.dataset.autoFilled = 'true';

    // Logo image
    tempLogoImage = p.logoImage !== undefined ? p.logoImage : null;
    renderLogoPreview(p.logoImage || null);
  }

  function renderLogoPreview(imageDataUrl) {
    const placeholder = document.getElementById('logo-upload-placeholder');
    const previewWrap = document.getElementById('logo-preview-wrap');
    const previewImg  = document.getElementById('cs_logo_preview');

    if (imageDataUrl) {
      previewImg.src = imageDataUrl;
      placeholder.style.display = 'none';
      previewWrap.style.display = '';
    } else {
      previewImg.src = '';
      placeholder.style.display = '';
      previewWrap.style.display = 'none';
    }
  }

  function readCompanyForm() {
    const v    = id => document.getElementById(id).value.trim();
    const base = DEFAULT_COMPANY;

    const name = v('cs_name') || base.name;

    // If tempLogoImage is undefined (file input untouched), keep existing profile value
    const existingProfile = loadCompanyProfile() || base;
    const logoImage = tempLogoImage !== undefined ? tempLogoImage : existingProfile.logoImage;

    const rawLogoText = v('cs_logo_text').toUpperCase();

    return {
      name,
      tagline:   v('cs_tagline') || base.tagline,
      address:   v('cs_address') || base.address,
      email:     v('cs_email')   || base.email,
      phone1:    v('cs_phone1')  || base.phone1,
      phone2:    v('cs_phone2')  || base.phone2,
      pan:       v('cs_pan').toUpperCase()  || base.pan,
      bank:      v('cs_bank')    || base.bank,
      branch:    v('cs_branch')  || base.branch,
      acNo:      v('cs_ac')      || base.acNo,
      ifsc:      v('cs_ifsc').toUpperCase() || base.ifsc,
      logoText:  rawLogoText || getInitials(name),
      logoImage,
    };
  }

  function initModalEvents() {
    // Auto-fill logo initials from company name
    document.getElementById('cs_name').addEventListener('input', () => {
      const logoInput = document.getElementById('cs_logo_text');
      if (!logoInput.value || logoInput.dataset.autoFilled === 'true') {
        logoInput.value = getInitials(document.getElementById('cs_name').value);
        logoInput.dataset.autoFilled = 'true';
      }
    });

    document.getElementById('cs_logo_text').addEventListener('input', () => {
      document.getElementById('cs_logo_text').dataset.autoFilled = 'false';
    });

    // Logo file upload
    document.getElementById('cs_logo_image').addEventListener('change', async (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const compressed = await compressImage(file);
      if (compressed) {
        tempLogoImage = compressed;
        renderLogoPreview(compressed);
      }
      // Reset file input so same file can be re-selected
      e.target.value = '';
    });

    document.getElementById('btn-remove-logo').addEventListener('click', (e) => {
      e.stopPropagation();
      tempLogoImage = null;
      renderLogoPreview(null);
    });

    // Step navigation
    document.getElementById('btn-use-default').addEventListener('click', () => {
      saveCompanyProfile(DEFAULT_COMPANY);
      applyCompanyProfile(DEFAULT_COMPANY);
      closeModal();
    });

    document.getElementById('btn-setup-company').addEventListener('click', () => {
      const current = loadCompanyProfile() || DEFAULT_COMPANY;
      prefillCompanyForm(current);
      showModalStep('form');
    });

    document.getElementById('btn-form-back').addEventListener('click', () => {
      showModalStep('choose');
    });

    document.getElementById('btn-cs-save').addEventListener('click', () => {
      const profile = readCompanyForm();
      saveCompanyProfile(profile);
      applyCompanyProfile(profile);
      closeModal();
    });

    // Header edit button
    document.getElementById('btn-edit-company').addEventListener('click', () => {
      const current = loadCompanyProfile() || DEFAULT_COMPANY;
      prefillCompanyForm(current);
      openModal();
      showModalStep('form');
    });
  }

  // ---- Memo Form Persistence ----

  const FORM_FIELDS = [
    'f_date','f_ms','f_att','f_vehicle','f_dest',
    'f_from','f_to','f_weight','f_rate',
    'f_freight','f_advance','f_balance','f_payable','f_extra',
  ];

  function saveMemoFormData() {
    const data = {};
    FORM_FIELDS.forEach(id => {
      const el = document.getElementById(id);
      if (el) data[id] = el.value;
    });
    try { localStorage.setItem(LS_FORM, JSON.stringify(data)); } catch {}
  }

  function loadMemoFormData() {
    try {
      const saved = localStorage.getItem(LS_FORM);
      return saved ? JSON.parse(saved) : null;
    } catch { return null; }
  }

  function applyMemoFormData(data) {
    FORM_FIELDS.forEach(id => {
      const el = document.getElementById(id);
      if (el && data[id] !== undefined) el.value = data[id];
    });
  }

  // ---- Form → Preview Sync ----

  const fieldMap = {
    f_date: 'p_date',    f_ms: 'p_ms',       f_att: 'p_att',
    f_vehicle: 'p_vehicle', f_dest: 'p_dest',
    f_from: 'p_from',   f_to: 'p_to',
    f_weight: 'p_weight', f_rate: 'p_rate',
    f_freight: 'p_freight', f_advance: 'p_advance',
    f_balance: 'p_balance', f_payable: 'p_payable',
    f_extra: 'p_extra',
  };

  function syncField(fId) {
    const input   = document.getElementById(fId);
    const preview = document.getElementById(fieldMap[fId]);
    if (!input || !preview) return;
    preview.textContent = fId === 'f_date' ? formatDate(input.value) : input.value.trim();
  }

  function syncAllFields() {
    Object.keys(fieldMap).forEach(syncField);
  }

  function initFormSync() {
    Object.keys(fieldMap).forEach(fId => {
      const input = document.getElementById(fId);
      if (!input) return;
      input.addEventListener('input', () => {
        syncField(fId);
        saveMemoFormData();
      });
    });
  }

  function setDefaultDate() {
    const today = new Date();
    const yyyy  = today.getFullYear();
    const mm    = String(today.getMonth() + 1).padStart(2, '0');
    const dd    = String(today.getDate()).padStart(2, '0');
    const el    = document.getElementById('f_date');
    if (el && !el.value) el.value = `${yyyy}-${mm}-${dd}`;
  }

  // ---- Download / Capture ----

  // Forces memo to render at A4 desktop layout for consistent download output
  // regardless of the device viewport width.
  async function captureMemo() {
    const memo = document.getElementById('memo-preview');

    // Build a list of {element, desktopStyles} pairs.
    // We apply these as inline styles (highest CSS specificity — beats any media query)
    // then restore the originals after capture.
    const overrides = [
      {
        el: memo,
        styles: {
          width: '794px', maxWidth: '794px', minHeight: 'unset',
          boxShadow: 'none', padding: '24px 28px', borderRadius: '4px',
        },
      },
      {
        el: memo.querySelector('.memo-top'),
        styles: {
          display: 'flex', flexDirection: 'row', justifyContent: 'flex-end',
          alignItems: 'flex-start', position: 'relative',
          marginBottom: '8px', minHeight: '32px', gap: '0',
        },
      },
      {
        el: memo.querySelector('.memo-title'),
        styles: {
          position: 'absolute', left: '0', right: '0', top: '0',
          textAlign: 'center', fontSize: '0.9rem', width: 'auto',
          pointerEvents: 'none',
        },
      },
      {
        el: memo.querySelector('.memo-contact'),
        styles: { fontSize: '0.7rem', textAlign: 'right', lineHeight: '1.5' },
      },
      {
        el: memo.querySelector('.memo-brand'),
        styles: {
          display: 'grid', gridTemplateColumns: '48px 1fr 48px',
          gap: '0 12px', margin: '6px 0 8px',
        },
      },
      {
        el: memo.querySelector('.memo-logo'),
        styles: { width: '48px', height: '48px' },
      },
      {
        el: memo.querySelector('.memo-logo svg'),
        styles: { width: '36px', height: '36px' },
      },
      {
        el: memo.querySelector('.memo-company-name'),
        styles: { fontSize: '2rem' },
      },
      {
        el: memo.querySelector('.memo-tagline'),
        styles: { fontSize: '0.75rem', margin: '4px 0 8px', textAlign: 'center' },
      },
      {
        el: memo.querySelector('.memo-address'),
        styles: { fontSize: '0.68rem', padding: '8px 0', marginBottom: '12px', lineHeight: '1.5' },
      },
      // Every two-column grid → force two columns
      ...Array.from(memo.querySelectorAll('.memo-two-col')).map(el => ({
        el,
        styles: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 1rem', marginBottom: '8px' },
      })),
      // Every field row → desktop font + spacing
      ...Array.from(memo.querySelectorAll('.memo-field-row')).map(el => ({
        el,
        styles: { fontSize: '0.78rem', marginBottom: '8px', gap: '6px', display: 'flex', alignItems: 'baseline' },
      })),
      // Every field line → desktop font + sizing
      ...Array.from(memo.querySelectorAll('.memo-field-line')).map(el => ({
        el,
        styles: { fontSize: '0.78rem', minHeight: '16px', padding: '0 4px' },
      })),
      {
        el: memo.querySelector('.memo-dear'),
        styles: { fontSize: '0.78rem', marginBottom: '6px' },
      },
      {
        el: memo.querySelector('.memo-para'),
        styles: { fontSize: '0.78rem', marginBottom: '8px' },
      },
      ...Array.from(memo.querySelectorAll('.memo-notice')).map(el => ({
        el,
        styles: { fontSize: '0.68rem', lineHeight: '1.5', marginBottom: '8px' },
      })),
      {
        el: memo.querySelector('.memo-footer-grid'),
        styles: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 1rem', marginTop: '8px' },
      },
      {
        el: memo.querySelector('.memo-bank-info'),
        styles: { fontSize: '0.68rem', lineHeight: '1.7' },
      },
      {
        el: memo.querySelector('.memo-sign'),
        styles: {
          display: 'flex', flexDirection: 'column', alignItems: 'flex-end',
          textAlign: 'right', fontSize: '0.75rem', paddingTop: '8px', gap: '30px',
        },
      },
      {
        el: memo.querySelector('.memo-sign-for'),
        styles: { fontSize: '0.85rem' },
      },
    ].filter(item => item.el != null);

    // Save old inline values and stamp desktop values directly on elements
    const saved = overrides.map(({ el, styles }) => {
      const prev = {};
      Object.keys(styles).forEach(prop => {
        prev[prop] = el.style[prop];
        el.style[prop] = styles[prop];
      });
      return { el, prev };
    });

    // Two frames for the browser to reflow with the new inline styles
    await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));

    try {
      return await html2canvas(memo, {
        scale: 2.5,
        useCORS: true,
        backgroundColor: '#ffffff',
        logging: false,
      });
    } finally {
      // Restore every element's original inline style
      saved.forEach(({ el, prev }) => {
        Object.keys(prev).forEach(prop => {
          el.style[prop] = prev[prop];
        });
      });
    }
  }

  function getFileBaseName() {
    const p       = loadCompanyProfile() || DEFAULT_COMPANY;
    const company = p.name.replace(/[^a-zA-Z0-9]+/g, '_').replace(/^_|_$/g, '');
    const ms      = document.getElementById('f_ms').value.trim().replace(/[^a-zA-Z0-9]+/g, '_') || 'memo';
    const date    = document.getElementById('f_date').value || 'date';
    return `${company}_Memo_${ms}_${date}`;
  }

  function initDownloadButtons() {
    const PDF_ICON  = `<svg class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="12" y1="18" x2="12" y2="12"/><line x1="9" y1="15" x2="15" y2="15"/></svg> Download PDF`;
    const JPEG_ICON = `<svg class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg> Download JPEG`;

    document.getElementById('btn-jpeg').addEventListener('click', async () => {
      const btn = document.getElementById('btn-jpeg');
      btn.classList.add('loading');
      btn.textContent = 'Generating…';
      try {
        const canvas = await captureMemo();
        const link   = document.createElement('a');
        link.download = getFileBaseName() + '.jpg';
        link.href = canvas.toDataURL('image/jpeg', 0.95);
        link.click();
      } catch (err) {
        alert('Error generating image. Please try again.');
        console.error(err);
      }
      btn.classList.remove('loading');
      btn.innerHTML = JPEG_ICON;
    });

    document.getElementById('btn-pdf').addEventListener('click', async () => {
      const btn = document.getElementById('btn-pdf');
      btn.classList.add('loading');
      btn.textContent = 'Generating…';
      try {
        const { jsPDF } = window.jspdf;
        const canvas    = await captureMemo();
        const imgData   = canvas.toDataURL('image/jpeg', 0.95);

        const pdf    = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
        const pageW  = pdf.internal.pageSize.getWidth();   // 210mm
        const pageH  = pdf.internal.pageSize.getHeight();  // 297mm
        const margin = 8;

        const imgW = canvas.width;
        const imgH = canvas.height;

        let finalW = pageW - margin * 2;
        let finalH = (finalW * imgH) / imgW;

        if (finalH > pageH - margin * 2) {
          finalH = pageH - margin * 2;
          finalW = (finalH * imgW) / imgH;
        }

        const x = (pageW - finalW) / 2;
        pdf.addImage(imgData, 'JPEG', x, margin, finalW, finalH);
        pdf.save(getFileBaseName() + '.pdf');
      } catch (err) {
        alert('Error generating PDF. Please try again.');
        console.error(err);
      }
      btn.classList.remove('loading');
      btn.innerHTML = PDF_ICON;
    });
  }

  // ---- Init ----

  function init() {
    initModalEvents();
    initFormSync();
    initDownloadButtons();

    // Apply saved company or show setup modal
    const savedCompany = loadCompanyProfile();
    if (savedCompany) {
      applyCompanyProfile(savedCompany);
    } else {
      openModal();
    }

    // Restore saved memo form data
    const savedForm = loadMemoFormData();
    if (savedForm) {
      applyMemoFormData(savedForm);
    }

    // Set today's date only if nothing was restored
    setDefaultDate();

    // Sync all fields to preview
    syncAllFields();
  }

  init();

});
