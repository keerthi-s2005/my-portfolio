import crypto from 'node:crypto';
import {
  CONTACT_LIMITS,
  normalizeInquiryType,
  hasControlCharacters,
  sanitizeHeaderText,
  validateContactForm,
} from '../src/utils/validation.js';

export const OFFICIAL_RECEIVER_EMAIL = 'keerthigasris2805@gmail.com';
const MAX_BODY_BYTES = 16 * 1024; // 16 KB request limit
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const RATE_LIMIT_MAX_REQUESTS = 5;
const DUPLICATE_WINDOW_MS = 60 * 1000; // 60 seconds
const RESEND_TIMEOUT_MS = 10 * 1000; // 10 seconds

const HTML_ESCAPE_MAP = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
};

export function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, (ch) => HTML_ESCAPE_MAP[ch]);
}

function getClientIp(req) {
  const forwarded = req.headers?.['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.trim()) {
    return forwarded.split(',')[0].trim();
  }
  const realIp = req.headers?.['x-real-ip'];
  if (typeof realIp === 'string' && realIp.trim()) {
    return realIp.trim();
  }
  return req.socket?.remoteAddress || 'unknown';
}

function sendJson(res, statusCode, payload, extraHeaders = {}) {
  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  for (const [k, v] of Object.entries(extraHeaders)) {
    res.setHeader(k, v);
  }
  res.end(JSON.stringify(payload));
}

async function readJsonBody(req) {
  const contentLengthHeader = req.headers?.['content-length'];
  if (contentLengthHeader !== undefined) {
    const parsedLength = Number(contentLengthHeader);
    if (Number.isFinite(parsedLength) && parsedLength > MAX_BODY_BYTES) {
      const err = new Error('Payload too large');
      err.statusCode = 413;
      throw err;
    }
  }

  if (req.body !== undefined && req.body !== null) {
    if (typeof req.body === 'object' && !Buffer.isBuffer(req.body)) {
      const serializedSize = Buffer.byteLength(JSON.stringify(req.body), 'utf8');
      if (serializedSize > MAX_BODY_BYTES) {
        const err = new Error('Payload too large');
        err.statusCode = 413;
        throw err;
      }
      return req.body;
    }
    if (typeof req.body === 'string' || Buffer.isBuffer(req.body)) {
      const raw = Buffer.isBuffer(req.body) ? req.body.toString('utf8') : req.body;
      if (Buffer.byteLength(raw, 'utf8') > MAX_BODY_BYTES) {
        const err = new Error('Payload too large');
        err.statusCode = 413;
        throw err;
      }
      return JSON.parse(raw);
    }
  }

  const chunks = [];
  let totalBytes = 0;
  for await (const chunk of req) {
    const buf = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
    totalBytes += buf.length;
    if (totalBytes > MAX_BODY_BYTES) {
      const err = new Error('Payload too large');
      err.statusCode = 413;
      throw err;
    }
    chunks.push(buf);
  }

  const rawText = Buffer.concat(chunks).toString('utf8').trim();
  if (!rawText) {
    const err = new Error('Empty request body');
    err.statusCode = 400;
    throw err;
  }
  return JSON.parse(rawText);
}

export function buildContactEmail({ name, email, inquiryType, message, submittedAt }) {
  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeCategory = escapeHtml(inquiryType);
  const safeMessageHtml = escapeHtml(message).replace(/\r?\n/g, '<br />');

  const istDate = new Intl.DateTimeFormat('en-IN', {
    dateStyle: 'medium',
    timeStyle: 'short',
    timeZone: 'Asia/Kolkata',
  }).format(submittedAt);
  const utcIso = submittedAt.toISOString();

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>New Portfolio Enquiry</title>
</head>
<body style="margin:0;padding:24px;background-color:#FFFFFF;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#241447;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;margin:0 auto;background:#FFFFFF;border:1px solid #E8E1F5;border-radius:16px;overflow:hidden;">
    <tr>
      <td style="padding:22px 28px;background-color:#F3EEFF;border-bottom:1px solid #E8E1F5;">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
          <tr>
            <td style="vertical-align:middle;">
              <span style="display:inline-block;width:36px;height:36px;line-height:36px;text-align:center;border-radius:10px;background:#6D28D9;color:#FFFFFF;font-weight:800;font-size:14px;vertical-align:middle;margin-right:10px;">KS</span>
              <span style="font-size:16px;font-weight:800;color:#241447;vertical-align:middle;">Keerthiga Sri S · Portfolio</span>
            </td>
            <td align="right" style="vertical-align:middle;">
              <span style="display:inline-block;padding:5px 12px;border-radius:999px;background:#FFFFFF;border:1px solid #D5C9EE;color:#5B21B6;font-size:12px;font-weight:700;">${safeCategory}</span>
            </td>
          </tr>
        </table>
      </td>
    </tr>
    <tr>
      <td style="padding:28px;background-color:#FFFFFF;">
        <h1 style="margin:0 0 16px;font-size:20px;font-weight:800;color:#241447;">New Portfolio Enquiry</h1>
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin-bottom:20px;background:#FCFBFF;border:1px solid #E8E1F5;border-radius:12px;">
          <tr>
            <td style="padding:13px 16px;border-bottom:1px solid #F1ECFA;">
              <div style="font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;color:#69647C;">Visitor Name</div>
              <div style="font-size:15px;font-weight:700;color:#241447;margin-top:2px;">${safeName}</div>
            </td>
          </tr>
          <tr>
            <td style="padding:13px 16px;border-bottom:1px solid #F1ECFA;">
              <div style="font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;color:#69647C;">Visitor Email</div>
              <div style="font-size:14px;font-weight:600;color:#6D28D9;margin-top:2px;">${safeEmail}</div>
            </td>
          </tr>
          <tr>
            <td style="padding:13px 16px;border-bottom:1px solid #F1ECFA;">
              <div style="font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;color:#69647C;">Inquiry Type</div>
              <div style="font-size:14px;font-weight:600;color:#241447;margin-top:2px;">${safeCategory}</div>
            </td>
          </tr>
          <tr>
            <td style="padding:13px 16px;">
              <div style="font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;color:#69647C;">Submitted (Asia/Kolkata)</div>
              <div style="font-size:13px;color:#47455E;margin-top:2px;">${escapeHtml(istDate)} IST (${escapeHtml(utcIso)})</div>
            </td>
          </tr>
        </table>

        <div style="font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;color:#69647C;margin-bottom:8px;">Message</div>
        <div style="padding:16px;background:#F8F6FF;border:1px solid #E8E1F5;border-left:3px solid #6D28D9;border-radius:12px;font-size:14.5px;line-height:1.65;color:#241447;">${safeMessageHtml}</div>
      </td>
    </tr>
    <tr>
      <td style="padding:16px 28px;background:#F8F6FF;border-top:1px solid #E8E1F5;font-size:12px;color:#69647C;">
        Reply directly to this email to respond to <strong>${safeName}</strong> (${safeEmail}). Sent from <a href="https://keerthigasri.vercel.app" style="color:#6D28D9;text-decoration:none;">keerthigasri.vercel.app</a>.
      </td>
    </tr>
  </table>
</body>
</html>`;

  const text = [
    'Keerthiga Sri S — New Portfolio Enquiry',
    '=======================================',
    `Visitor Name: ${name}`,
    `Visitor Email: ${email}`,
    `Inquiry Type: ${inquiryType}`,
    `Submitted (Asia/Kolkata): ${istDate} IST (${utcIso})`,
    '',
    'Message:',
    message,
    '',
    `Reply-To: ${email}`,
  ].join('\n');

  const subject = `New Portfolio Enquiry — ${sanitizeHeaderText(inquiryType)}`.slice(0, 180);

  return { html, text, subject };
}

export function createContactHandler({
  fetchImpl = globalThis.fetch,
  env = process.env,
  nowFn = () => Date.now(),
} = {}) {
  const rateLimitMap = new Map();
  const duplicateMap = new Map();

  function pruneOldEntries(now) {
    for (const [ip, timestamps] of rateLimitMap.entries()) {
      const fresh = timestamps.filter((t) => now - t < RATE_LIMIT_WINDOW_MS);
      if (fresh.length === 0) rateLimitMap.delete(ip);
      else rateLimitMap.set(ip, fresh);
    }
    for (const [hash, ts] of duplicateMap.entries()) {
      if (now - ts >= DUPLICATE_WINDOW_MS) {
        duplicateMap.delete(hash);
      }
    }
  }

  return async function handler(req, res) {
    if (req.method !== 'POST') {
      res.setHeader('Allow', 'POST');
      return sendJson(res, 405, {
        ok: false,
        code: 'METHOD_NOT_ALLOWED',
        error: 'Only POST requests are accepted.',
      });
    }

    const contentType = String(req.headers?.['content-type'] || '').toLowerCase();
    if (!contentType.includes('application/json')) {
      return sendJson(res, 415, {
        ok: false,
        code: 'UNSUPPORTED_MEDIA_TYPE',
        error: 'Content-Type must be application/json.',
      });
    }

    let body;
    try {
      body = await readJsonBody(req);
    } catch (err) {
      if (err?.statusCode === 413) {
        return sendJson(res, 413, {
          ok: false,
          code: 'PAYLOAD_TOO_LARGE',
          error: 'Request payload is too large.',
        });
      }
      return sendJson(res, 400, {
        ok: false,
        code: 'INVALID_JSON',
        error: 'Invalid request body.',
      });
    }

    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return sendJson(res, 400, {
        ok: false,
        code: 'INVALID_BODY',
        error: 'Invalid contact submission.',
      });
    }

    // Honeypot spam filter
    if (typeof body.website === 'string' && body.website.trim().length > 0) {
      return sendJson(res, 400, {
        ok: false,
        code: 'SPAM_DETECTED',
        error: 'Unable to process your submission.',
      });
    }

    // Ignore any client-supplied recipient override and validate user inputs strictly
    const cleanInput = {
      name: typeof body.name === 'string' ? body.name : '',
      email: typeof body.email === 'string' ? body.email : '',
      inquiryType: typeof body.inquiryType === 'string' ? body.inquiryType : '',
      message: typeof body.message === 'string' ? body.message : '',
    };

    if (
      hasControlCharacters(cleanInput.name) ||
      hasControlCharacters(cleanInput.email) ||
      hasControlCharacters(cleanInput.inquiryType)
    ) {
      return sendJson(res, 400, {
        ok: false,
        code: 'INVALID_INPUT',
        error: 'Input contains unsupported control characters.',
      });
    }

    const validationErrors = validateContactForm(cleanInput);
    if (Object.keys(validationErrors).length > 0) {
      return sendJson(res, 400, {
        ok: false,
        code: 'VALIDATION_ERROR',
        error: 'Please check your form entries and try again.',
        fieldErrors: validationErrors,
      });
    }

    const name = cleanInput.name.trim().slice(0, CONTACT_LIMITS.NAME_MAX);
    const email = cleanInput.email.trim().slice(0, CONTACT_LIMITS.EMAIL_MAX);
    const inquiryType = normalizeInquiryType(cleanInput.inquiryType) || 'General Enquiry';
    const message = cleanInput.message.trim().slice(0, CONTACT_LIMITS.MESSAGE_MAX);

    const now = nowFn();
    pruneOldEntries(now);

    // Serverless-compatible per-instance rate limiting
    const ip = getClientIp(req);
    const recentTimestamps = rateLimitMap.get(ip) || [];
    if (recentTimestamps.length >= RATE_LIMIT_MAX_REQUESTS) {
      const oldest = recentTimestamps[0];
      const retryAfterSec = Math.max(1, Math.ceil((RATE_LIMIT_WINDOW_MS - (now - oldest)) / 1000));
      return sendJson(
        res,
        429,
        {
          ok: false,
          code: 'RATE_LIMITED',
          error: 'Too many requests. Please wait a few minutes or email directly.',
        },
        { 'Retry-After': String(retryAfterSec) }
      );
    }

    // Duplicate submission prevention
    const dedupeKey = crypto
      .createHash('sha256')
      .update(`${email.toLowerCase()}|${inquiryType}|${message}`)
      .digest('hex');
    if (duplicateMap.has(dedupeKey)) {
      return sendJson(res, 429, {
        ok: false,
        code: 'DUPLICATE_SUBMISSION',
        error: 'This message was already submitted recently. Please wait before sending again.',
      });
    }

    // Verify server-side Resend configuration without exposing secrets
    const stripQuotes = (v) => String(v || '').trim().replace(/^['"]|['"]$/g, '').trim();
    const resendApiKey = stripQuotes(env.RESEND_API_KEY);
    const fromEmail = stripQuotes(env.CONTACT_FROM_EMAIL);
    const configuredReceiver = stripQuotes(env.CONTACT_RECEIVER_EMAIL || OFFICIAL_RECEIVER_EMAIL);

    if (
      !resendApiKey ||
      resendApiKey === 're_your_resend_api_key_here' ||
      !fromEmail ||
      hasControlCharacters(fromEmail)
    ) {
      return sendJson(res, 503, {
        ok: false,
        code: 'SERVICE_UNAVAILABLE',
        error: 'Email delivery service is not configured yet. Please contact Keerthiga Sri S directly by email.',
      });
    }

    // Enforce the official receiving inbox; never allow arbitrary recipient addresses
    if (configuredReceiver.toLowerCase() !== OFFICIAL_RECEIVER_EMAIL) {
      return sendJson(res, 500, {
        ok: false,
        code: 'CONFIGURATION_ERROR',
        error: 'Email recipient configuration mismatch. Please contact Keerthiga Sri S directly by email.',
      });
    }

    recentTimestamps.push(now);
    rateLimitMap.set(ip, recentTimestamps);

    const submittedAt = new Date(now);
    const { html, text, subject } = buildContactEmail({
      name,
      email,
      inquiryType,
      message,
      submittedAt,
    });

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), RESEND_TIMEOUT_MS);

    try {
      const response = await fetchImpl('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [OFFICIAL_RECEIVER_EMAIL],
          reply_to: email,
          subject,
          html,
          text,
        }),
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      const data = await response.json().catch(() => null);

      if (!response.ok || !data || data.error || typeof data.id !== 'string' || !data.id.trim()) {
        const safeReason =
          typeof data?.message === 'string'
            ? data.message
            : typeof data?.error?.message === 'string'
              ? data.error.message
              : `HTTP ${response.status}`;
        console.error(`[api/contact] Resend rejected request (${response.status}): ${safeReason}`);
        return sendJson(res, response.ok ? 502 : 502, {
          ok: false,
          code: 'DELIVERY_FAILED',
          error: 'Unable to send your message right now. Please try again or copy my email address.',
        });
      }

      duplicateMap.set(dedupeKey, now);

      return sendJson(res, 200, {
        ok: true,
        accepted: true,
        id: data.id,
        message: "Thank you for reaching out. I'll get back to you soon.",
      });
    } catch (err) {
      clearTimeout(timeoutId);
      if (err?.name === 'AbortError') {
        return sendJson(res, 504, {
          ok: false,
          code: 'UPSTREAM_TIMEOUT',
          error: 'The email service timed out. Please try again or contact me directly by email.',
        });
      }
      return sendJson(res, 502, {
        ok: false,
        code: 'UPSTREAM_ERROR',
        error: 'Something went wrong. Please try again or contact me directly by email.',
      });
    }
  };
}

export default createContactHandler();
