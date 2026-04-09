# 🚛 Transport Bill Generator — v2.0

Professional Transport Invoice Builder for Priyesh Roadways.
Generates a **black & white A4 PDF** that exactly matches the original bill format.

---

## 📁 Files

```
index.html    ← Main UI (mobile-first form)
style.css     ← Clean, responsive styles
script.js     ← Table logic + PDF generation (client-side, jsPDF)
server.js     ← Optional Node.js server (static serve + email)
package.json  ← npm dependencies
```

---

## ▶️ Option 1 — Open Directly (No Server Needed)

Just open `index.html` in any browser. **No installation required.**
PDF is generated entirely in the browser using jsPDF.

---

## ▶️ Option 2 — Run with Node.js

```bash
npm install
npm start
# Open http://localhost:3000
```

---

## 🌐 FREE DEPLOYMENT OPTIONS

### 🟢 Option A — Netlify (Recommended, easiest)

**Steps:**
1. Go to https://netlify.com → Sign up free
2. Drag & drop your folder (index.html + style.css + script.js) onto the Netlify dashboard
3. Your app is live instantly at `https://random-name.netlify.app`
4. To set custom domain: Site Settings → Domain Management

**That's it. 3 files, zero config.**

---

### 🟡 Option B — Vercel

**Steps:**
1. Go to https://vercel.com → Sign up with GitHub
2. Install Vercel CLI: `npm i -g vercel`
3. In your project folder: `vercel`
4. Follow prompts → live in 60 seconds

---

### 🔵 Option C — GitHub Pages (Free, permanent)

**Steps:**
1. Create a free GitHub account at https://github.com
2. Create a new repository (e.g., `billgen`)
3. Upload `index.html`, `style.css`, `script.js`
4. Go to Settings → Pages → Source: "main" branch → Save
5. Live at `https://yourusername.github.io/billgen`

---

### 🟠 Option D — Render (For Node.js server with email feature)

**Steps:**
1. Go to https://render.com → Sign up free
2. New → Web Service → Connect GitHub repo
3. Build command: `npm install`
4. Start command: `node server.js`
5. Add environment variables (SMTP_USER, SMTP_PASS etc.)
6. Deploy → live URL provided

---

## ✉️ Email Feature Setup (Optional)

Set these environment variables before running the server:

```bash
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=yourgmail@gmail.com
SMTP_PASS=your_16char_app_password
```

**Getting Gmail App Password:**
1. Google Account → Security → 2-Step Verification (enable it)
2. Security → App Passwords → Select "Mail" → Generate
3. Use the 16-character password as SMTP_PASS

---

## 📋 PDF Format

The generated PDF exactly matches the original Priyesh Roadways bill:
- A4 portrait, black & white
- Double border (thick outer + thin inner)
- `|| Jai Malhar ||` salutation
- Company name centered, bold
- Bill No + Date row
- M/S. Client row
- Consignment table with 9 columns (LR No, Date, Vehicle, From, To, Particular, Weight, Rate, Amount)
- Empty Receipt row (optional)
- Bank Details + Summary (Total Amount / Advance / Balance) side by side
- Footer: Terms & Conditions + Authorised Signatory

---

## 💡 Notes

- **No auto-calculation** — all amounts are manually entered
- Works offline after first load (jsPDF loaded from CDN once)
- Mobile-friendly: entry cards shown on mobile, table shown on desktop/tablet
- PDF filename auto-generated: `Bill_[BillNo]_[ClientName].pdf`
