# 🖥️ Running the Project Locally

## Quick Start Guide

Since this is a **static HTML site** with no build process, you have multiple easy options:

---

## ✅ Option 1: Live Server (VS Code) - **RECOMMENDED**

If you're using Visual Studio Code:

1. **Install Live Server Extension:**
   - Open VS Code
   - Go to Extensions (Ctrl+Shift+X)
   - Search for "Live Server"
   - Install by Ritwick Dey

2. **Run the Project:**
   - Right-click on `index.html`
   - Select **"Open with Live Server"**
   - Browser opens automatically at `http://localhost:5500`
   - **Auto-refresh on file changes!** 🔄

---

## ✅ Option 2: Python HTTP Server

If you have Python installed:

### Python 3.x:
```bash
cd "c:/Users/DELL/Desktop/XXXX/CollectionMemo"
python -m http.server 8000
```

### Python 2.x:
```bash
cd "c:/Users/DELL/Desktop/XXXX/CollectionMemo"
python -m SimpleHTTPServer 8000
```

Then open: **http://localhost:8000**

---

## ✅ Option 3: Node.js HTTP Server

If you have Node.js installed:

### Using npx (no installation):
```bash
cd "c:/Users/DELL/Desktop/XXXX/CollectionMemo"
npx serve .
```

### Or install serve globally:
```bash
npm install -g serve
cd "c:/Users/DELL/Desktop/XXXX/CollectionMemo"
serve
```

Then open: **http://localhost:3000** (or port shown in terminal)

---

## ✅ Option 4: Direct File Opening (Limited)

**Simplest but has limitations:**

1. Navigate to: `c:\Users\DELL\Desktop\XXXX\CollectionMemo`
2. Double-click `index.html`
3. Opens in your default browser

**⚠️ Limitations:**
- Some browsers may block CDN scripts due to CORS
- PDF/JPEG download might not work properly
- Use a local server for full functionality

---

## ✅ Option 5: PHP Built-in Server

If you have PHP installed:

```bash
cd "c:/Users/DELL/Desktop/XXXX/CollectionMemo"
php -S localhost:8000
```

Then open: **http://localhost:8000**

---

## 📋 Quick Command Reference

| Method | Command | URL | Auto-Reload |
|--------|---------|-----|-------------|
| VS Code Live Server | Right-click → Open with Live Server | localhost:5500 | ✅ Yes |
| Python 3 | `python -m http.server 8000` | localhost:8000 | ❌ No |
| Node (npx) | `npx serve .` | localhost:3000 | ❌ No |
| Node (serve) | `serve` | localhost:3000 | ❌ No |
| PHP | `php -S localhost:8000` | localhost:8000 | ❌ No |
| Direct Open | Double-click index.html | file:/// | ❌ No |

---

## 🧪 Testing the Application Locally

Once running, test these features:

### 1. Form Input
- [ ] Fill in Date (should default to today)
- [ ] Enter Company name (M/s)
- [ ] Enter Contact person (Att. Mr.)
- [ ] Fill Vehicle Number
- [ ] Complete all fields

### 2. Live Preview
- [ ] Preview updates as you type
- [ ] Date formats correctly (DD/MM/YYYY)
- [ ] All fields appear in preview

### 3. Auto-Calculation
- [ ] Enter Freight amount (e.g., 10000)
- [ ] Enter Advance amount (e.g., 3000)
- [ ] Balance should auto-calculate (7000)

### 4. Downloads
- [ ] Click "Download PDF"
- [ ] PDF generates and downloads
- [ ] Click "Download JPEG"
- [ ] JPEG generates and downloads

### 5. Responsive Design
- [ ] Resize browser window
- [ ] Test mobile view (press F12 → Toggle device toolbar)
- [ ] Check tablet view

---

## 🔍 Browser Developer Tools

Press **F12** to open Developer Tools:

- **Console Tab:** Check for JavaScript errors
- **Network Tab:** Verify CDN scripts load (html2canvas, jsPDF)
- **Elements Tab:** Inspect HTML structure
- **Responsive Mode:** Test mobile layouts

---

## 🚨 Troubleshooting

### Issue: Buttons don't work
**Solution:** Check Console (F12) for errors. Verify CDN scripts loaded:
- `html2canvas.min.js`
- `jspdf.umd.min.js`

### Issue: Fonts look different
**Solution:** Check internet connection (Google Fonts require online access)

### Issue: PDF is blank
**Solution:**
1. Check Console for errors
2. Verify running via HTTP server (not file://)
3. Try different browser (Chrome/Edge recommended)

### Issue: Preview doesn't update
**Solution:**
1. Hard refresh: `Ctrl + Shift + R` (Windows) or `Cmd + Shift + R` (Mac)
2. Clear browser cache
3. Check Console for JavaScript errors

---

## 💻 Recommended Setup for Development

1. **Editor:** Visual Studio Code
2. **Extension:** Live Server
3. **Browser:** Chrome or Edge (best DevTools)
4. **Process:**
   - Open project in VS Code
   - Right-click `index.html` → Open with Live Server
   - Edit files → See changes instantly

---

## 🎯 Quick Start (Copy-Paste)

### Windows (PowerShell/CMD):
```bash
cd "c:\Users\DELL\Desktop\XXXX\CollectionMemo"

# Choose one:
python -m http.server 8000        # If Python installed
npx serve .                       # If Node.js installed
php -S localhost:8000             # If PHP installed
```

### Then open:
```
http://localhost:8000
```

---

## 📱 Testing on Mobile Device

### Option 1: Network Testing
1. Run local server on your computer
2. Find your computer's IP address:
   ```bash
   ipconfig    # Windows
   ifconfig    # Mac/Linux
   ```
3. On mobile (same WiFi), open:
   ```
   http://YOUR_IP_ADDRESS:8000
   ```

### Option 2: Deploy to Netlify
- Fastest way to test on real mobile
- Deploy takes 30 seconds
- Get real HTTPS URL
- Share with anyone

---

## ✅ Verification Checklist

Before deploying, verify locally:

- [ ] All form fields work
- [ ] Live preview updates correctly
- [ ] Auto-calculation works (Balance = Freight - Advance)
- [ ] PDF downloads successfully
- [ ] JPEG downloads successfully
- [ ] Mobile responsive view works
- [ ] No console errors
- [ ] CDN scripts load properly
- [ ] Fonts load correctly
- [ ] Logo/branding displays

---

**Need help?** Check the browser Console (F12) for error messages!
