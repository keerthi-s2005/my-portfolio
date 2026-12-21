import test from 'node:test';
import assert from 'node:assert/strict';
import { createContactHandler, OFFICIAL_RECEIVER_EMAIL } from '../api/contact.js';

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
} = {}) {
  return {
    method,
    headers: {
      'content-type': contentType,
      'x-forwarded-for': ip,
    },
    body,
    socket: { remoteAddress: ip },
  };
}

const VALID_PAYLOAD = {
  name: 'Priya Nair',
  email: 'priya.nair@example.com',
  inquiryType: 'General Enquiry',
  message: 'Hello Keerthiga Sri S, we would like to discuss a full-stack role.',
  website: '',
};

const CONFIGURED_ENV = {
  RESEND_API_KEY: 're_test_mock_key_12345',
  CONTACT_RECEIVER_EMAIL: OFFICIAL_RECEIVER_EMAIL,
  CONTACT_FROM_EMAIL: 'Keerthiga Sri S Portfolio <onboarding@resend.dev>',
};

test('valid submission sends to official receiver with sender Reply-To', async () => {
  let captured = null;
  const mockFetch = async (url, init) => {
    captured = { url, payload: JSON.parse(init.body) };
    return new Response(JSON.stringify({ id: 'email_mock_001' }), { status: 200 });
  };

  const handler = createContactHandler({ fetchImpl: mockFetch, env: CONFIGURED_ENV });
  const res = createMockRes();
  await handler(createMockReq({ body: { ...VALID_PAYLOAD, to: 'other@example.com' } }), res);

  assert.equal(res.statusCode, 200);
  assert.equal(res.json().ok, true);
  assert.equal(res.json().accepted, true);
  assert.equal(captured.url, 'https://api.resend.com/emails');
  assert.deepEqual(captured.payload.to, [OFFICIAL_RECEIVER_EMAIL]);
  assert.equal(captured.payload.reply_to, VALID_PAYLOAD.email);
});

test('rejects invalid email address with 400', async () => {
  const handler = createContactHandler({ env: CONFIGURED_ENV });
  const res = createMockRes();
  await handler(createMockReq({ body: { ...VALID_PAYLOAD, email: 'not-an-email' } }), res);
  assert.equal(res.statusCode, 400);
  assert.equal(res.json().code, 'VALIDATION_ERROR');
});

test('rejects empty required fields with 400', async () => {
  const handler = createContactHandler({ env: CONFIGURED_ENV });
  const res = createMockRes();
  await handler(createMockReq({ body: { name: '', email: '', inquiryType: 'General Enquiry', message: '' } }), res);
  assert.equal(res.statusCode, 400);
  assert.equal(res.json().code, 'VALIDATION_ERROR');
});

test('rejects email header injection attempts with 400', async () => {
  const handler = createContactHandler({ env: CONFIGURED_ENV });
  const res = createMockRes();
  await handler(createMockReq({ body: { ...VALID_PAYLOAD, name: 'Test\r\nBcc: evil@example.com' } }), res);
  assert.equal(res.statusCode, 400);
  assert.equal(res.json().code, 'INVALID_INPUT');
});

test('rejects honeypot spam with 400', async () => {
  const handler = createContactHandler({ env: CONFIGURED_ENV });
  const res = createMockRes();
  await handler(createMockReq({ body: { ...VALID_PAYLOAD, website: 'http://spam.example' } }), res);
  assert.equal(res.statusCode, 400);
  assert.equal(res.json().code, 'SPAM_DETECTED');
});

test('prevents duplicate submissions within 60s window with 429', async () => {
  let now = 1_700_000_000_000;
  const mockFetch = async () => new Response(JSON.stringify({ id: 'email_dup_1' }), { status: 200 });
  const handler = createContactHandler({ fetchImpl: mockFetch, env: CONFIGURED_ENV, nowFn: () => now });

  const res1 = createMockRes();
  await handler(createMockReq({ body: VALID_PAYLOAD }), res1);
  assert.equal(res1.statusCode, 200);

  now += 5000;
  const res2 = createMockRes();
  await handler(createMockReq({ body: VALID_PAYLOAD }), res2);
  assert.equal(res2.statusCode, 429);
  assert.equal(res2.json().code, 'DUPLICATE_SUBMISSION');
});

test('returns 502 on Resend provider failure without fake success', async () => {
  const mockFetch = async () => new Response(JSON.stringify({ message: 'Invalid API key' }), { status: 401 });
  const handler = createContactHandler({ fetchImpl: mockFetch, env: CONFIGURED_ENV });
  const res = createMockRes();
  await handler(createMockReq({ body: VALID_PAYLOAD }), res);
  assert.equal(res.statusCode, 502);
  assert.equal(res.json().ok, false);
  assert.equal(res.json().code, 'DELIVERY_FAILED');
});

test('returns 502 on network failure without fake success', async () => {
  const mockFetch = async () => { throw new Error('ECONNREFUSED'); };
  const handler = createContactHandler({ fetchImpl: mockFetch, env: CONFIGURED_ENV });
  const res = createMockRes();
  await handler(createMockReq({ body: VALID_PAYLOAD }), res);
  assert.equal(res.statusCode, 502);
  assert.equal(res.json().ok, false);
  assert.equal(res.json().code, 'UPSTREAM_ERROR');
});

test('returns 503 when Resend env vars are missing', async () => {
  const handler = createContactHandler({ env: {} });
  const res = createMockRes();
  await handler(createMockReq({ body: VALID_PAYLOAD }), res);
  assert.equal(res.statusCode, 503);
  assert.equal(res.json().code, 'SERVICE_UNAVAILABLE');
});
