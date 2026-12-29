/**
 * Shared Gemini AI Chat Handler
 * Used by both local Express (server.js) and Vercel Serverless (api/chat.js).
 */

import { GoogleGenAI, Type } from '@google/genai';
import { loadPortfolioKnowledge, buildSystemInstruction } from '../portfolio-knowledge.js';

const VALID_LANGS = new Set(['en', 'fr', 'ar']);
const VALID_MOODS = new Set(['idle', 'wave', 'thinking', 'speaking', 'happy', 'scan']);
const VALID_PROJECTS = new Set(['satim', 'pedagogique', 'telecom', 'cloud', 'fruit']);
const VALID_SECTIONS = new Set(['home', 'about', 'skills', 'experience', 'projects', 'contact']);
const VALID_FILTERS = new Set(['all', 'data', 'systems', 'nlp', 'vision']);
const VALID_THEMES = new Set(['light', 'dark']);

const MAX_MESSAGE_CHARS = 1000;
const MAX_HISTORY_TURNS = 16;
const MAX_TURN_CHARS = 1500;
const MAX_TOTAL_HISTORY_CHARS = 8000;
const GEMINI_TIMEOUT_MS = 25000;

export const RESPONSE_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    reply: {
      type: Type.STRING,
      description: 'Natural, accurate response grounded in Mohamed Saber TATA portfolio data.'
    },
    mood: {
      type: Type.STRING,
      enum: ['idle', 'wave', 'thinking', 'speaking', 'happy', 'scan'],
      description: 'Expressive animation state for the 3D robot assistant.'
    },
    actions: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          type: {
            type: Type.STRING,
            enum: [
              'open_project',
              'navigate_section',
              'filter_projects',
              'set_theme',
              'open_cv',
              'open_contact',
              'copy_email'
            ]
          },
          target: {
            type: Type.STRING,
            description: 'Validated target slug, section id, filter category, or theme name.'
          },
          label: {
            type: Type.STRING,
            description: 'Short button label localized to the reply language.'
          },
          autoRun: {
            type: Type.BOOLEAN,
            description: 'Set true only when user explicitly commands an immediate theme change.'
          }
        },
        required: ['type', 'label']
      }
    }
  },
  required: ['reply', 'mood', 'actions']
};

let cachedClient = null;
let cachedKey = '';
let cachedSystemInstruction = null;

export function getModelName() {
  return (process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite').trim();
}

export function isConfigured() {
  return Boolean((process.env.GEMINI_API_KEY || '').trim());
}

function getClient() {
  const apiKey = (process.env.GEMINI_API_KEY || '').trim();
  if (!apiKey) return null;
  if (!cachedClient || cachedKey !== apiKey) {
    cachedKey = apiKey;
    cachedClient = new GoogleGenAI({ apiKey });
  }
  return cachedClient;
}

function getSystemInstruction() {
  if (!cachedSystemInstruction) {
    const knowledge = loadPortfolioKnowledge();
    cachedSystemInstruction = buildSystemInstruction(knowledge);
  }
  return cachedSystemInstruction;
}

export function isAllowedOrigin(req) {
  const origin = req?.headers?.origin;
  if (!origin) return true; // Same-origin or non-browser client without Origin header
  try {
    const parsed = new URL(origin);
    const originHost = parsed.hostname.toLowerCase();
    const hostHeader = String(req.headers['x-forwarded-host'] || req.headers.host || '').split(':')[0].toLowerCase();
    if (hostHeader && originHost === hostHeader) return true;
    if (originHost === 'localhost' || originHost === '127.0.0.1') return true;
    if (originHost === 'mohamed-saber-tata.vercel.app') return true;
    if (/^mohamed-saber-tata-[a-z0-9-]+\.vercel\.app$/.test(originHost)) return true;
    return false;
  } catch {
    return false;
  }
}

export function sanitizeActions(rawActions) {
  if (!Array.isArray(rawActions)) return [];
  const cleaned = [];

  for (const item of rawActions.slice(0, 8)) {
    if (cleaned.length >= 3) break;
    if (!item || typeof item !== 'object') continue;
    const type = String(item.type || '');
    const target = typeof item.target === 'string' ? item.target.trim().toLowerCase() : '';
    const label = typeof item.label === 'string' ? item.label.trim().slice(0, 48) : '';
    if (!label) continue;

    if (type === 'open_project' && VALID_PROJECTS.has(target)) {
      cleaned.push({ type, target, label, autoRun: false });
    } else if (type === 'navigate_section' && VALID_SECTIONS.has(target)) {
      cleaned.push({ type, target, label, autoRun: false });
    } else if (type === 'filter_projects' && VALID_FILTERS.has(target)) {
      cleaned.push({ type, target, label, autoRun: false });
    } else if (type === 'set_theme' && VALID_THEMES.has(target)) {
      cleaned.push({ type, target, label, autoRun: true });
    } else if (type === 'open_cv' || type === 'open_contact' || type === 'copy_email') {
      cleaned.push({ type, label, autoRun: false });
    }
  }
  return cleaned;
}

export function validateHistory(rawHistory) {
  if (!Array.isArray(rawHistory)) return [];
  const turns = [];
  let totalChars = 0;

  for (const turn of rawHistory.slice(-MAX_HISTORY_TURNS)) {
    if (!turn || typeof turn !== 'object') continue;
    const role = turn.role === 'model' ? 'model' : turn.role === 'user' ? 'user' : null;
    const text = typeof turn.text === 'string' ? turn.text.trim().slice(0, MAX_TURN_CHARS) : '';
    if (!role || !text) continue;
    if (totalChars + text.length > MAX_TOTAL_HISTORY_CHARS) break;
    totalChars += text.length;
    turns.push({ role, parts: [{ text }] });
  }
  return turns;
}

async function withTimeout(promise, timeoutMs) {
  let timer;
  const timeoutPromise = new Promise((_, reject) => {
    timer = setTimeout(() => {
      const err = new Error('Gemini request timed out');
      err.status = 504;
      err.code = 'GATEWAY_TIMEOUT';
      reject(err);
    }, timeoutMs);
  });
  try {
    return await Promise.race([promise, timeoutPromise]);
  } finally {
    clearTimeout(timer);
  }
}

async function generateWithRetry(ai, model, contents, systemInstruction, timeoutMs) {
  let lastErr;
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      return await withTimeout(
        ai.models.generateContent({
          model,
          contents,
          config: {
            systemInstruction,
            temperature: 0.35,
            maxOutputTokens: 900,
            responseMimeType: 'application/json',
            responseSchema: RESPONSE_SCHEMA
          }
        }),
        timeoutMs
      );
    } catch (err) {
      lastErr = err;
      if (err?.status === 503 && attempt === 0) {
        await new Promise((r) => setTimeout(r, 650));
        continue;
      }
      throw err;
    }
  }
  throw lastErr;
}

export async function processChatRequest(rawBody, deps = {}) {
  const ai = deps.aiClient || getClient();
  if (!ai) {
    return {
      status: 500,
      body: { error: 'Server is missing GEMINI_API_KEY in environment.', code: 'MISSING_API_KEY' }
    };
  }

  const body = rawBody && typeof rawBody === 'object' ? rawBody : {};
  const rawMessage = typeof body.message === 'string' ? body.message.trim() : '';

  if (!rawMessage) {
    return {
      status: 400,
      body: { error: 'Message is required.', code: 'INVALID_INPUT' }
    };
  }
  if (rawMessage.length > MAX_MESSAGE_CHARS) {
    return {
      status: 400,
      body: { error: `Message exceeds maximum length of ${MAX_MESSAGE_CHARS} characters.`, code: 'MESSAGE_TOO_LONG' }
    };
  }

  const lang = VALID_LANGS.has(body.lang) ? body.lang : 'en';
  const currentSlug =
    typeof body.currentSlug === 'string' && VALID_PROJECTS.has(body.currentSlug)
      ? body.currentSlug
      : '';

  const history = validateHistory(body.history);
  const contextualUserText = `[UI language: ${lang}; Current page: ${
    currentSlug ? `project/${currentSlug}` : 'portfolio home'
  }]\n${rawMessage}`;

  const contents = [...history, { role: 'user', parts: [{ text: contextualUserText }] }];
  const model = deps.model || getModelName();
  const systemInstruction = deps.systemInstruction || getSystemInstruction();
  const timeoutMs = deps.timeoutMs || GEMINI_TIMEOUT_MS;

  try {
    const response = await generateWithRetry(ai, model, contents, systemInstruction, timeoutMs);
    const rawText = (response?.text || '').trim();
    if (!rawText) {
      return {
        status: 502,
        body: { error: 'Gemini returned an empty response.', code: 'EMPTY_RESPONSE' }
      };
    }

    let parsed;
    try {
      parsed = JSON.parse(rawText);
    } catch {
      return {
        status: 502,
        body: { error: 'Gemini returned malformed JSON.', code: 'INVALID_MODEL_OUTPUT' }
      };
    }

    const reply = typeof parsed.reply === 'string' ? parsed.reply.trim() : '';
    if (!reply) {
      return {
        status: 502,
        body: { error: 'Gemini response did not include a reply.', code: 'EMPTY_REPLY' }
      };
    }

    const mood = VALID_MOODS.has(parsed.mood) ? parsed.mood : 'speaking';
    const actions = sanitizeActions(parsed.actions);

    return {
      status: 200,
      body: { reply, mood, actions, model }
    };
  } catch (err) {
    const status = err?.status || 502;
    const httpStatus =
      status === 429 || status === 503 || status === 504
        ? status
        : status >= 400 && status < 500
          ? status
          : 502;
    const safeMsg =
      httpStatus === 429
        ? 'Gemini API rate limit or quota reached. Please try again shortly.'
        : httpStatus === 503
          ? 'Gemini model is temporarily busy (high demand). Please retry in a moment.'
          : httpStatus === 504
            ? 'AI response timed out. Please try again.'
            : 'Gemini API request failed.';

    console.error('[Gemini API Error]', status, err?.message || err);
    return {
      status: httpStatus,
      body: { error: safeMsg, code: err?.code || 'GEMINI_API_ERROR' }
    };
  }
}
