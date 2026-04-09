/**
 * TRANSPORT BILL GENERATOR — server.js
 * ══════════════════════════════════════
 * Optional Node.js + Express backend.
 *
 * The app works 100% client-side (no server needed for PDF).
 * This server provides:
 *   1. Static file serving → open http://localhost:3000
 *   2. POST /send-email    → email PDF via Nodemailer (optional)
 *   3. GET  /health        → health check
 *
 * HOW TO RUN:
 *   npm install
 *   node server.js
 *   → Open http://localhost:3000
 *
 * FOR EMAIL FEATURE, set environment variables:
 *   SMTP_HOST  (default: smtp.gmail.com)
 *   SMTP_PORT  (default: 587)
 *   SMTP_USER  your Gmail address
 *   SMTP_PASS  your Gmail App Password (not regular password)
 */

'use strict';

const express    = require('express');
const path       = require('path');
const nodemailer = require('nodemailer');

const app  = express();
const PORT = process.env.PORT || 3000;

/* ─── Middleware ─── */
app.use(express.json({ limit: '20mb' }));
app.use(express.urlencoded({ extended: true, limit: '20mb' }));

/* ─── Static files (index.html, style.css, script.js) ─── */
app.use(express.static(path.join(__dirname)));

/* ─── Routes ─── */

// Root
app.get('/', (_req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

// Health check
app.get('/health', (_req, res) => {
  res.json({ status: 'ok', time: new Date().toISOString() });
});

/**
 * POST /send-email
 * Body: { recipientEmail, subject, message, pdfBase64, filename }
 *
 * Example body:
 * {
 *   "recipientEmail": "client@example.com",
 *   "subject": "Invoice PR_2025-26_4",
 *   "message": "Please find the invoice attached.",
 *   "pdfBase64": "<base64 string>",
 *   "filename": "Invoice_PR_2025-26_4.pdf"
 * }
 */
app.post('/send-email', async (req, res) => {
  const { recipientEmail, subject, message, pdfBase64, filename } = req.body;

  if (!recipientEmail || !pdfBase64) {
    return res.status(400).json({
      error: 'recipientEmail and pdfBase64 are required.',
    });
  }

  // Check SMTP credentials are configured
  if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
    return res.status(503).json({
      error: 'SMTP not configured. Set SMTP_USER and SMTP_PASS environment variables.',
    });
  }

  try {
    const transporter = nodemailer.createTransport({
      host:   process.env.SMTP_HOST || 'smtp.gmail.com',
      port:   parseInt(process.env.SMTP_PORT || '587'),
      secure: process.env.SMTP_PORT === '465',
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    const info = await transporter.sendMail({
      from:    `"Transport Bill Generator" <${process.env.SMTP_USER}>`,
      to:      recipientEmail,
      subject: subject    || 'Transport Invoice',
      text:    message    || 'Please find the invoice attached.',
      attachments: [{
        filename:    filename    || 'Invoice.pdf',
        content:     pdfBase64,
        encoding:    'base64',
        contentType: 'application/pdf',
      }],
    });

    res.json({ success: true, messageId: info.messageId });
  } catch (err) {
    console.error('[email error]', err.message);
    res.status(500).json({ error: 'Failed to send email.', detail: err.message });
  }
});

/* ─── Start ─── */
app.listen(PORT, () => {
  console.log('\n🚛  Transport Bill Generator');
  console.log(`    http://localhost:${PORT}\n`);
  console.log('    PDF generation: client-side (no backend needed)');
  console.log('    Email endpoint: POST /send-email (requires SMTP env vars)\n');
});

module.exports = app;
