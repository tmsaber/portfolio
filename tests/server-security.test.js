import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { app } from '../server.js';
import vercelChatHandler from '../api/chat.js';
import vercelHealthHandler from '../api/health.js';

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

function createMockRes() {
  const headers = {};
  const res = {
    statusCode: 200,
    body: null,
    setHeader(k, v) {
      headers[k.toLowerCase()] = v;
    },
    getHeader(k) {
      return headers[k.toLowerCase()];
    },
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(obj) {
      this.body = obj;
      return this;
    }
  };
  return res;
}

test('Express server enforces security headers, static allowlist, origin checks, and payload limits', async () => {
  const server = app.listen(0);
  const { port } = server.address();
  const base = `http://127.0.0.1:${port}`;

  try {
    // Public assets allowed
    const home = await fetch(`${base}/`);
    assert.equal(home.status, 200);
    assert.equal(home.headers.get('x-content-type-options'), 'nosniff');
    assert.equal(home.headers.get('x-frame-options'), 'DENY');
    assert.equal(home.headers.get('x-powered-by'), null);
    const csp = home.headers.get('content-security-policy') || '';
    assert.match(csp, /connect-src[^;]*blob:/);
    assert.match(csp, /worker-src[^;]*blob:/);
    assert.match(csp, /frame-ancestors 'none'/);

    const robots = await fetch(`${base}/robots.txt`);
    assert.equal(robots.status, 200);

    const glb = await fetch(`${base}/cyber_hoodie_robot.glb`);
    assert.equal(glb.status, 200);

    // Sensitive/server files blocked
    for (const blocked of ['/.env', '/server.js', '/package.json', '/cv/cv_data.json', '/lib/gemini-chat.js']) {
      const r = await fetch(`${base}${blocked}`);
      assert.equal(r.status, 404, `${blocked} must return 404`);
    }

    // Health endpoint
    const health = await fetch(`${base}/api/health`);
    assert.equal(health.status, 200);
    assert.equal(health.headers.get('cache-control'), 'no-store');
    const healthJson = await health.json();
    assert.equal(healthJson.ok, true);
    assert.equal('apiKey' in healthJson, false);

    // Cross-origin rejection
    const badOrigin = await fetch(`${base}/api/chat`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Origin: 'https://malicious-site.example'
      },
      body: JSON.stringify({ message: 'hi' })
    });
    assert.equal(badOrigin.status, 403);

    // Request body >32kb limit
    const huge = await fetch(`${base}/api/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: 'a'.repeat(40000) })
    });
    assert.equal(huge.status, 413);
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
});

test('Vercel serverless handlers enforce method, JSON, origin, and rate limit checks', async () => {
  const healthRes = createMockRes();
  vercelHealthHandler({ method: 'POST', headers: {} }, healthRes);
  assert.equal(healthRes.statusCode, 405);

  const getChatRes = createMockRes();
  await vercelChatHandler({ method: 'GET', headers: {} }, getChatRes);
  assert.equal(getChatRes.statusCode, 405);

  const badOriginRes = createMockRes();
  await vercelChatHandler(
    { method: 'POST', headers: { host: 'mohamed-saber-tata.vercel.app', origin: 'https://evil.example' }, body: { message: 'hi' } },
    badOriginRes
  );
  assert.equal(badOriginRes.statusCode, 403);

  const badJsonRes = createMockRes();
  await vercelChatHandler(
    { method: 'POST', headers: { 'x-vercel-forwarded-for': '203.0.113.99' }, body: '{bad-json' },
    badJsonRes
  );
  assert.equal(badJsonRes.statusCode, 400);

  // Rate limit burst (>30 requests from same IP)
  let hit429 = false;
  for (let i = 0; i < 32; i++) {
    const r = createMockRes();
    await vercelChatHandler(
      { method: 'POST', headers: { 'x-vercel-forwarded-for': '198.51.100.77' }, body: {} },
      r
    );
    if (r.statusCode === 429) {
      hit429 = true;
      break;
    }
  }
  assert.equal(hit429, true);
});

test('Frontend source files contain zero API credentials or unsafe message HTML injection', () => {
  const frontendFiles = ['index.html', 'app.js', 'robot-3d.js', 'assistant-brain.js', 'assistant-3d.js', 'assistant-3d.css'];
  for (const file of frontendFiles) {
    const content = fs.readFileSync(path.join(rootDir, file), 'utf8');
    assert.doesNotMatch(content, /AQ\.Ab8RN|AIza[0-9A-Za-z_-]{20,}|GEMINI_API_KEY/, `${file} must not contain secrets`);
  }

  const assistantJs = fs.readFileSync(path.join(rootDir, 'assistant-3d.js'), 'utf8');
  assert.match(assistantJs, /createTextNode/);
  assert.doesNotMatch(assistantJs, /bubble\.innerHTML\s*=\s*rawText/);
});
