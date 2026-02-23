# A. K. Trans — Collection Memo Web App

> Digital collection memo generator for A. K. Trans — Fleet Owners & Transport Contractor, Navi Mumbai.

---

## What It Does

Fill in a form → See live preview → Download as **PDF** or **JPEG**

The generated memo matches the official A. K. Trans letterhead exactly, with all company details pre-filled.

---

## Quick Start

```bash
# No installation needed. Just open:
open index.html
# OR deploy to Netlify (see DEPLOYMENT.md)
```

---

## Tech Stack

- **HTML + CSS + Vanilla JS** — No build tools, no Node.js
- **jsPDF** — PDF generation
- **html2canvas** — Memo screenshot for JPEG/PDF
- **Netlify** — Free static hosting

---

## Project Files

| File | Purpose |
|------|---------|
| `index.html` | Main app — form + preview |
| `style.css` | All styles |
| `app.js` | Form logic + download handlers |
| `netlify.toml` | Netlify deployment config |
| `PRD.md` | Product requirements |
| `ARCHITECTURE.md` | Technical architecture |
| `DEPLOYMENT.md` | How to deploy |
| `CHANGELOG.md` | Version history |

---

## Deploy

See [DEPLOYMENT.md](./DEPLOYMENT.md) for step-by-step Netlify deployment.

---

## Company Info (Pre-filled in Template)

- **Company:** A. K. Trans
- **Address:** B-316, Regency Park, Plot No. 2, Sector 5, Kharghar, Navi Mumbai - 410210
- **PAN:** BKKPS8139R
- **Bank:** Punjab & Sind Bank, Masjid Bunder
- **A/C No.:** 04741100010232
- **IFSC:** PSIB0000474

