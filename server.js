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
import { getModelName, isConfigured, processChatRequest } from './lib/gemini-chat.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT) || 8080;

const app = express();
app.disable('x-powered-by');
app.use(express.json({ limit: '32kb' }));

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
  '/cv_en.pdf',
  '/cv_fr.pdf'
]);

app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    model: getModelName(),
    configured: isConfigured()
  });
});

app.post('/api/chat', chatLimiter, async (req, res) => {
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

app.listen(PORT, () => {
  console.log(`Saber AI Portfolio server listening on http://localhost:${PORT} (model: ${getModelName()})`);
});
