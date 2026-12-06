// Production Serverless Contact Handler (/api/contact)
// Compatible with Vercel Serverless Functions (Node 18+ built-in fetch, zero extra packages)

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^[+\d\s().-]{7,30}$/;

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const rateLimitStore = new Map();

function getClientIp(req) {
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.length > 0) {
    return forwarded.split(',')[0].trim();
  }
  return req.headers['x-real-ip'] || req.socket?.remoteAddress || 'unknown';
}

function isRateLimited(ip) {
  const now = Date.now();
  const entry = rateLimitStore.get(ip);

  if (!entry || now > entry.resetAt) {
    rateLimitStore.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }

  if (entry.count >= RATE_LIMIT_MAX_REQUESTS) {
    return true;
  }

  entry.count += 1;
  return false;
}

function cleanSingleLine(value, maxLen) {
  if (typeof value !== 'string') return '';
  return value.replace(/[\r\n]+/g, ' ').trim().slice(0, maxLen);
}

function cleanMultiline(value, maxLen) {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function parseBody(body) {
  if (!body) return {};
  if (typeof body === 'string') {
    try {
      return JSON.parse(body);
    } catch {
      return null;
    }
  }
  if (typeof body === 'object') return body;
  return null;
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ success: false, error: 'Method not allowed.' });
  }

  const clientIp = getClientIp(req);
  if (isRateLimited(clientIp)) {
    return res.status(429).json({
      success: false,
      error: 'Too many requests. Please wait a few minutes or email rudravanshi@placingnes.com directly.'
    });
  }

  const payload = parseBody(req.body);
  if (!payload) {
    return res.status(400).json({ success: false, error: 'Invalid JSON request body.' });
  }

  // Honeypot spam trap: return silent 200 to bots
  if (typeof payload.botcheck === 'string' && payload.botcheck.trim().length > 0) {
    return res.status(200).json({ success: true, message: 'Inquiry received.' });
  }

  const name = cleanSingleLine(payload.name, 100);
  const email = cleanSingleLine(payload.email, 254);
  const company = cleanSingleLine(payload.company, 120);
  const phone = cleanSingleLine(payload.phone, 30);
  const service = cleanSingleLine(payload.service, 120);
  const budget = cleanSingleLine(payload.budget, 80);
  const timezone = cleanSingleLine(payload.timezone, 80);
  const ndaRequired = Boolean(payload.ndaRequired);
  const message = cleanMultiline(payload.message, 3000);

  const fieldErrors = {};
  if (name.length < 2) {
    fieldErrors.name = 'Please enter your full name (at least 2 characters).';
  }
  if (!EMAIL_REGEX.test(email)) {
    fieldErrors.email = 'Please enter a valid work email address.';
  }
  if (phone && !PHONE_REGEX.test(phone)) {
    fieldErrors.phone = 'Please enter a valid phone number.';
  }
  if (message.length < 15) {
    fieldErrors.message = 'Please share a brief project scope (at least 15 characters).';
  }

  if (Object.keys(fieldErrors).length > 0) {
    return res.status(400).json({
      success: false,
      error: 'Please correct the highlighted form fields.',
      fieldErrors
    });
  }

  const resendApiKey = process.env.RESEND_API_KEY;
  if (!resendApiKey) {
    console.error('Missing RESEND_API_KEY environment variable.');
    return res.status(503).json({
      success: false,
      error: 'Contact email service is not configured yet. Please email rudravanshi@placingnes.com directly.'
    });
  }

  const toEmail = process.env.CONTACT_TO_EMAIL || 'rudravanshi@placingnes.com';
  const fromEmail = process.env.CONTACT_FROM_EMAIL || 'Placingnes Website <onboarding@resend.dev>';
  const subject = `New Project Inquiry: ${name}${company ? ` (${company})` : ''}`;

  const rows = [
    ['Name', name],
    ['Work Email', email],
    ['Company', company || 'Not provided'],
    ['Phone / WhatsApp', phone || 'Not provided'],
    ['Primary Solution', service || 'Not selected'],
    ['Budget Tier', budget || 'Not selected'],
    ['Preferred Timezone', timezone || 'Not specified'],
    ['Mutual NDA Requested', ndaRequired ? 'Yes' : 'No']
  ];

  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 640px; margin: 0 auto; color: #111;">
      <h2 style="background: #E21818; color: #fff; padding: 14px 18px; margin: 0;">
        New Placingnes Strategy Request
      </h2>
      <table style="width: 100%; border-collapse: collapse; margin-top: 12px;">
        ${rows
          .map(
            ([label, val]) => `
          <tr>
            <td style="padding: 8px 10px; border: 1px solid #ddd; font-weight: bold; width: 36%; background: #f8f8f8;">
              ${escapeHtml(label)}
            </td>
            <td style="padding: 8px 10px; border: 1px solid #ddd;">
              ${escapeHtml(val)}
            </td>
          </tr>`
          )
          .join('')}
      </table>
      <div style="margin-top: 16px; padding: 14px; border: 1px solid #ddd; background: #fafafa;">
        <strong>Project Scope &amp; Growth Objectives:</strong>
        <p style="white-space: pre-wrap; margin: 8px 0 0;">${escapeHtml(message)}</p>
      </div>
    </div>
  `;

  const text = [
    'New Placingnes Strategy Request',
    '================================',
    ...rows.map(([label, val]) => `${label}: ${val}`),
    '',
    'Project Scope & Growth Objectives:',
    message
  ].join('\n');

  try {
    const emailResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject,
        html,
        text
      })
    });

    if (!emailResponse.ok) {
      const errText = await emailResponse.text();
      console.error('Resend API error:', emailResponse.status, errText);
      return res.status(502).json({
        success: false,
        error: 'Unable to deliver your message right now. Please email rudravanshi@placingnes.com directly.'
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Your inquiry has been delivered to our leadership team.'
    });
  } catch (err) {
    console.error('Contact handler failure:', err);
    return res.status(500).json({
      success: false,
      error: 'Unexpected server error. Please email rudravanshi@placingnes.com directly.'
    });
  }
}
