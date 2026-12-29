import { isAllowedOrigin, processChatRequest } from '../lib/gemini-chat.js';

const RATE_WINDOW_MS = 60 * 1000;
const RATE_WINDOW_SEC = 60;
const RATE_MAX = 30;
const rateBuckets = new Map();

function getClientIp(req) {
  const vercelFwd = req.headers['x-vercel-forwarded-for'];
  if (typeof vercelFwd === 'string' && vercelFwd.trim()) {
    return vercelFwd.split(',')[0].trim();
  }
  const realIp = req.headers['x-real-ip'];
  if (typeof realIp === 'string' && realIp.trim()) {
    return realIp.trim();
  }
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.trim()) {
    return forwarded.split(',')[0].trim();
  }
  return req.socket?.remoteAddress || 'unknown';
}

async function checkDistributedRateLimit(ip) {
  const url = (process.env.UPSTASH_REDIS_REST_URL || '').trim().replace(/\/+$/, '');
  const token = (process.env.UPSTASH_REDIS_REST_TOKEN || '').trim();
  if (!url || !token) return null;

  const bucketKey = `saber:rl:${ip}:${Math.floor(Date.now() / RATE_WINDOW_MS)}`;
  try {
    const resp = await fetch(`${url}/pipeline`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify([
        ['INCR', bucketKey],
        ['EXPIRE', bucketKey, RATE_WINDOW_SEC]
      ])
    });
    if (!resp.ok) return null;
    const data = await resp.json();
    const count = Number(data?.[0]?.result);
    if (Number.isFinite(count)) {
      return count <= RATE_MAX;
    }
  } catch {
    return null;
  }
  return null;
}

function checkLocalRateLimit(ip) {
  const now = Date.now();
  if (rateBuckets.size > 500) {
    for (const [k, v] of rateBuckets.entries()) {
      if (now - v.start > RATE_WINDOW_MS) rateBuckets.delete(k);
    }
  }
  const bucket = rateBuckets.get(ip);
  if (!bucket || now - bucket.start > RATE_WINDOW_MS) {
    rateBuckets.set(ip, { start: now, count: 1 });
    return true;
  }
  bucket.count += 1;
  return bucket.count <= RATE_MAX;
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed.', code: 'METHOD_NOT_ALLOWED' });
  }

  if (!isAllowedOrigin(req)) {
    return res.status(403).json({ error: 'Origin not allowed.', code: 'FORBIDDEN_ORIGIN' });
  }

  const ip = getClientIp(req);
  const distributedAllowed = await checkDistributedRateLimit(ip);
  const allowed = distributedAllowed !== null ? distributedAllowed : checkLocalRateLimit(ip);

  if (!allowed) {
    return res.status(429).json({
      error: 'Too many requests. Please wait a minute before asking again.',
      code: 'RATE_LIMITED'
    });
  }

  let body = req.body;
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body);
    } catch {
      return res.status(400).json({ error: 'Invalid JSON body.', code: 'INVALID_JSON' });
    }
  }

  const result = await processChatRequest(body);
  return res.status(result.status).json(result.body);
}
