# Deployment Guide
## A. K. Trans — Collection Memo Web App

---

## Deploy to Netlify (Free Tier) — 3 Steps

### Prerequisites
- GitHub account (free)
- Netlify account (free at netlify.com)

---

## Option A: Deploy via GitHub (Recommended)

### Step 1 — Push to GitHub

```bash
# In the project folder
git init
git add .
git commit -m "Initial commit: AK Trans Collection Memo App"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/ak-trans-memo.git
git push -u origin main
```

### Step 2 — Connect Netlify to GitHub

1. Go to [netlify.com](https://netlify.com) → Log in
2. Click **"Add new site"** → **"Import an existing project"**
3. Choose **GitHub** → Authorize Netlify
4. Select your `ak-trans-memo` repository
5. Build settings:
   - **Build command:** *(leave empty)*
   - **Publish directory:** `.` or `/`
6. Click **"Deploy site"**

### Step 3 — Access Your App

- Netlify gives a URL like: `https://random-name-123.netlify.app`
- To customize: Site settings → Domain management → Add custom subdomain
- Example: `https://ak-trans-memo.netlify.app`

---

## Option B: Drag & Drop Deploy (Fastest)

1. Go to [app.netlify.com/drop](https://app.netlify.com/drop)
2. Drag your entire `ak-trans-memo/` folder onto the page
3. Done! You get a live URL instantly.

---

## netlify.toml Configuration

The included `netlify.toml` handles:
- Setting the publish directory
- Cache headers for CDN assets
- Security headers

---

## Updating the App

### Via GitHub (Option A):
```bash
# Make your changes, then:
git add .
git commit -m "Update: description of change"
git push
# Netlify auto-deploys in ~30 seconds
```

### Via Drag & Drop (Option B):
- Go to your Netlify dashboard → Your site → Deploys
- Drag the updated folder again

---

## Custom Domain (Optional, Free)

1. Netlify Dashboard → Site → Domain settings
2. Add custom domain (e.g., `memo.aktrans.in`)
3. Update DNS records at your domain registrar (Netlify provides instructions)
4. SSL certificate is auto-provisioned free via Let's Encrypt

---

## Troubleshooting

| Issue | Fix |
|-------|-----|
| Download button doesn't work | Check browser console; ensure CDN scripts loaded |
| Preview not updating | Hard refresh (Ctrl+Shift+R) to clear cache |
| Fonts not loading | Check internet connection (Google Fonts CDN) |
| PDF is blurry | This is the scale:2 render, should be sharp |

