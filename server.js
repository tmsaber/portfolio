/**
 * Saber AI Local Express Server
 * - Serves the static portfolio securely (without exposing .env, server files, or node_modules)
 * - Exposes POST /api/chat and GET /api/health using the shared Gemini handler.
 */

import 'dotenv/config';
import express from 'express';
import rateLimit from 'express-rate-limit';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { getModelName, isAllowedOrigin, isConfigured, processChatRequest } from './lib/gemini-chat.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT) || 8080;

const app = express();
app.disable('x-powered-by');
app.use(express.json({ limit: '32kb' }));

// Security headers matching Vercel production headers
app.use((_req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Permissions-Policy', 'camera=(), geolocation=()');
  res.setHeader(
    'Content-Security-Policy',
    "default-src 'self'; script-src 'self' 'unsafe-inline' 'wasm-unsafe-eval' https://cdn.jsdelivr.net https://unpkg.com; worker-src 'self' blob:; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com data:; img-src 'self' data: blob:; connect-src 'self' blob: https://cdn.jsdelivr.net https://unpkg.com; frame-ancestors 'none'; base-uri 'self'; form-action 'self'; object-src 'none'"
  );
  next();
});

const chatLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 30,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: {
    error: 'Too many requests. Please wait a minute before asking again.',
    code: 'RATE_LIMITED'
  }
});

const PUBLIC_FILES = new Set([
  '/',
  '/index.html',
  '/styles.css',
  '/app.js',
  '/robot-3d.js',
  '/assistant-brain.js',
  '/assistant-3d.js',
  '/assistant-3d.css',
  '/cyber_hoodie_robot.glb',
  '/robots.txt',
  '/cv_en.pdf',
  '/cv_fr.pdf'
]);

app.get('/api/health', (_req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  res.json({
    ok: true,
    model: getModelName(),
    configured: isConfigured()
  });
});

app.post('/api/chat', chatLimiter, async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (!isAllowedOrigin(req)) {
    return res.status(403).json({ error: 'Origin not allowed.', code: 'FORBIDDEN_ORIGIN' });
  }
  const result = await processChatRequest(req.body);
  return res.status(result.status).json(result.body);
});

app.use('/assets', express.static(path.join(__dirname, 'assets'), { dotfiles: 'ignore' }));

app.get('*', (req, res, next) => {
  if (req.path.startsWith('/api/')) return next();
  if (PUBLIC_FILES.has(req.path)) {
    const rel = req.path === '/' ? 'index.html' : req.path.slice(1);
    return res.sendFile(path.join(__dirname, rel));
  }
  return res.status(404).send('Not found');
});

app.use((err, _req, res, next) => {
  if (err?.type === 'entity.too.large') {
    return res.status(413).json({ error: 'Request payload too large.', code: 'PAYLOAD_TOO_LARGE' });
  }
  if (err?.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'Invalid JSON body.', code: 'INVALID_JSON' });
  }
  return next(err);
});

export { app };

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  app.listen(PORT, () => {
    console.log(`Saber AI Portfolio server listening on http://localhost:${PORT} (model: ${getModelName()})`);
  });
}
