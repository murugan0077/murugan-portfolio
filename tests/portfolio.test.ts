import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { submitInquiry } from '../src/contact';
import Certifications from '../src/components/Certifications';
import Hero from '../src/components/Hero';
import { certifications, personalInfo } from '../src/data';

const inquiry = { name: 'Test', email: 'visitor@example.com', subject: '', message: 'Testing' };

test('submits the expected Web3Forms fields with a default subject', async () => {
  let payload;
  let endpoint;
  const result = await submitInquiry(inquiry, 'fake', async (url, options) => {
    endpoint = url;
    payload = JSON.parse(String(options?.body));
    return Response.json({ success: true });
  });
  assert.equal(result, 'accepted');
  assert.equal(endpoint, 'https://api.web3forms.com/submit');
  assert.deepEqual(payload, { ...inquiry, subject: 'Portfolio | New inquiry', access_key: 'fake' });
});

test('rejects malformed, empty and oversized fields', async () => {
  for (const bad of [{ email: 'invalid' }, { name: ' ' }, { message: ' ' },
    { subject: 'a\nb' }, { message: 'x'.repeat(4001) }]) {
    assert.equal(await submitInquiry({ ...inquiry, ...bad }, 'fake', async () => Response.json({})), 'invalid');
  }
});

test('missing form key prevents transmission', async () => {
  let calls = 0;
  const result = await submitInquiry(inquiry, '', async () => {
    calls++;
    return Response.json({ success: true });
  });
  assert.equal(result, 'unconfigured');
  assert.equal(calls, 0);
});

test('provider rejection, missing confirmation and network failure preserve the draft', async () => {
  for (const send of [async () => Response.json({ success: true }, { status: 403 }),
    async () => Response.json({ success: false }), async () => Response.json({}),
    async () => new Response('invalid'), async () => { throw new Error('offline'); }]) {
    assert.equal(await submitInquiry(inquiry, 'fake', send), 'failed');
    assert.equal(inquiry.message, 'Testing');
  }
});

test('handles provider rate limits', async () => {
  assert.equal(await submitInquiry(inquiry, 'fake', async () => new Response(null, { status: 429 })), 'limited');
});

test('every credential has a public link or a specific proof request', () => {
  const html = renderToStaticMarkup(createElement(Certifications));
  for (const cert of certifications) {
    if (cert.link) assert.match(cert.link, /^https:\/\//);
    const target = cert.link || `mailto:${personalInfo.email}?subject=${encodeURIComponent('Request for proof of ' + cert.title)}`;
    assert.ok(html.includes(`href="${target.replaceAll('&', '&amp;')}"`));
  }
});

test('the download points to a complete PDF', () => {
  const html = renderToStaticMarkup(createElement(Hero));
  assert.match(html, /href="\/resume.pdf" download=/);
  const file = readFileSync('public/resume.pdf', 'latin1');
  assert.match(file, /^%PDF-/);
  assert.match(file, /%%EOF\s*$/);
});
