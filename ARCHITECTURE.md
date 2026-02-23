# Architecture Document
## A. K. Trans — Collection Memo Web App

---

## 1. System Overview

This is a **100% static single-page application (SPA)** with no backend. All logic runs in the browser.

```
┌─────────────────────────────────────────────┐
│              Browser (Client)               │
│                                             │
│  ┌──────────┐   ┌──────────┐  ┌─────────┐  │
│  │   Form   │──▶│ Preview  │  │Download │  │
│  │  (HTML)  │   │ (HTML)   │  │ Handler │  │
│  └──────────┘   └──────────┘  └─────────┘  │
│       │               │            │        │
│       └───────────────┴────────────┘        │
│                    JS Logic                 │
│                                             │
│  ┌──────────────────────────────────────┐   │
│  │         html2canvas + jsPDF          │   │
│  │    (CDN — loaded once at startup)    │   │
│  └──────────────────────────────────────┘   │
└─────────────────────────────────────────────┘
            │
            ▼
     Netlify CDN (Static Hosting)
```

---

## 2. Tech Stack

| Layer | Technology | Reason |
|-------|-----------|--------|
| Markup | HTML5 | Universal, no build step |
| Styling | CSS3 (custom, no framework) | Zero dependencies, full control |
| Logic | Vanilla JavaScript (ES6+) | No build tools needed |
| PDF Generation | jsPDF (CDN) | Free, browser-native |
| Image Capture | html2canvas (CDN) | Renders DOM to canvas |
| Hosting | Netlify Free Tier | Free, Git-based CI/CD |
| Fonts | Google Fonts (CDN) | Free, beautiful typography |

---

## 3. File Structure

```
ak-trans-memo/
├── index.html          # Main app (form + preview in one page)
├── style.css           # All styles (form, preview/memo, responsive)
├── app.js              # Form logic, preview sync, download handlers
├── netlify.toml        # Netlify config
├── PRD.md              # Product requirements
├── ARCHITECTURE.md     # This file
├── DEPLOYMENT.md       # Deployment guide
├── CHANGELOG.md        # Version history
└── README.md           # Project overview
```

---

## 4. Data Flow

```
User fills form
      │
      ▼
JS reads form values (input event)
      │
      ▼
JS injects values into #memo-preview DOM
      │
      ▼
User clicks "Download PDF"
      │
      ├──▶ html2canvas captures #memo-preview
      │         │
      │         ▼
      │    Canvas → jsPDF → .pdf blob → download
      │
      └──▶ User clicks "Download JPEG"
                │
                ▼
           html2canvas captures #memo-preview
                │
                ▼
           Canvas → .toDataURL('image/jpeg') → download
```

---

## 5. Component Breakdown

### 5.1 Form Component (`#memo-form`)
- Left panel on desktop, stacked on mobile
- All fields mirror the physical memo
- Auto-calculation: Balance = Freight − Advance (JS)
- Date defaults to today

### 5.2 Preview Component (`#memo-preview`)
- Right panel on desktop, below form on mobile
- Mirrors the exact layout of the A. K. Trans letterhead
- Contains all static company details (pre-filled)
- Dynamic fields updated in real-time via JS

### 5.3 Download Handler (`app.js`)
- `downloadPDF()`: Uses html2canvas → jsPDF
- `downloadJPEG()`: Uses html2canvas → toDataURL → anchor download
- Scale factor: 2x for high-DPI output

---

## 6. CDN Dependencies

```html
<!-- jsPDF -->
<script src="https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js"></script>

<!-- html2canvas -->
<script src="https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js"></script>

<!-- Google Fonts -->
<link href="https://fonts.googleapis.com/css2?family=Source+Serif+4&family=DM+Sans&display=swap" rel="stylesheet">
```

No npm, no build step, no Node.js required.

---

## 7. Hosting Architecture (Netlify)

```
GitHub Repo
    │
    ▼  (auto-deploy on push)
Netlify Build
    │ (publish dir: /)
    ▼
Netlify CDN Edge Nodes
    │
    ▼
End User Browser
```

- **Build command:** None (pure static)
- **Publish directory:** `/` (root)
- **HTTPS:** Auto-provisioned by Netlify
- **Custom domain:** Optional (free subdomain: `ak-trans-memo.netlify.app`)

---

## 8. Security Considerations

- No user data is sent to any server
- All processing is client-side only
- No cookies, no tracking, no analytics
- Company bank details in the template are static (already public on the physical memo)

