import test from 'node:test';
import assert from 'node:assert/strict';
import { createContactHandler, OFFICIAL_RECEIVER_EMAIL, buildContactEmail } from '../api/contact.js';

function createMockRes() {
  const headers = {};
  return {
    statusCode: 200,
    headers,
    bodyText: '',
    setHeader(name, value) {
      headers[name.toLowerCase()] = value;
    },
    end(chunk) {
      this.bodyText = chunk ? String(chunk) : '';
    },
    json() {
      return JSON.parse(this.bodyText || '{}');
    },
  };
}

function createMockReq({
  method = 'POST',
  contentType = 'application/json',
  body = {},
  ip = '203.0.113.10',
  extraHeaders = {},
} = {}) {
  return {
    method,
    headers: {
      'content-type': contentType,
      'x-forwarded-for': ip,
      ...extraHeaders,
    },
    body,
    socket: { remoteAddress: ip },
  };
}

const VALID_PAYLOAD = {
  name: 'Priya Nair',
  email: 'priya.nair@example.com',
  inquiryType: 'Internship Opportunity',
  message: 'Hello Keerthiga Sri S, we would like to discuss a full-stack internship role.',
  website: '',
};

const CONFIGURED_ENV = {
  RESEND_API_KEY: 're_test_mock_key_12345',
  CONTACT_RECEIVER_EMAIL: OFFICIAL_RECEIVER_EMAIL,
  CONTACT_FROM_EMAIL: 'Keerthiga Sri S Portfolio <onboarding@resend.dev>',
};

test('rejects non-POST requests with 405', async () => {
  const handler = createContactHandler({ env: CONFIGURED_ENV });
  const req = createMockReq({ method: 'GET' });
  const res = createMockRes();
  await handler(req, res);
  assert.equal(res.statusCode, 405);
  assert.equal(res.headers.allow, 'POST');
});

test('rejects oversized payloads with 413', async () => {
  const handler = createContactHandler({ env: CONFIGURED_ENV });
  const req = createMockReq({
    body: { ...VALID_PAYLOAD, message: 'X'.repeat(20000) },
  });
  const res = createMockRes();
  await handler(req, res);
  assert.equal(res.statusCode, 413);
});

test('rejects honeypot spam submissions without fake success', async () => {
  const handler = createContactHandler({ env: CONFIGURED_ENV });
  const req = createMockReq({
    body: { ...VALID_PAYLOAD, website: 'https://spam-bot.example' },
  });
  const res = createMockRes();
  await handler(req, res);
  assert.equal(res.statusCode, 400);
  assert.equal(res.json().ok, false);
});

test('rejects header injection attempts in name or email', async () => {
  const handler = createContactHandler({ env: CONFIGURED_ENV });
  const req = createMockReq({
    body: { ...VALID_PAYLOAD, name: 'Attacker\r\nBcc: evil@example.com' },
  });
  const res = createMockRes();
  await handler(req, res);
  assert.equal(res.statusCode, 400);
  assert.equal(res.json().ok, false);
});

test('returns 503 safely when Resend credentials are missing without leaking secrets', async () => {
  const handler = createContactHandler({ env: {} });
  const req = createMockReq({ body: VALID_PAYLOAD });
  const res = createMockRes();
  await handler(req, res);
  assert.equal(res.statusCode, 503);
  const data = res.json();
  assert.equal(data.ok, false);
  assert.equal(data.code, 'SERVICE_UNAVAILABLE');
  assert.equal(res.bodyText.includes('RESEND_API_KEY'), false);
});

test('escapes HTML and includes KS branding, reply-to, and plain-text alternative', async () => {
  let capturedFetchArgs = null;
  const mockFetch = async (url, init) => {
    capturedFetchArgs = { url, init, payload: JSON.parse(init.body) };
    return new Response(JSON.stringify({ id: 'email_mock_123' }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  };

  const handler = createContactHandler({ fetchImpl: mockFetch, env: CONFIGURED_ENV });
  const req = createMockReq({
    body: {
      ...VALID_PAYLOAD,
      name: 'Alex <script>alert(1)</script>',
      message: 'Testing <b>HTML escaping</b> & line\nbreaks for inquiry.',
      to: 'arbitrary-attacker@example.com', // must be ignored!
    },
  });
  const res = createMockRes();
  await handler(req, res);

  assert.equal(res.statusCode, 200);
  const data = res.json();
  assert.equal(data.ok, true);
  assert.equal(data.accepted, true);

  assert.equal(capturedFetchArgs.url, 'https://api.resend.com/emails');
  assert.deepEqual(capturedFetchArgs.payload.to, [OFFICIAL_RECEIVER_EMAIL]);
  assert.equal(capturedFetchArgs.payload.from, CONFIGURED_ENV.CONTACT_FROM_EMAIL);
  assert.equal(capturedFetchArgs.payload.reply_to, VALID_PAYLOAD.email);
  assert.equal(capturedFetchArgs.payload.html.includes('<script>'), false);
  assert.equal(capturedFetchArgs.payload.html.includes('&lt;script&gt;'), true);
  assert.equal(capturedFetchArgs.payload.html.includes('Keerthiga Sri S'), true);
  assert.equal(capturedFetchArgs.payload.html.includes('KS'), true);
  assert.ok(capturedFetchArgs.payload.text.includes('Testing <b>HTML escaping</b>'));
});

test('prevents duplicate submissions within cooldown window', async () => {
  let now = 1_700_000_000_000;
  const mockFetch = async () =>
    new Response(JSON.stringify({ id: 'email_mock_1' }), { status: 200 });

  const handler = createContactHandler({
    fetchImpl: mockFetch,
    env: CONFIGURED_ENV,
    nowFn: () => now,
  });

  const res1 = createMockRes();
  await handler(createMockReq({ body: VALID_PAYLOAD }), res1);
  assert.equal(res1.statusCode, 200);

  now += 5000;
  const res2 = createMockRes();
  await handler(createMockReq({ body: VALID_PAYLOAD }), res2);
  assert.equal(res2.statusCode, 429);
  assert.equal(res2.json().code, 'DUPLICATE_SUBMISSION');
});

test('enforces per-IP rate limiting', async () => {
  let now = 1_700_000_000_000;
  let counter = 0;
  const mockFetch = async () =>
    new Response(JSON.stringify({ id: `email_${++counter}` }), { status: 200 });

  const handler = createContactHandler({
    fetchImpl: mockFetch,
    env: CONFIGURED_ENV,
    nowFn: () => now,
  });

  for (let i = 1; i <= 5; i++) {
    const res = createMockRes();
    await handler(
      createMockReq({
        body: { ...VALID_PAYLOAD, message: `Unique message number ${i} for rate-limit testing.` },
      }),
      res
    );
    assert.equal(res.statusCode, 200);
    now += 1000;
  }

  const blockedRes = createMockRes();
  await handler(
    createMockReq({
      body: { ...VALID_PAYLOAD, message: 'Sixth message that should be rate limited.' },
    }),
    blockedRes
  );
  assert.equal(blockedRes.statusCode, 429);
  assert.equal(blockedRes.json().code, 'RATE_LIMITED');
  assert.ok(blockedRes.headers['retry-after']);
});

test('handles upstream Resend errors and timeouts gracefully without leaking secrets', async () => {
  const failingFetch = async () =>
    new Response(JSON.stringify({ message: 'Internal provider error' }), { status: 500 });
  const handlerFail = createContactHandler({ fetchImpl: failingFetch, env: CONFIGURED_ENV });
  const resFail = createMockRes();
  await handlerFail(createMockReq({ body: VALID_PAYLOAD }), resFail);
  assert.equal(resFail.statusCode, 502);
  assert.equal(resFail.json().ok, false);
  assert.equal(resFail.bodyText.includes(CONFIGURED_ENV.RESEND_API_KEY), false);

  const abortFetch = async () => {
    const err = new Error('The operation was aborted');
    err.name = 'AbortError';
    throw err;
  };
  const handlerTimeout = createContactHandler({ fetchImpl: abortFetch, env: CONFIGURED_ENV });
  const resTimeout = createMockRes();
  await handlerTimeout(createMockReq({ body: VALID_PAYLOAD }), resTimeout);
  assert.equal(resTimeout.statusCode, 504);
  assert.equal(resTimeout.json().code, 'UPSTREAM_TIMEOUT');
});

test('treats resolved 200 response containing error or missing id as delivery failure', async () => {
  const errPayloadFetch = async () =>
    new Response(JSON.stringify({ error: { message: 'Domain not verified' } }), { status: 200 });
  const handlerErr = createContactHandler({ fetchImpl: errPayloadFetch, env: CONFIGURED_ENV });
  const resErr = createMockRes();
  await handlerErr(createMockReq({ body: VALID_PAYLOAD }), resErr);
  assert.equal(resErr.statusCode, 502);
  assert.equal(resErr.json().ok, false);
});

test('buildContactEmail formats subject, HTML, and plain text cleanly', () => {
  const email = buildContactEmail({
    name: 'Test Sender',
    email: 'sender@example.com',
    inquiryType: 'Project Collaboration',
    message: 'Let us collaborate on a React + Flask app.',
    submittedAt: new Date('2026-12-18T10:00:00Z'),
  });
  assert.equal(email.subject, 'New Portfolio Enquiry — Project Collaboration');
  assert.match(email.html, /Test Sender/);
  assert.match(email.html, /#FFFFFF/i);
  assert.match(email.html, /#F3EEFF/i);
  assert.match(email.html, /IST/);
  assert.match(email.text, /Let us collaborate/);
});
